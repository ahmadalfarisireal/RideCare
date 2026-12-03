import { STORY_INPUT_MAX } from "@/lib/story-engine/limits";
import type { StoryChatAnswer } from "./types";

/** Jawaban "tidak/belum" tidak dikirim agar tidak terbaca sebagai gejala. */
const NEGATIVE = /\b(tidak|belum|nggak|gak)\b/i;

/**
 * Menyusun teks analisis dalam batas karakter. Pesan terbaru dan cerita awal
 * diutamakan, lalu pesan lain, lalu jawaban pendamping yang masih muat.
 */
export function fitAnalysisText(
  stories: string[],
  answers: StoryChatAnswer[],
  max: number = STORY_INPUT_MAX,
): string {
  const clean = (part: string) => part.trim().replace(/\.+$/u, "");
  const messages = stories.map(clean).filter(Boolean);
  const extras = answers
    .map((answer) => clean(answer.optionId ? answer.phrase : answer.text))
    .filter((phrase) => phrase.length >= 8 && !NEGATIVE.test(phrase));

  const parts = [...messages, ...extras];
  const priority = parts.map((_, index) => index);
  if (messages.length > 1) {
    priority.splice(messages.length - 1, 1);
    priority.unshift(messages.length - 1);
  }

  const chosen = new Set<number>();
  const join = () => parts.filter((_, index) => chosen.has(index)).join(". ");
  for (const index of priority) {
    chosen.add(index);
    if (join().length > max) chosen.delete(index);
  }
  return join();
}
