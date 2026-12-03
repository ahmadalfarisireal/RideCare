import { componentTerms as glossaryTerms } from "@/data/glossary";
import { GLOSSARY_DIY_LABELS } from "@/types/glossary";
import { analyzeStory } from "../analyze";
import { STORY_DISCLAIMER } from "../disclaimer";
import { SIMPLE_MODE_NOTICE, STORY_INPUT_MAX, STORY_INPUT_MIN } from "../limits";
import { detectSafetyWarnings } from "../safety";
import type {
  StoryAnalysisResult,
  StoryClarifyingQuestion,
  StoryExtraCause,
  StoryGuess,
} from "../types";
import { callGeminiStoryAnalysis } from "./gemini";
import type { AiExtraCauseCandidate, AiStoryResponse } from "./schema";

export { SIMPLE_MODE_NOTICE, STORY_INPUT_MAX, STORY_INPUT_MIN };

function clampConfidenceScore(confidence: "rendah" | "sedang" | "tinggi"): number {
  if (confidence === "tinggi") return 90;
  if (confidence === "sedang") return 70;
  return 50;
}

function toClarifyingQuestions(questions: string[]): StoryClarifyingQuestion[] {
  return questions.slice(0, 2).map((question, index) => ({ id: `ai-q-${index + 1}`, question }));
}

/** Kata yang membuat dugaan wajib ke bengkel walau AI memberi kategori "lainnya". */
const RISKY_WORDS =
  /\b(?:rem|bensin|bahan bakar|tangki|karburator|injektor|injector|listrik|kelistrikan|aki|kabel|sekring|mesin|klep|piston|cvt|transmisi|kopling)\b/i;

function toExtraCause(cause: AiExtraCauseCandidate): StoryExtraCause {
  const text = `${cause.name} ${cause.reason} ${cause.howToTell}`;
  const diy = cause.category !== "lainnya" || RISKY_WORDS.test(text) ? "bengkel" : "hati";
  return { ...cause, diy, diyLabel: GLOSSARY_DIY_LABELS[diy] };
}

export function mapAiResponseToResult(text: string, ai: AiStoryResponse): StoryAnalysisResult {
  const safety = detectSafetyWarnings(text);
  const glossaryById = new Map(glossaryTerms.map((t) => [t.id, t]));

  const guesses: StoryGuess[] = [];
  for (const g of ai.guesses) {
    const term = glossaryById.get(g.id);
    if (!term) continue;
    const diy = term.diy ?? "hati";
    guesses.push({
      glossaryId: term.id,
      term: term.term,
      shortReason: "Cerita kamu cocok dengan kemungkinan ini menurut mode AI.",
      aiReason: g.reason,
      confidence: g.confidence,
      diy,
      diyLabel: GLOSSARY_DIY_LABELS[diy],
      diyWhy: term.diyWhy,
      ask: (term.ask ?? []).slice(0, 3),
      score: clampConfidenceScore(g.confidence),
    });
    if (guesses.length >= 3) break;
  }

  const hasConfidentMatch = guesses.length > 0;
  const clarifyingQuestions = hasConfidentMatch ? [] : toClarifyingQuestions(ai.followUpQuestions);

  return {
    source: "ai",
    inputText: text,
    safetyWarnings: safety.warnings,
    guesses,
    hasConfidentMatch,
    clarifyingQuestions,
    disclaimer: STORY_DISCLAIMER,
    extraCauses: (ai.extraCauses ?? []).map(toExtraCause),
  };
}

export function fallbackRuleResult(text: string, notice = SIMPLE_MODE_NOTICE): StoryAnalysisResult {
  const result = analyzeStory({ text });
  return { ...result, source: "rule", notice };
}

export async function analyzeStoryWithAi(text: string): Promise<StoryAnalysisResult> {
  const trimmed = text.trim();
  if (trimmed.length < STORY_INPUT_MIN || trimmed.length > STORY_INPUT_MAX) {
    return fallbackRuleResult(trimmed);
  }

  const safety = detectSafetyWarnings(trimmed);
  if (safety.warnings.length > 0) {
    // Decision a: if safety fires, do NOT call AI. Use rule-based guesses.
    return analyzeStory({ text: trimmed });
  }

  const gemini = await callGeminiStoryAnalysis(trimmed, { timeoutMs: 10_000 });
  if (!gemini.ok) {
    console.warn(`[story-ai] fallback reason=${gemini.reason}`);
    return fallbackRuleResult(trimmed);
  }

  // Decision f: valid guesses or valid follow-up questions -> use AI result.
  return mapAiResponseToResult(trimmed, gemini.data);
}
