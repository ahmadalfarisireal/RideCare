import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { analyzeStoryWithAi, SIMPLE_MODE_NOTICE } from "./analyze-with-ai";

function geminiResponse(payload: unknown) {
  return new Response(
    JSON.stringify({
      candidates: [{ content: { parts: [{ text: JSON.stringify(payload) }] } }],
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("analyzeStoryWithAi", () => {
  it("tidak memanggil AI bila safety menyala dan memakai aturan", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await analyzeStoryWithAi("rem blong dan tuas rem empuk");

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.source).toBe("rule");
    expect(result.safetyWarnings.length).toBeGreaterThan(0);
    expect(result.notice).toBeUndefined();
  });

  it("fallback ke aturan dengan notice bila tidak ada key", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");

    const result = await analyzeStoryWithAi("motor brebet pas digas");
    expect(result.source).toBe("rule");
    expect(result.notice).toBe(SIMPLE_MODE_NOTICE);
  });

  it("fallback ke aturan dengan notice pada 429", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 429 })));

    const result = await analyzeStoryWithAi("motor brebet pas digas");
    expect(result.source).toBe("rule");
    expect(result.notice).toBe(SIMPLE_MODE_NOTICE);
  });

  it("menampilkan klarifikasi bila AI hanya mengembalikan followUpQuestions valid", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        geminiResponse({
          guesses: [],
          followUpQuestions: ["Kapan muncul?", "Ada bunyi apa?"],
        }),
      ),
    );

    const result = await analyzeStoryWithAi("motor aneh");
    expect(result.source).toBe("ai");
    expect(result.guesses).toHaveLength(0);
    expect(result.hasConfidentMatch).toBe(false);
    expect(result.clarifyingQuestions).toHaveLength(2);
    expect(result.notice).toBeUndefined();
  });

  it("fallback ke aturan bila AI mengembalikan guesses dan followUpQuestions kosong", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(geminiResponse({ guesses: [], followUpQuestions: [] })),
    );

    const result = await analyzeStoryWithAi("motor brebet pas digas");
    expect(result.source).toBe("rule");
    expect(result.notice).toBe(SIMPLE_MODE_NOTICE);
  });

  it("memetakan dugaan AI valid ke data glossary", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        geminiResponse({
          guesses: [{ id: "busi", reason: "Mirip gejala busi.", confidence: "tinggi" }],
          followUpQuestions: [],
        }),
      ),
    );

    const result = await analyzeStoryWithAi("motor brebet pas digas");
    expect(result.source).toBe("ai");
    expect(result.guesses[0]?.glossaryId).toBe("busi");
    expect(result.guesses[0]?.aiReason).toBe("Mirip gejala busi.");
    expect(result.guesses[0]?.diy).toBeTruthy();
    expect(result.guesses[0]?.ask.length).toBeGreaterThan(0);
    expect(result.notice).toBeUndefined();
  });

  it("fallback ke aturan untuk input terlalu panjang", async () => {
    const result = await analyzeStoryWithAi("a".repeat(501));
    expect(result.source).toBe("rule");
    expect(result.notice).toBe(SIMPLE_MODE_NOTICE);
  });

  it("fallback ke aturan untuk input terlalu pendek", async () => {
    const result = await analyzeStoryWithAi("aneh");
    expect(result.source).toBe("rule");
    expect(result.notice).toBe(SIMPLE_MODE_NOTICE);
  });
});
