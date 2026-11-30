import { STORY_DISCLAIMER } from "./disclaimer";
import { buildClarifyingQuestions, scoreGlossaryTerms, selectTopGuesses } from "./matcher";
import { detectSafetyWarnings } from "./safety";
import type { StoryAnalysisResult, StoryGuess, StoryInput } from "./types";

function applySafetyToGuesses(guesses: StoryGuess[], workshopOnly: boolean): StoryGuess[] {
  if (!workshopOnly) return guesses;
  return guesses.map((guess) => ({
    ...guess,
    diy: "bengkel",
    diyLabel: "Bengkel saja",
    diyWhy:
      guess.diyWhy ??
      "Karena ada tanda keselamatan, jangan bongkar atau perbaiki sendiri. Bawa ke bengkel atau teknisi.",
  }));
}

export function analyzeStory(input: StoryInput): StoryAnalysisResult {
  const text = input.text?.trim() ?? "";
  const safety = detectSafetyWarnings(text);
  const scored = scoreGlossaryTerms(text);
  let guesses = selectTopGuesses(scored);

  const hasRemOrBensin = safety.codes.has("rem_tidak_pakem") || safety.codes.has("bensin_merembes");

  // Decision 5: bensin merembes weak signal => warning only
  if (safety.hasBensinWarning && !safety.hasStrongBensinLeak) {
    guesses = [];
  }

  // Decision 5: rem and bensin => workshop only, no DIY
  if (hasRemOrBensin) {
    guesses = applySafetyToGuesses(guesses, true);
  }

  const hasConfidentMatch = guesses.length > 0;
  const clarifyingQuestions = hasConfidentMatch ? [] : buildClarifyingQuestions();

  return {
    source: "rule",
    inputText: text,
    safetyWarnings: safety.warnings,
    guesses,
    hasConfidentMatch,
    clarifyingQuestions,
    disclaimer: STORY_DISCLAIMER,
  };
}
