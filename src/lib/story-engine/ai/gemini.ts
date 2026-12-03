import { componentTerms as glossaryTerms } from "@/data/glossary";
import { buildSystemPrompt, buildUserPrompt, GEMINI_RESPONSE_SCHEMA } from "./prompt";
import { parseAiStoryResponseText, type AiStoryResponse } from "./schema";

export type GeminiFailureReason =
  | "no_key"
  | "no_model"
  | "timeout"
  | "rate_limited"
  | "http_error"
  | "bad_response"
  | "network_error";

export type GeminiResult =
  | { ok: true; data: AiStoryResponse }
  | { ok: false; reason: GeminiFailureReason };

interface GeminiOptions {
  timeoutMs?: number;
}

export async function callGeminiStoryAnalysis(text: string, options: GeminiOptions = {}): Promise<GeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim();
  if (!apiKey) return { ok: false, reason: "no_key" };
  if (!model) return { ok: false, reason: "no_model" };

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 10_000;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemPrompt() }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: buildUserPrompt(text) }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: GEMINI_RESPONSE_SCHEMA,
        },
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (response.status === 429) return { ok: false, reason: "rate_limited" };
    if (!response.ok) return { ok: false, reason: "http_error" };

    const json = (await response.json()) as unknown;
    const textOut = extractCandidateText(json);
    if (!textOut) return { ok: false, reason: "bad_response" };

    const validIds = new Set(glossaryTerms.map((t) => t.id));
    const data = parseAiStoryResponseText(textOut, validIds);
    if (!data) return { ok: false, reason: "bad_response" };
    return { ok: true, data };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return { ok: false, reason: "timeout" };
    }
    return { ok: false, reason: "network_error" };
  } finally {
    clearTimeout(timeout);
  }
}

function extractCandidateText(json: unknown): string | null {
  if (typeof json !== "object" || json === null) return null;
  const obj = json as Record<string, unknown>;
  const candidates = Array.isArray(obj.candidates) ? obj.candidates : [];
  const first = candidates[0];
  if (typeof first !== "object" || first === null) return null;
  const content = (first as Record<string, unknown>).content;
  if (typeof content !== "object" || content === null) return null;
  const parts = Array.isArray((content as Record<string, unknown>).parts)
    ? ((content as Record<string, unknown>).parts as unknown[])
    : [];
  const textPart = parts.find((p) => typeof p === "object" && p !== null && typeof (p as Record<string, unknown>).text === "string");
  if (!textPart) return null;
  return (textPart as Record<string, unknown>).text as string;
}


