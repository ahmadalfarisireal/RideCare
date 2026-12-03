import type {
  StoryConfidence,
  StoryExtraCauseCategory,
  StoryExtraCauseConfidence,
} from "../types";

export interface AiGuessCandidate {
  id: string;
  reason: string;
  confidence: StoryConfidence;
}

export interface AiExtraCauseCandidate {
  name: string;
  reason: string;
  howToTell: string;
  category: StoryExtraCauseCategory;
  confidence: StoryExtraCauseConfidence;
}

export interface AiStoryResponse {
  guesses: AiGuessCandidate[];
  followUpQuestions: string[];
  /** Opsi: respons lama tanpa field ini tetap valid. */
  extraCauses?: AiExtraCauseCandidate[];
}

const CONFIDENCE = new Set<StoryConfidence>(["rendah", "sedang", "tinggi"]);
const EXTRA_CONFIDENCE = new Set<StoryExtraCauseConfidence>(["rendah", "sedang"]);
const EXTRA_CATEGORIES = new Set<StoryExtraCauseCategory>([
  "rem",
  "bensin",
  "kelistrikan",
  "mesin",
  "transmisi",
  "lainnya",
]);
const WORKSHOP_ONLY_CATEGORIES = new Set<StoryExtraCauseCategory>([
  "rem",
  "bensin",
  "kelistrikan",
  "mesin",
]);

const FORBIDDEN_REASON_PATTERNS: RegExp[] = [
  /\brp\b/i,
  /\bribu(?:an)?\b/i,
  /\bjuta\b/i,
  /https?:\/\//i,
  /\bwww\./i,
  /\b\d+\s*(?:km|psi|bar|mm|volt|ml)\b/i,
  /\b\d+\s*%/i,
];

/** Pola untuk name, reason, dan howToTell pada extraCauses. */
const FORBIDDEN_EXTRA_FIELD_PATTERNS: RegExp[] = [
  ...FORBIDDEN_REASON_PATTERNS,
  /\b\d+(?:[.,]\d+)?\s*(?:cm|cc|rpm|watt|ampere|liter|derajat|persen)\b/i,
  /\b(?:bongkar|ganti|buka|periksa|cek|perbaiki|bersihkan|setel|kencangkan|lepas|pasang)\s+sendiri\b/i,
];

/**
 * Untuk kategori berisiko: dibuang jika ada ajakan tindakan mandiri,
 * termasuk tanpa kata "sendiri".
 */
const SELF_ACTION_PATTERNS: RegExp[] = [
  /\b(?:bongkar|ganti|buka|periksa|cek|perbaiki|bersihkan|setel|kencangkan|lepas|pasang)\s+sendiri\b/i,
  /\b(?:kamu|anda)\s+(?:bisa|boleh|dapat|harus|sebaiknya)?\s*(?:cek|periksa|bongkar|ganti|buka|setel|bersihkan|perbaiki|lepas|pasang)\b/i,
  /\b(?:coba|silakan|lalu|kemudian)\s+(?:cek|periksa|bongkar|ganti|buka|setel|bersihkan|perbaiki|kencangkan|lepas|pasang)\b/i,
  /(?:^|[.;:!?]\s*)(?:cek|periksa|bongkar|ganti|buka|setel|bersihkan|perbaiki|kencangkan|lepas|pasang)\b/i,
  /\bbisa\s+(?:dicek|diperiksa|dibongkar|diganti|dibuka|disetel|dibersihkan|diperbaiki)\b/i,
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

function containsForbiddenField(text: string): boolean {
  return FORBIDDEN_EXTRA_FIELD_PATTERNS.some((pattern) => pattern.test(text));
}

function containsSelfAction(text: string): boolean {
  return SELF_ACTION_PATTERNS.some((pattern) => pattern.test(text));
}

/**
 * Mengembalikan null untuk item yang tidak valid supaya
 * dibuang diam-diam tanpa menggagalkan respons seluruhnya.
 */
function sanitizeExtraCause(value: unknown): AiExtraCauseCandidate | null {
  if (!isRecord(value)) return null;

  const name = sanitizePlainText(value.name, 80);
  const reason = sanitizePlainText(value.reason, 160);
  const howToTell = sanitizePlainText(value.howToTell, 160);
  if (!name || !reason || !howToTell) return null;

  const categoryRaw =
    typeof value.category === "string" ? value.category.trim().toLowerCase() : "";
  if (!EXTRA_CATEGORIES.has(categoryRaw as StoryExtraCauseCategory)) return null;
  const category = categoryRaw as StoryExtraCauseCategory;

  const confidence: StoryExtraCauseConfidence =
    typeof value.confidence === "string" &&
    EXTRA_CONFIDENCE.has(value.confidence as StoryExtraCauseConfidence)
      ? (value.confidence as StoryExtraCauseConfidence)
      : "rendah";

  const fields = [name, reason, howToTell];
  if (fields.some((field) => containsForbiddenField(field))) return null;

  if (WORKSHOP_ONLY_CATEGORIES.has(category) && fields.some((field) => containsSelfAction(field))) {
    return null;
  }

  return { name, reason, howToTell, category, confidence };
}

export function parseAiStoryResponse(raw: unknown, validIds: Set<string>): AiStoryResponse | null {
  if (!isRecord(raw)) return null;

  const guessesRaw = Array.isArray(raw.guesses) ? raw.guesses : [];
  const followUpsRaw = Array.isArray(raw.followUpQuestions) ? raw.followUpQuestions : [];
  const extraRaw = Array.isArray(raw.extraCauses) ? raw.extraCauses : [];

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

  const extraCauses: AiExtraCauseCandidate[] = [];
  const seenExtra = new Set<string>();
  for (const item of extraRaw) {
    const cause = sanitizeExtraCause(item);
    if (!cause) continue;
    const key = cause.name.toLowerCase();
    if (seenExtra.has(key)) continue;
    seenExtra.add(key);
    extraCauses.push(cause);
    if (extraCauses.length >= 3) break;
  }

  // Opsi A: extraCauses hanya tambahan. Tanpa guesses dan followUpQuestions,
  // respons dianggap tidak cukup dan jatuh ke mesin aturan.
  if (guesses.length === 0 && followUpQuestions.length === 0) return null;
  return { guesses, followUpQuestions, extraCauses };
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
