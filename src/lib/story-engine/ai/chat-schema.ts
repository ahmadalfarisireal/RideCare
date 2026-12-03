import { CHAT_QUESTION_MAX, CHAT_REPLY_MAX } from "../limits";
import type { StorySafetyCode } from "../types";
import { extractJsonText } from "./schema";

export interface AiChatTurn {
  done: boolean;
  reply: string;
  question: string;
  /** Hanya boleh MENAMBAH peringatan, tidak pernah menghapus. */
  dangerCodes: StorySafetyCode[];
}

const DANGER_CODES: StorySafetyCode[] = [
  "rem_tidak_pakem",
  "bensin_merembes",
  "bau_gosong_listrik",
  "bunyi_logam_bergesek",
];

const ACTIONS = "(?:bongkar|ganti|buka|periksa|cek|perbaiki|bersihkan|setel|kencangkan|lepas|pasang)";

const FORBIDDEN: RegExp[] = [
  // Harga, tautan, angka teknis
  /\brp\b|\brp\s?\d|\b(?:ribu(?:an)?|juta)\b/i,
  /https?:\/\/|\bwww\./i,
  /\b\d+(?:[.,]\d+)?\s*(?:(?:km|psi|bar|mm|cm|cc|rpm|volt|watt|ampere|ml|liter|derajat|persen)\b|%)/i,
  // Ajakan tindakan mandiri. Pertanyaan seperti "kapan kamu ganti oli?" tetap boleh.
  new RegExp(`\\b${ACTIONS}\\s+sendiri\\b`, "i"),
  new RegExp(`\\b(?:coba|silakan)\\s+(?:kamu\\s+)?${ACTIONS}`, "i"),
  new RegExp(`\\bkamu\\s+(?:bisa|boleh|harus|sebaiknya)\\s+${ACTIONS}`, "i"),
  new RegExp(`(?:^|[.;:!]\\s*)${ACTIONS}\\b`, "i"),
  // Mengajak mengendarai atau menyatakan aman
  /\b(?:coba|silakan)\s+(?:kamu\s+)?(?:kendarai|jalankan|bawa jalan|dipakai jalan|test ?ride|tes jalan)/i,
  /(?<!\b(?:belum|tidak|apakah)\s(?:tentu\s)?)\baman\s+(?:untuk\s+)?(?:dipakai|dikendarai|digunakan|jalan)\b(?![^.!?]*\?)/i,
  /\btidak perlu (?:ke )?bengkel\b/i,
  // Diagnosis pasti
  /(?<!\b(?:belum|tidak|bukan)\s(?:bisa\s|diagnosis\s)?)\b(?:pasti|dipastikan|sudah jelas)\b/i,
];

function clean(value: unknown): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function isAllowed(text: string, maxLength: number): boolean {
  return text.length <= maxLength && !FORBIDDEN.some((pattern) => pattern.test(text));
}

/** Mengembalikan null bila keluaran harus ditolak dan chat memakai fallback. */
export function parseAiChatTurn(raw: string, limitReached: boolean): AiChatTurn | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(extractJsonText(raw));
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
  const data = parsed as Record<string, unknown>;
  if (typeof data.done !== "boolean") return null;

  const codes = Array.isArray(data.dangerCodes) ? data.dangerCodes : [];
  const dangerCodes = DANGER_CODES.filter((code) => codes.includes(code));
  // Tanda bahaya tetap diteruskan walau kalimat AI ditolak.
  if (dangerCodes.length > 0) return { done: true, reply: "", question: "", dangerCodes };

  const reply = clean(data.reply);
  if (!isAllowed(reply, CHAT_REPLY_MAX)) return null;

  const done = limitReached || data.done;
  if (done) return { done, reply, question: "", dangerCodes };

  const question = clean(data.question);
  const questionMarks = question.split("?").length - 1;
  if (!question || questionMarks > 1 || !isAllowed(question, CHAT_QUESTION_MAX)) return null;

  return { done, reply, question, dangerCodes };
}
