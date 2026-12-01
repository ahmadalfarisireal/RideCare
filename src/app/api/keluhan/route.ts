import { NextResponse } from "next/server";

import { analyzeStory } from "@/lib/story-engine";
import { analyzeStoryWithAi } from "@/lib/story-engine/ai/analyze-with-ai";
import { checkRateLimit } from "@/lib/story-engine/ai/rate-limit";
import { SIMPLE_MODE_NOTICE, STORY_INPUT_MAX, STORY_INPUT_MIN } from "@/lib/story-engine/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Format permintaan tidak valid.");
  }

  const text = typeof (body as { text?: unknown })?.text === "string" ? ((body as { text: string }).text ?? "") : "";
  const trimmed = text.trim();

  if (trimmed.length < STORY_INPUT_MIN) {
    return badRequest("Ceritakan sedikit lebih jelas supaya aku bisa mencari dugaan yang lebih bertanggung jawab.");
  }
  if (trimmed.length > STORY_INPUT_MAX) {
    return badRequest(`Cerita terlalu panjang. Maksimal ${STORY_INPUT_MAX} karakter.`);
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    console.warn("[story-ai] fallback reason=rate_limited");
    const fallback = { ...analyzeStory({ text: trimmed }), source: "rule" as const, notice: SIMPLE_MODE_NOTICE };
    return NextResponse.json(fallback, {
      status: 429,
      headers: { "Retry-After": String(Math.max(1, Math.ceil(rate.retryAfterMs / 1000))) },
    });
  }

  try {
    const result = await analyzeStoryWithAi(trimmed);
    return NextResponse.json(result);
  } catch {
    console.warn("[story-ai] fallback reason=unexpected_error");
    const fallback = { ...analyzeStory({ text: trimmed }), source: "rule" as const, notice: SIMPLE_MODE_NOTICE };
    return NextResponse.json(fallback);
  }
}
