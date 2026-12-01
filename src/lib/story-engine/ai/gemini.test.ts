import { afterEach, describe, expect, it, vi } from "vitest";

import { callGeminiStoryAnalysis } from "./gemini";

function geminiSuccessResponse() {
  return new Response(
    JSON.stringify({
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  guesses: [{ id: "busi", reason: "Mirip gejala busi.", confidence: "sedang" }],
                  followUpQuestions: [],
                }),
              },
            ],
          },
        },
      ],
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("callGeminiStoryAnalysis", () => {
  it("fallback no_key bila GEMINI_API_KEY kosong", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "no_key" });
  });

  it("fallback no_model bila GEMINI_MODEL kosong", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "");
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "no_model" });
  });

  it("mengirim key lewat header x-goog-api-key dan memakai JSON mode", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    const fetchMock = vi.fn().mockResolvedValue(geminiSuccessResponse());
    vi.stubGlobal("fetch", fetchMock);

    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result.ok).toBe(true);

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toContain("/models/gemini-test:generateContent");
    expect(url).not.toContain("test-key");
    expect((init.headers as Record<string, string>)["x-goog-api-key"]).toBe("test-key");

    const body = JSON.parse(init.body as string) as Record<string, unknown>;
    const generationConfig = body.generationConfig as Record<string, unknown>;
    expect(generationConfig.responseMimeType).toBe("application/json");
    expect(generationConfig.responseSchema).toBeTruthy();
    const contents = body.contents as Array<{ parts: Array<{ text: string }> }>;
    expect(contents[0].parts[0].text).toContain("<cerita_pengguna>");
  });

  it("fallback rate_limited pada 429", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 429 })));
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "rate_limited" });
  });

  it("fallback http_error pada 5xx", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "http_error" });
  });

  it("fallback bad_response bila JSON kandidat tidak valid", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ candidates: [{ content: { parts: [{ text: "{ rusak" }] } }] }),
          { status: 200 },
        ),
      ),
    );
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "bad_response" });
  });

  it("fallback timeout setelah batas waktu", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url: string, init: RequestInit) =>
          new Promise((_resolve, reject) => {
            init.signal?.addEventListener("abort", () => {
              const error = new Error("Aborted");
              error.name = "AbortError";
              reject(error);
            });
          }),
      ),
    );
    const result = await callGeminiStoryAnalysis("motor brebet", { timeoutMs: 5 });
    expect(result).toEqual({ ok: false, reason: "timeout" });
  });

  it("fallback network_error saat fetch gagal", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    const result = await callGeminiStoryAnalysis("motor brebet");
    expect(result).toEqual({ ok: false, reason: "network_error" });
  });
});
