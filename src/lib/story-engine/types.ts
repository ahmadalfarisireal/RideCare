import type { GlossaryDiy } from "@/types/glossary";

export interface StoryInput {
  text: string;
}

export type StoryDiyStatus = GlossaryDiy;

export type StorySafetyCode =
  | "rem_tidak_pakem"
  | "bensin_merembes"
  | "bau_gosong_listrik"
  | "bunyi_logam_bergesek";

export interface StorySafetyWarning {
  code: StorySafetyCode;
  message: string;
  detail: string;
}

export type StoryConfidence = "rendah" | "sedang" | "tinggi";

export interface StoryGuess {
  glossaryId: string;
  term: string;
  shortReason: string;
  diy: StoryDiyStatus;
  diyLabel: string;
  diyWhy?: string;
  ask: string[];
  score: number;
  group?: "cvt-primary" | "cvt-additional";
  aiReason?: string;
  confidence?: StoryConfidence;
}

export interface StoryClarifyingQuestion {
  id: string;
  question: string;
}

export type StoryExtraCauseCategory =
  | "rem"
  | "bensin"
  | "kelistrikan"
  | "mesin"
  | "transmisi"
  | "lainnya";

export type StoryExtraCauseConfidence = "rendah" | "sedang";

export interface StoryExtraCause {
  name: string;
  reason: string;
  howToTell: string;
  category: StoryExtraCauseCategory;
  confidence: StoryExtraCauseConfidence;
  /** Ditentukan dari category di kode, bukan dari kalimat AI. */
  diy: "bengkel" | "hati";
  diyLabel: string;
}

export interface StoryAnalysisResult {
  source: "rule" | "ai";
  inputText: string;
  safetyWarnings: StorySafetyWarning[];
  guesses: StoryGuess[];
  hasConfidentMatch: boolean;
  clarifyingQuestions: StoryClarifyingQuestion[];
  disclaimer: string;
  notice?: string;
  /** Dugaan tambahan dari AI, di luar daftar glossary. Hanya ada pada hasil AI. */
  extraCauses?: StoryExtraCause[];
}

export interface StorySynonymEntry {
  glossaryId: string;
  phrases: string[];
  weight?: number;
}

export interface StorySafetyTrigger {
  code: StorySafetyCode;
  patterns: RegExp[];
  message: string;
  detail: string;
  /** When true, strong safety warning should suppress DIY suggestions in guesses. */
  workshopOnly: boolean;
}
