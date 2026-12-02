import {
  analyzeStory,
  detectSafetyWarnings,
  type StoryAnalysisResult,
  type StorySafetyWarning,
} from "@/lib/story-engine";
import {
  AI_CLIENT_TIMEOUT_MS,
  SIMPLE_MODE_NOTICE,
  STORY_INPUT_MAX,
  STORY_INPUT_MIN,
} from "@/lib/story-engine/limits";

export type StoryTextValidation =
  | { status: "ok"; text: string }
  | {
      status: "terlalu_pendek";
      message: string;
      length: number;
      minLength: number;
    }
  | {
      status: "terlalu_panjang";
      message: string;
      length: number;
      maxLength: number;
    };

export type StoryAnalysisRequestResult =
  | { status: "ok"; result: StoryAnalysisResult }
  | { status: "error"; message: string }
  | {
      status: "terlalu_panjang";
      message: string;
      length: number;
      maxLength: number;
    };

export interface StoryAnalysisRequestInput {
  text: string;
  safetyText?: string;
}

export function validateStoryText(text: string): StoryTextValidation {
  const trimmed = text.trim();
  const length = trimmed.length;

  if (length < STORY_INPUT_MIN) {
    return {
      status: "terlalu_pendek",
      message:
        "Ceritakan sedikit lebih jelas supaya aku bisa mencari dugaan yang lebih bertanggung jawab.",
      length,
      minLength: STORY_INPUT_MIN,
    };
  }

  if (length > STORY_INPUT_MAX) {
    return {
      status: "terlalu_panjang",
      message: `Cerita terlalu panjang. Maksimal ${STORY_INPUT_MAX} karakter.`,
      length,
      maxLength: STORY_INPUT_MAX,
    };
  }

  return { status: "ok", text: trimmed };
}

export function isStoryAnalysisResult(value: unknown): value is StoryAnalysisResult {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    (obj.source === "ai" || obj.source === "rule") &&
    typeof obj.inputText === "string" &&
    Array.isArray(obj.safetyWarnings) &&
    Array.isArray(obj.guesses) &&
    typeof obj.hasConfidentMatch === "boolean" &&
    Array.isArray(obj.clarifyingQuestions) &&
    typeof obj.disclaimer === "string"
  );
}

function mergeWarnings(
  first: StorySafetyWarning[],
  second: StorySafetyWarning[],
): StorySafetyWarning[] {
  const merged: StorySafetyWarning[] = [];
  const seen = new Set<string>();

  for (const warning of [...first, ...second]) {
    if (seen.has(warning.code)) continue;
    seen.add(warning.code);
    merged.push(warning);
  }

  return merged;
}

function withSafetyWarnings(
  result: StoryAnalysisResult,
  warnings: StorySafetyWarning[],
): StoryAnalysisResult {
  const safetyWarnings = mergeWarnings(result.safetyWarnings, warnings);
  if (safetyWarnings.length === 0) return result;

  return {
    ...result,
    safetyWarnings,
    guesses: result.guesses.map((guess) => ({
      ...guess,
      diy: "bengkel",
      diyLabel: "Bengkel saja",
      diyWhy:
        guess.diyWhy ??
        "Karena ada tanda keselamatan, jangan bongkar atau perbaiki sendiri. Bawa ke bengkel atau teknisi.",
    })),
  };
}

function localFallback(text: string): StoryAnalysisResult {
  return {
    ...analyzeStory({ text }),
    source: "rule",
    notice: SIMPLE_MODE_NOTICE,
  };
}

export async function requestStoryAnalysis(
  input: StoryAnalysisRequestInput,
): Promise<StoryAnalysisRequestResult> {
  const validation = validateStoryText(input.text);

  if (validation.status === "terlalu_panjang") {
    return {
      status: "terlalu_panjang",
      message: validation.message,
      length: validation.length,
      maxLength: validation.maxLength,
    };
  }

  if (validation.status === "terlalu_pendek") {
    return { status: "error", message: validation.message };
  }

  const text = validation.text;
  const safetyText = input.safetyText?.trim() || text;
  const safety = detectSafetyWarnings(safetyText);

  if (safety.warnings.length > 0) {
    const result = analyzeStory({ text });
    return { status: "ok", result: withSafetyWarnings(result, safety.warnings) };
  }

  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | null = null;

  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("timeout"));
    }, AI_CLIENT_TIMEOUT_MS);
  });

  try {
    const response = await Promise.race([
      fetch("/api/keluhan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      }),
      timeout,
    ]);

    const body = (await response.json().catch(() => null)) as unknown;

    if (response.ok && isStoryAnalysisResult(body)) {
      return { status: "ok", result: body };
    }

    if (response.status === 400 && typeof body === "object" && body !== null) {
      const message = (body as Record<string, unknown>).error;
      if (typeof message === "string" && message) {
        return { status: "error", message };
      }
    }

    if (isStoryAnalysisResult(body)) {
      return { status: "ok", result: body };
    }

    return { status: "ok", result: localFallback(text) };
  } catch {
    return { status: "ok", result: localFallback(text) };
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
}
