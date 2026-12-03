import type { CompanionAnswers, MotorType } from "@/lib/complaint-engine";
import type { StorySafetyWarning } from "@/lib/story-engine";

export type StoryChatQuestionId =
  | "motor-type"
  | "engine-temperature"
  | "other-signs"
  | "indicator-light"
  | "started-when"
  | "accident-flood"
  | "warmup-disappear"
  | "parts-replaced"
  | "getting-worse";

export type StoryChatPhase = "story" | "questions" | "analyzing" | "result";

export interface StoryChatOption {
  id: string;
  label: string;
  phrase: string;
  patch?: Partial<CompanionAnswers>;
  motorcycleType?: MotorType;
}

export interface StoryChatQuestion {
  id: StoryChatQuestionId;
  text: string;
  options: StoryChatOption[];
  skipPatterns: RegExp[];
  fallback?: boolean;
  fields?: (keyof CompanionAnswers)[];
}

export interface StoryChatAnswer {
  questionId: StoryChatQuestionId | string;
  optionId?: string;
  label: string;
  text: string;
  phrase: string;
  patch: Partial<CompanionAnswers>;
  motorcycleType?: MotorType;
}

export type StoryChatMessageRole = "bot" | "user" | "system" | "safety";

export interface StoryChatMessage {
  id: string;
  role: StoryChatMessageRole;
  text: string;
  createdAt?: number;
  safetyWarnings?: StorySafetyWarning[];
}

export type StoryChatAnswerState = Partial<CompanionAnswers> | StoryChatAnswer[];
