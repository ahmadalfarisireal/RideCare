import { CHAT_MAX_QUESTIONS } from "../limits";
import { buildChatSystemPrompt, buildChatUserPrompt, GEMINI_CHAT_RESPONSE_SCHEMA, type ChatTurn } from "./chat-prompt";
import { parseAiChatTurn, type AiChatTurn } from "./chat-schema";
import { requestGeminiJson, type GeminiFailureReason } from "./gemini";

export type ChatResult =
  | { ok: true; turn: AiChatTurn }
  | { ok: false; reason: GeminiFailureReason | "rejected" };

export async function askGeminiChat(
  turns: ChatTurn[],
  askedCount: number,
  options: { timeoutMs?: number } = {},
): Promise<ChatResult> {
  const response = await requestGeminiJson({
    systemPrompt: buildChatSystemPrompt(),
    userPrompt: buildChatUserPrompt(turns, askedCount),
    responseSchema: GEMINI_CHAT_RESPONSE_SCHEMA,
    temperature: 0.5,
    timeoutMs: options.timeoutMs,
  });
  if (!response.ok) return response;

  const turn = parseAiChatTurn(response.text, askedCount >= CHAT_MAX_QUESTIONS);
  return turn ? { ok: true, turn } : { ok: false, reason: "rejected" };
}
