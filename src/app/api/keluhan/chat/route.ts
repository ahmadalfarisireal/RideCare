import { NextResponse } from "next/server";

import { analyzeStory } from "@/lib/story-engine";
import { askGeminiChat } from "@/lib/story-engine/ai/chat";
import { checkChatRateLimit } from "@/lib/story-engine/ai/chat-rate-limit";
import type { ChatTurn } from "@/lib/story-engine/ai/chat-prompt";
import {
  CHAT_MAX_MESSAGES,
  CHAT_MAX_QUESTIONS,
  CHAT_QUESTION_MAX,
  CHAT_REPLY_MAX,
  STORY_INPUT_MAX,
} from "@/lib/story-engine/limits";

export const maxDuration = 15;

/** Giliran bot bisa berisi tanggapan + pertanyaan sekaligus, jadi batasnya lebih longgar dari giliran pengguna. */
const BOT_TURN_MAX = CHAT_REPLY_MAX + CHAT_QUESTION_MAX + 200;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

/** Riwayat dari browser tidak tepercaya: bentuk, jumlah, dan panjangnya diperiksa di sini. */
function parseTurns(value: unknown): ChatTurn[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > CHAT_MAX_MESSAGES) return null;

  const turns: ChatTurn[] = [];
  for (const item of value) {
    if (typeof item !== "object" || item === null) return null;
    const { role, text } = item as { role?: unknown; text?: unknown };
    if ((role !== "user" && role !== "bot") || typeof text !== "string") return null;

    const trimmed = text.trim();
    const max = role === "user" ? STORY_INPUT_MAX : BOT_TURN_MAX;
    if (!trimmed || trimmed.length > max) return null;
    turns.push({ role, text: trimmed });
  }
  return turns;
}

/** Kunci keselamatan dari mesin aturan: dibaca dari seluruh teks pengguna, tanpa memanggil AI. */
function hasRuleDanger(turns: ChatTurn[]): boolean {
  const userText = turns
    .filter((turn) => turn.role === "user")
    .map((turn) => turn.text)
    .join(". ");
  try {
    const result = analyzeStory({ text: userText });
    return Array.isArray(result.safetyWarnings) && result.safetyWarnings.length > 0;
  } catch {
    return false;
  }
}

function fallback(reason: string) {
  // Sengaja tidak mencatat isi percakapan.
  console.warn(`[chat-ai] fallback reason=${reason}`);
  return NextResponse.json({ ok: false, reason });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Format permintaan tidak valid.");
  }
  if (typeof body !== "object" || body === null) return badRequest("Format permintaan tidak valid.");

  const { turns: rawTurns, askedCount } = body as { turns?: unknown; askedCount?: unknown };

  const turns = parseTurns(rawTurns);
  if (!turns) return badRequest("Riwayat obrolan tidak valid.");
  if (turns[turns.length - 1]?.role !== "user") return badRequest("Pesan terakhir harus dari pengguna.");
  if (typeof askedCount !== "number" || !Number.isInteger(askedCount) || askedCount < 0 || askedCount > CHAT_MAX_QUESTIONS) {
    return badRequest("Jumlah pertanyaan tidak valid.");
  }

  const rate = checkChatRateLimit(getClientIp(request));
  if (!rate.allowed) return fallback("rate_limited");

  // Tanda bahaya dari mesin aturan: berhenti bertanya, AI tidak dipanggil.
  if (hasRuleDanger(turns)) {
    return NextResponse.json({
      ok: true,
      safetyStop: true,
      turn: { done: true, reply: "", question: "", dangerCodes: [] },
    });
  }

  try {
    const result = await askGeminiChat(turns, askedCount);
    if (!result.ok) return fallback(result.reason);
    return NextResponse.json({ ok: true, safetyStop: false, turn: result.turn });
  } catch {
    return fallback("unexpected_error");
  }
}
