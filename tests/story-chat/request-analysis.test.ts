import { afterEach, describe, expect, it, vi } from "vitest";

import {
  isStoryAnalysisResult,
  requestStoryAnalysis,
  validateStoryText,
} from "@/lib/story-chat/request-analysis";
import { analyzeStory } from "@/lib/story-engine";
import {
  AI_CLIENT_TIMEOUT_MS,
  SIMPLE_MODE_NOTICE,
  STORY_INPUT_MAX,
} from "@/lib/story-engine/limits";

function jsonResponse(body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("validateStoryText", () => {
  it("mengembalikan status terlalu_panjang untuk teks yang melebihi batas", () => {
    const result = validateStoryText("a".repeat(STORY_INPUT_MAX + 1));

    expect(result.status).toBe("terlalu_panjang");
    if (result.status === "terlalu_panjang") {
      expect(result.maxLength).toBe(STORY_INPUT_MAX);
    }
  });
});

describe("requestStoryAnalysis", () => {
  it("memakai respons API yang valid", async () => {
    const sample = analyzeStory({ text: "motor brebet pas digas" });
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(sample));
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestStoryAnalysis({ text: "motor brebet pas digas" });

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.result).toEqual(sample);
    }
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/keluhan");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({
      method: "POST",
      body: JSON.stringify({ text: "motor brebet pas digas" }),
    });
  });

  it("jatuh ke analyzeStory dengan SIMPLE_MODE_NOTICE saat fetch gagal", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("jaringan putus"));
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestStoryAnalysis({ text: "motor susah hidup pagi" });

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.result.source).toBe("rule");
      expect(result.result.notice).toBe(SIMPLE_MODE_NOTICE);
    }
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("jatuh ke analyzeStory dengan SIMPLE_MODE_NOTICE saat timeout", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn(() => new Promise<Response>(() => undefined));
    vi.stubGlobal("fetch", fetchMock);

    const pending = requestStoryAnalysis({ text: "motor susah hidup pagi" });
    await vi.advanceTimersByTimeAsync(AI_CLIENT_TIMEOUT_MS + 1);
    const result = await pending;

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.result.source).toBe("rule");
      expect(result.result.notice).toBe(SIMPLE_MODE_NOTICE);
    }
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("melewati fetch dan menampilkan safety untuk rem, bensin, bau gosong, dan logam", async () => {
    const stories = [
      "rem blong dan tuas rem empuk",
      "bensin bocor di dekat tangki",
      "tercium bau gosong dari area kabel",
      "ada bunyi logam bergesek saat mengerem",
    ];

    for (const story of stories) {
      const fetchMock = vi.fn();
      vi.stubGlobal("fetch", fetchMock);

      const result = await requestStoryAnalysis({ text: story });

      expect(result.status).toBe("ok");
      if (result.status === "ok") {
        expect(result.result.safetyWarnings.length).toBeGreaterThan(0);
      }
      expect(fetchMock).not.toHaveBeenCalled();
    }
  });

  it("menerapkan safety dari jawaban pendamping tanpa memanggil fetch", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const story = "motor susah hidup pagi";
    const result = await requestStoryAnalysis({
      text: story,
      safetyText: `${story}. rem blong dan tuas rem empuk`,
    });

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.result.inputText).toBe(story);
      expect(result.result.safetyWarnings.length).toBeGreaterThan(0);
      expect(result.result.guesses.every((guess) => guess.diy === "bengkel")).toBe(
        true,
      );
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("mengembalikan terlalu_panjang tanpa memanggil fetch", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestStoryAnalysis({
      text: "a".repeat(STORY_INPUT_MAX + 1),
    });

    expect(result.status).toBe("terlalu_panjang");
    if (result.status === "terlalu_panjang") {
      expect(result.maxLength).toBe(STORY_INPUT_MAX);
      expect(result.message).toContain("Maksimal");
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("menolak teks gabungan yang melebihi batas sebelum dikirim ke API", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const story = "a".repeat(STORY_INPUT_MAX - 8);
    const combined = `${story} tambahan cerita`;

    const result = await requestStoryAnalysis({ text: combined });

    expect(result.status).toBe("terlalu_panjang");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("mengembalikan pesan error dari respons 400", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(jsonResponse({ error: "Format permintaan tidak valid." }, 400));
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestStoryAnalysis({ text: "motor susah hidup pagi" });

    expect(result).toEqual({
      status: "error",
      message: "Format permintaan tidak valid.",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("menolak cerita yang terlalu pendek tanpa memanggil fetch", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestStoryAnalysis({ text: "pendek" });

    expect(result.status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("isStoryAnalysisResult", () => {
  it("menerima bentuk hasil story-engine", () => {
    expect(isStoryAnalysisResult(analyzeStory({ text: "motor brebet" }))).toBe(true);
  });

  it("menolak bentuk yang tidak lengkap", () => {
    expect(isStoryAnalysisResult({ source: "rule" })).toBe(false);
    expect(isStoryAnalysisResult(null)).toBe(false);
  });
});
