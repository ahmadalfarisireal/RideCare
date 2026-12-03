import { componentTerms as glossaryTerms } from "@/data/glossary";
import { STORY_SYNONYMS } from "@/data/story-synonyms";
import { GLOSSARY_DIY_LABELS, type GlossaryTerm } from "@/types/glossary";
import { includesPhrase, normalizeText, phraseWeight } from "./normalize";
import type { StoryGuess } from "./types";

const CVT_FAMILY = new Set([
  "cvt",
  "v-belt",
  "roller",
  "rumah-roller",
  "puli-primer",
  "puli-sekunder",
  "kampas-ganda",
  "mangkok-kopling",
  "pegas-cvt",
]);

const CVT_PRIMARY = new Set(["v-belt", "roller", "kampas-ganda"]);

interface ScoredGuess {
  term: GlossaryTerm;
  score: number;
  strongHits: number;
  weakHits: number;
  matchedSignals: string[];
}

function buildTermSignals(term: GlossaryTerm): { phrase: string; weight: number }[] {
  const signals: { phrase: string; weight: number }[] = [];
  const seen = new Set<string>();

  const add = (phrase: string, weight: number) => {
    const normalized = normalizeText(phrase);
    if (!normalized || seen.has(normalized)) return;
    seen.add(normalized);
    signals.push({ phrase: normalized, weight });
  };

  for (const sign of term.signs ?? []) add(sign, Math.max(2, phraseWeight(sign)));
  add(term.term, 3);
  for (const component of term.related_components ?? []) add(component, 1);

  return signals;
}

function synonymSignalsById(): Map<string, { phrase: string; weight: number }[]> {
  const map = new Map<string, { phrase: string; weight: number }[]>();
  for (const entry of STORY_SYNONYMS) {
    const existing = map.get(entry.glossaryId) ?? [];
    for (const phrase of entry.phrases) {
      const normalized = normalizeText(phrase);
      if (!normalized) continue;
      existing.push({ phrase: normalized, weight: entry.weight ?? 2 });
    }
    map.set(entry.glossaryId, existing);
  }
  return map;
}

const SYNONYM_MAP = synonymSignalsById();

export function scoreGlossaryTerms(text: string): ScoredGuess[] {
  const normalizedText = normalizeText(text);
  if (!normalizedText) return [];

  const scored: ScoredGuess[] = [];

  for (const term of glossaryTerms) {
    const signals = [...buildTermSignals(term), ...(SYNONYM_MAP.get(term.id) ?? [])];

    let score = 0;
    let strongHits = 0;
    let weakHits = 0;
    const matchedSignals: string[] = [];
    const seen = new Set<string>();

    for (const signal of signals) {
      if (seen.has(signal.phrase)) continue;
      if (!includesPhrase(normalizedText, signal.phrase)) continue;
      seen.add(signal.phrase);
      score += signal.weight;
      const wordCount = signal.phrase.split(" ").filter(Boolean).length;
      if (signal.weight >= 3 || (signal.weight >= 2 && wordCount >= 2)) strongHits += 1;
      else weakHits += 1;
      matchedSignals.push(signal.phrase);
    }

    if (score > 0) {
      scored.push({ term, score, strongHits, weakHits, matchedSignals });
    }
  }

  return scored.sort((a, b) => b.score - a.score || a.term.term.localeCompare(b.term.term, "id"));
}

function isViable(item: ScoredGuess): boolean {
  // no-match bila tidak ada frasa kuat atau <2 sinyal lemah
  return item.score >= 2 && (item.strongHits >= 1 || item.weakHits >= 2);
}

function toGuess(item: ScoredGuess, group?: StoryGuess["group"]): StoryGuess {
  const diy = item.term.diy ?? "hati";
  const ask = (item.term.ask ?? []).slice(0, 3);
  const reasonSignal = item.matchedSignals[0];
  const reason = reasonSignal
    ? `Cerita kamu mirip dengan tanda pada ${item.term.term.toLowerCase()}: "${reasonSignal}".`
    : `Cerita kamu mirip dengan beberapa tanda pada ${item.term.term.toLowerCase()}.`;

  return {
    glossaryId: item.term.id,
    term: item.term.term,
    shortReason: reason,
    diy,
    diyLabel: GLOSSARY_DIY_LABELS[diy],
    diyWhy: item.term.diyWhy,
    ask: ask.length > 0 ? ask : ["Apa kemungkinan penyebab utama keluhan ini?", "Komponen apa yang perlu diperiksa lebih dulu?"],
    score: item.score,
    ...(group ? { group } : {}),
  };
}

function capByCloseness(guesses: StoryGuess[]): StoryGuess[] {
  if (guesses.length <= 3) return guesses.slice(0, 3);
  const topScore = guesses[0]?.score ?? 0;
  const result = guesses.slice(0, 3);
  for (const guess of guesses.slice(3, 5)) {
    if (guess.score >= topScore - 2) result.push(guess);
  }
  return result.slice(0, 5);
}

function pickCvtGroup(cvtItems: ScoredGuess[], allScored: ScoredGuess[]): StoryGuess[] {
  if (cvtItems.length === 0) return [];
  const byScore = [...cvtItems].sort((a, b) => b.score - a.score);
  const bestScore = byScore[0].score;
  const primary = byScore.filter((s) => CVT_PRIMARY.has(s.term.id));
  const additional = byScore.filter((s) => !CVT_PRIMARY.has(s.term.id));

  const picked: StoryGuess[] = [];
  const pickedIds = new Set<string>();

  for (const item of primary) {
    if (picked.filter((g) => g.group === "cvt-primary").length >= 3) break;
    picked.push(toGuess(item, "cvt-primary"));
    pickedIds.add(item.term.id);
  }

  // Ensure CVT primary trio is represented when CVT complaint is detected.
  if (picked.filter((g) => g.group === "cvt-primary").length < 3) {
    for (const id of ["v-belt", "roller", "kampas-ganda"]) {
      if (pickedIds.has(id)) continue;
      if (picked.filter((g) => g.group === "cvt-primary").length >= 3) break;
      const found = allScored.find((s) => s.term.id === id);
      if (found) {
        picked.push(toGuess(found, "cvt-primary"));
        pickedIds.add(id);
      } else {
        // synthesize from glossary term with inherited CVT signal score
        const term = glossaryTerms.find((t) => t.id === id);
        if (term) {
          const synthetic: ScoredGuess = {
            term,
            score: Math.max(2, bestScore - 1),
            strongHits: 1,
            weakHits: 0,
            matchedSignals: [byScore[0].matchedSignals[0] ?? "keluhan cvt"],
          };
          picked.push(toGuess(synthetic, "cvt-primary"));
          pickedIds.add(id);
        }
      }
    }
  }

  for (const item of additional) {
    if (picked.filter((g) => g.group === "cvt-additional").length >= 2) break;
    if (item.score < bestScore - 2) continue;
    if (pickedIds.has(item.term.id)) continue;
    picked.push(toGuess(item, "cvt-additional"));
    pickedIds.add(item.term.id);
  }

  return picked.slice(0, 5);
}

export function selectTopGuesses(scored: ScoredGuess[]): StoryGuess[] {
  const viable = scored.filter(isViable);
  if (viable.length === 0) return [];

  const cvtItems = viable.filter((s) => CVT_FAMILY.has(s.term.id));
  const nonCvtItems = viable.filter((s) => !CVT_FAMILY.has(s.term.id));

  const cvtGroup = pickCvtGroup(cvtItems, scored);
  const hasCvt = cvtGroup.length > 0;

  // Merge: if CVT present, reserve space so CVT group doesn't become 7 equal items.
  const result: StoryGuess[] = [];
  const resultIds = new Set<string>();

  const pushGuess = (guess: StoryGuess) => {
    if (resultIds.has(guess.glossaryId)) return;
    result.push(guess);
    resultIds.add(guess.glossaryId);
  };

  if (hasCvt) {
    const primaryCvt = cvtGroup.filter((g) => g.group === "cvt-primary");
    const additionalCvt = cvtGroup.filter((g) => g.group === "cvt-additional");
    const bestCvtScore = Math.max(...cvtGroup.map((g) => g.score));
    const bestNonCvtScore = nonCvtItems[0]?.score ?? 0;

    // If CVT is dominant, lead with CVT primary; otherwise include best non-CVT then CVT.
    if (bestCvtScore >= bestNonCvtScore - 1) {
      for (const g of primaryCvt.slice(0, 3)) pushGuess(g);
      for (const item of nonCvtItems.slice(0, 2)) pushGuess(toGuess(item));
      for (const g of additionalCvt) pushGuess(g);
    } else {
      for (const item of nonCvtItems.slice(0, 3)) pushGuess(toGuess(item));
      for (const g of primaryCvt.slice(0, 2)) pushGuess(g);
      for (const g of additionalCvt) pushGuess(g);
    }

    // Ensure CVT additional don't create noisy list; keep only close ones already filtered.
    const deduped = result.filter((g, idx, arr) => arr.findIndex((x) => x.glossaryId === g.glossaryId) === idx);
    deduped.sort((a, b) => b.score - a.score || a.term.localeCompare(b.term, "id"));
    // but keep CVT grouping understandable by not allowing more than 5 and preserving closeness
    return capByCloseness(deduped);
  }

  for (const item of nonCvtItems) {
    pushGuess(toGuess(item));
    if (result.length >= 5) break;
  }

  return capByCloseness(result);
}

export function buildClarifyingQuestions(): { id: string; question: string }[] {
  return [
    { id: "when", question: "Kapan keluhan ini muncul? (misalnya pagi, saat macet, atau saat kecepatan tinggi)" },
    { id: "temperature", question: "Apakah muncul saat mesin dingin, panas, atau keduanya?" },
    { id: "signs", question: "Apakah ada bunyi, bau, asap, getaran, atau kebocoran yang terlihat?" },
  ];
}
