import { getStoryChatQuestion } from "@/data/ui/story-chat-questions";
import type { CompanionAnswers, MotorType } from "@/lib/complaint-engine";
import type { StoredComplaintInput } from "@/lib/storage/complaint-session";
import { MIN_SUBMIT_INTERVAL_MS } from "@/lib/story-engine/limits";
import { extractStoryAnswers, inferMotorType } from "./selection";
import type { StoryChatAnswer, StoryChatOption, StoryChatQuestion } from "./types";

const UNKNOWN_ANSWER_PATTERN =
  /\b(tidak tahu|nggak tahu|gak tahu|belum tahu|tidak yakin|nggak yakin|gak yakin)\b/;

function resolveQuestion(
  questionInput: StoryChatQuestion | string,
): StoryChatQuestion | undefined {
  if (typeof questionInput !== "string") return questionInput;
  return getStoryChatQuestion(questionInput);
}

function joinSentences(parts: string[]): string {
  const cleaned = parts
    .map((part) => part.trim().replace(/[.]+$/u, ""))
    .filter(Boolean);

  if (cleaned.length === 0) return "";
  return `${cleaned.join(". ")}.`;
}

function addFlagPhrase(
  phrases: string[],
  value: boolean | "tidak_tahu" | undefined,
  labels: { yes: string; no: string; unknown: string },
): void {
  if (value === true) phrases.push(labels.yes);
  else if (value === false) phrases.push(labels.no);
  else if (value === "tidak_tahu") phrases.push(labels.unknown);
}

export function answersToPhrases(answers: Partial<CompanionAnswers>): string[] {
  const phrases: string[] = [];

  if (answers.engineTemperature === "dingin") {
    phrases.push("masalah paling terasa saat mesin dingin");
  } else if (answers.engineTemperature === "panas") {
    phrases.push("masalah muncul setelah mesin panas");
  } else if (answers.engineTemperature === "tidak_tahu") {
    phrases.push("masalah muncul saat mesin dingin maupun panas");
  }

  addFlagPhrase(phrases, answers.indicatorLight, {
    yes: "lampu indikator menyala",
    no: "lampu indikator tidak menyala",
    unknown: "aku belum tahu apakah lampu indikator menyala",
  });

  addFlagPhrase(phrases, answers.smoke, {
    yes: "ada asap",
    no: "tidak ada asap",
    unknown: "aku belum tahu apakah ada asap",
  });

  addFlagPhrase(phrases, answers.unusualSound, {
    yes: "ada suara tidak biasa",
    no: "tidak ada suara tidak biasa",
    unknown: "aku belum tahu apakah ada suara tidak biasa",
  });

  addFlagPhrase(phrases, answers.leak, {
    yes: "ada kebocoran",
    no: "tidak ada kebocoran",
    unknown: "aku belum tahu apakah ada kebocoran",
  });

  addFlagPhrase(phrases, answers.smell, {
    yes: "ada bau tidak biasa",
    no: "tidak ada bau tidak biasa",
    unknown: "aku belum tahu apakah ada bau tidak biasa",
  });

  addFlagPhrase(phrases, answers.disappearsAfterWarmup, {
    yes: "keluhan hilang setelah mesin dipakai beberapa menit",
    no: "keluhan tidak hilang setelah mesin dipakai beberapa menit",
    unknown: "aku belum tahu apakah keluhan hilang setelah mesin dipakai beberapa menit",
  });

  addFlagPhrase(phrases, answers.afterAccidentOrFlood, {
    yes: "motor pernah mengalami kecelakaan atau banjir",
    no: "motor belum pernah mengalami kecelakaan atau banjir",
    unknown: "aku tidak tahu apakah motor pernah kecelakaan atau banjir",
  });

  addFlagPhrase(phrases, answers.replacedPartsBefore, {
    yes: "komponen terkait sudah pernah diganti",
    no: "komponen terkait belum pernah diganti",
    unknown: "aku tidak tahu apakah komponen terkait sudah pernah diganti",
  });

  return phrases;
}

export function parseFreeTextAnswer(text: string): StoryChatAnswer;
export function parseFreeTextAnswer(
  question: StoryChatQuestion | string,
  text: string,
): StoryChatAnswer;
export function parseFreeTextAnswer(
  questionOrText: StoryChatQuestion | string,
  maybeText?: string,
): StoryChatAnswer {
  const text = (maybeText ?? (typeof questionOrText === "string" ? questionOrText : "")).trim();
  const question = maybeText === undefined ? undefined : resolveQuestion(questionOrText);
  const questionId =
    question?.id ??
    (typeof questionOrText === "string" && maybeText !== undefined ? questionOrText : "free-text");

  const extracted = extractStoryAnswers(text);
  const patch: Partial<CompanionAnswers> = {};
  let motorcycleType: MotorType | undefined;

  if (question) {
    if (question.id === "motor-type") {
      motorcycleType = inferMotorType(text);
    } else if (question.fields) {
      for (const field of question.fields) {
        const value = extracted[field];
        if (value !== undefined) {
          (patch as Record<string, unknown>)[field] = value;
        }
      }

      if (UNKNOWN_ANSWER_PATTERN.test(text.toLowerCase())) {
        for (const field of question.fields) {
          if ((patch as Record<string, unknown>)[field] === undefined) {
            (patch as Record<string, unknown>)[field] = "tidak_tahu";
          }
        }
      }
    }
  } else {
    Object.assign(patch, extracted);
  }

  return {
    questionId,
    label: text,
    text,
    phrase: text,
    patch,
    ...(motorcycleType ? { motorcycleType } : {}),
  };
}

export function buildAnswer(
  questionInput: StoryChatQuestion | string,
  input: StoryChatOption | string,
): StoryChatAnswer {
  if (typeof input === "string") {
    return parseFreeTextAnswer(questionInput, input);
  }

  const question = resolveQuestion(questionInput);
  const questionId =
    question?.id ?? (typeof questionInput === "string" ? questionInput : questionInput.id);

  return {
    questionId,
    optionId: input.id,
    label: input.label,
    text: input.label,
    phrase: input.phrase,
    patch: input.patch ? { ...input.patch } : {},
    ...(input.motorcycleType ? { motorcycleType: input.motorcycleType } : {}),
  };
}

export interface BuildStorySessionInputArgs {
  story: string;
  answers?: StoryChatAnswer[] | Partial<CompanionAnswers>;
  motorcycleType?: MotorType;
}

function answerPhrase(answer: StoryChatAnswer): string {
  if (answer.optionId) return answer.phrase.trim();
  return answer.text.trim() || answer.phrase.trim();
}

export function buildStorySessionInput({
  story,
  answers,
  motorcycleType,
}: BuildStorySessionInputArgs): StoredComplaintInput {
  const trimmedStory = story.trim();
  const answerList = Array.isArray(answers) ? answers : [];
  const explicitPatch = Array.isArray(answers) ? {} : answers ?? {};

  const finalAnswers: CompanionAnswers = { ...extractStoryAnswers(trimmedStory) };
  for (const answer of answerList) {
    Object.assign(finalAnswers, answer.patch ?? {});
  }
  Object.assign(finalAnswers, explicitPatch);

  const parts: string[] = [];
  if (trimmedStory) parts.push(trimmedStory);

  if (answerList.length > 0) {
    for (const answer of answerList) {
      const phrase = answerPhrase(answer);
      if (phrase) parts.push(phrase);
    }
  } else {
    parts.push(...answersToPhrases(explicitPatch));
  }

  const answeredMotorType = answerList.find((answer) => answer.motorcycleType)?.motorcycleType;
  const finalMotorType =
    motorcycleType ?? answeredMotorType ?? inferMotorType(trimmedStory) ?? "matik";

  return {
    motorcycleType: finalMotorType,
    complaint: joinSentences(parts),
    answers: finalAnswers,
  };
}

export interface BuildSafetyTextInput {
  story: string;
  answers?: StoryChatAnswer[] | Partial<CompanionAnswers>;
}

export function buildSafetyText(
  story: string,
  answers?: StoryChatAnswer[] | Partial<CompanionAnswers>,
): string;
export function buildSafetyText(input: BuildSafetyTextInput): string;
export function buildSafetyText(
  storyOrInput: string | BuildSafetyTextInput,
  maybeAnswers?: StoryChatAnswer[] | Partial<CompanionAnswers>,
): string {
  const story = typeof storyOrInput === "string" ? storyOrInput : storyOrInput.story;
  const answers = typeof storyOrInput === "string" ? maybeAnswers : storyOrInput.answers;

  const parts: string[] = [];
  if (story.trim()) parts.push(story.trim());

  if (Array.isArray(answers)) {
    for (const answer of answers) {
      const phrase = answerPhrase(answer);
      if (phrase) parts.push(phrase);
    }
  } else if (answers) {
    parts.push(...answersToPhrases(answers));
  }

  return joinSentences(parts);
}

export type StoryChatSubmitKind = "story" | "typed-answer" | "quick-answer";

export function shouldThrottleSubmit(
  kind: StoryChatSubmitKind,
  lastSubmitAt: number,
  now: number = Date.now(),
  intervalMs: number = MIN_SUBMIT_INTERVAL_MS,
): boolean {
  if (kind === "quick-answer") return false;
  if (!Number.isFinite(lastSubmitAt) || lastSubmitAt <= 0) return false;
  return now - lastSubmitAt < intervalMs;
}
