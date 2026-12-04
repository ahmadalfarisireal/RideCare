import { CHAT_MAX_QUESTIONS } from "../limits";
import { buildChatSystemPrompt, buildChatUserPrompt, GEMINI_CHAT_RESPONSE_SCHEMA, type ChatTurn } from "./chat-prompt";
import { explainChatRejection, parseAiChatTurn, type AiChatTurn } from "./chat-schema";
import { requestGeminiJson, type GeminiFailureReason } from "./gemini";

export type ChatResult =
  | { ok: true; turn: AiChatTurn }
  | { ok: false; reason: GeminiFailureReason | "rejected" };

/** Suhu lebih tinggi agar gaya dan pilihan kata berubah-ubah. Batas keselamatan ada di validasi. */
const CHAT_TEMPERATURE = 0.9;

export async function askGeminiChat(
  turns: ChatTurn[],
  askedCount: number,
  options: { timeoutMs?: number } = {},
): Promise<ChatResult> {
  const response = await requestGeminiJson({
    systemPrompt: buildChatSystemPrompt(),
    userPrompt: buildChatUserPrompt(turns, askedCount),
    responseSchema: GEMINI_CHAT_RESPONSE_SCHEMA,
    temperature: CHAT_TEMPERATURE,
    timeoutMs: options.timeoutMs,
  });
  if (!response.ok) return response;

  const limitReached = askedCount >= CHAT_MAX_QUESTIONS;
  const turn = parseAiChatTurn(response.text, limitReached);
  if (turn) return { ok: true, turn };

  // Hanya saat development, hanya nama aturan, tanpa isi percakapan.
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[chat-ai] rejected rule=${explainChatRejection(response.text, limitReached) ?? "tidak_diketahui"}`);
  }
  return { ok: false, reason: "rejected" };
}
