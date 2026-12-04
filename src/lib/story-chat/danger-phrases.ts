import type { StorySafetyCode } from "@/lib/story-engine/types";

/**
 * Tanda bahaya yang ditemukan AI (misalnya dari jawaban "iya") tidak ada di teks pengguna.
 * Frasa ini ditambahkan ke teks keselamatan supaya peringatan yang tampil tetap berasal
 * dari mesin aturan, bukan dari kalimat buatan AI.
 */
export const AI_DANGER_PHRASES = {
  rem_tidak_pakem: "rem blong dan tuas rem empuk",
  bensin_merembes: "bensin merembes",
  bau_gosong_listrik: "bau gosong dari kabel",
  bunyi_logam_bergesek: "bunyi logam bergesek",
} as const satisfies Partial<Record<StorySafetyCode, string>>;

export function appendAiDangerPhrases(text: string, codes: Iterable<StorySafetyCode>): string {
  const table: Partial<Record<StorySafetyCode, string>> = AI_DANGER_PHRASES;
  const phrases = Array.from(new Set(codes))
    .map((code) => table[code])
    .filter((phrase): phrase is string => Boolean(phrase));

  if (phrases.length === 0) return text;
  return [text, ...phrases].filter(Boolean).join(". ");
}
