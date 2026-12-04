import type { ChatTurn } from "@/lib/story-engine/ai/chat-prompt";
import type { AiChatTurn } from "@/lib/story-engine/ai/chat-schema";
import { AI_CLIENT_TIMEOUT_MS } from "@/lib/story-engine/limits";

export interface ChatTurnRequest {
  turns: ChatTurn[];
  askedCount: number;
}

export type ChatTurnRequestResult =
  | { status: "ok"; turn: AiChatTurn; safetyStop: boolean }
  | { status: "fallback"; reason: string };

function isAiChatTurn(value: unknown): value is AiChatTurn {
  if (typeof value !== "object" || value === null) return false;
  const turn = value as Record<string, unknown>;
  return (
    typeof turn.done === "boolean" &&
    typeof turn.reply === "string" &&
    typeof turn.question === "string" &&
    Array.isArray(turn.dangerCodes) &&
    turn.dangerCodes.every((code) => typeof code === "string")
  );
}

/**
 * Meminta giliran obrolan berikutnya dari AI. Tidak pernah melempar error:
 * kegagalan apa pun dikembalikan sebagai "fallback" supaya chat memakai pertanyaan tetap.
 */
export async function requestChatTurn(input: ChatTurnRequest): Promise<ChatTurnRequestResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AI_CLIENT_TIMEOUT_MS);

  try {
    const response = await fetch("/api/keluhan/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal: controller.signal,
    });
    if (!response.ok) return { status: "fallback", reason: `http_${response.status}` };

    const body = (await response.json().catch(() => null)) as unknown;
    if (typeof body !== "object" || body === null) return { status: "fallback", reason: "bad_response" };

    const data = body as Record<string, unknown>;
    if (data.ok === false) {
      return { status: "fallback", reason: typeof data.reason === "string" ? data.reason : "unknown" };
    }
    if (data.ok === true && isAiChatTurn(data.turn)) {
      return { status: "ok", turn: data.turn, safetyStop: data.safetyStop === true };
    }
    return { status: "fallback", reason: "bad_response" };
  } catch {
    return { status: "fallback", reason: controller.signal.aborted ? "timeout" : "network_error" };
  } finally {
    clearTimeout(timer);
  }
}
