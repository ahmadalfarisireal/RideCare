import type { StoryConfidence } from "../types";

export interface AiGuessCandidate {
  id: string;
  reason: string;
  confidence: StoryConfidence;
}

export interface AiStoryResponse {
  guesses: AiGuessCandidate[];
  followUpQuestions: string[];
}

const CONFIDENCE = new Set<StoryConfidence>(["rendah", "sedang", "tinggi"]);

const FORBIDDEN_REASON_PATTERNS: RegExp[] = [
  /\brp\b/i,
  /\bribu(?:an)?\b/i,
  /\bjuta\b/i,
  /https?:\/\//i,
  /\bwww\./i,
  /\b\d+\s*(?:km|psi|bar|mm|volt|ml)\b/i,
  /\b\d+\s*%/i,
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stripMarkdownFence(text: string): string {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

export function extractJsonText(raw: string): string {
  return stripMarkdownFence(raw);
}

function sanitizePlainText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/\s+/g, " ").trim();
  if (!cleaned) return null;
  return cleaned.slice(0, maxLength);
}

function isReasonAllowed(reason: string): boolean {
  return !FORBIDDEN_REASON_PATTERNS.some((pattern) => pattern.test(reason));
}

function sanitizeReason(value: unknown): string {
  const cleaned = sanitizePlainText(value, 160);
  if (!cleaned) return "Kemungkinan ini mirip dengan cerita kamu.";
  if (!isReasonAllowed(cleaned)) return "Kemungkinan ini mirip dengan cerita kamu.";
  return cleaned;
}

function sanitizeConfidence(value: unknown): StoryConfidence {
  return typeof value === "string" && CONFIDENCE.has(value as StoryConfidence)
    ? (value as StoryConfidence)
    : "sedang";
}

export function parseAiStoryResponse(raw: unknown, validIds: Set<string>): AiStoryResponse | null {
  if (!isRecord(raw)) return null;

  const guessesRaw = Array.isArray(raw.guesses) ? raw.guesses : [];
  const followUpsRaw = Array.isArray(raw.followUpQuestions) ? raw.followUpQuestions : [];

  const seen = new Set<string>();
  const guesses: AiGuessCandidate[] = [];
  for (const item of guessesRaw) {
    if (!isRecord(item)) continue;
    const id = typeof item.id === "string" ? item.id.trim() : "";
    if (!id || !validIds.has(id) || seen.has(id)) continue;
    seen.add(id);
    guesses.push({
      id,
      reason: sanitizeReason(item.reason),
      confidence: sanitizeConfidence(item.confidence),
    });
    if (guesses.length >= 3) break;
  }

  const followUpQuestions: string[] = [];
  const seenQ = new Set<string>();
  for (const item of followUpsRaw) {
    const q = sanitizePlainText(item, 120);
    if (!q) continue;
    const key = q.toLowerCase();
    if (seenQ.has(key)) continue;
    if (!isReasonAllowed(q)) continue;
    seenQ.add(key);
    followUpQuestions.push(q);
    if (followUpQuestions.length >= 2) break;
  }

  if (guesses.length === 0 && followUpQuestions.length === 0) return null;
  return { guesses, followUpQuestions };
}

export function parseAiStoryResponseText(text: string, validIds: Set<string>): AiStoryResponse | null {
  try {
    const jsonText = extractJsonText(text);
    const parsed = JSON.parse(jsonText) as unknown;
    return parseAiStoryResponse(parsed, validIds);
  } catch {
    return null;
  }
}
