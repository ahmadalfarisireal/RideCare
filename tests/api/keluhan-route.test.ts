import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/keluhan/route";
import { __resetRateLimitForTest } from "@/lib/story-engine/ai/rate-limit";
import { AI_RATE_LIMIT_NOTICE } from "@/lib/story-engine/limits";

function makeRequest(text: string, ip = "1.2.3.4") {
  return new Request("http://localhost/api/keluhan", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify({ text }),
  });
}

beforeEach(() => {
  __resetRateLimitForTest();
  vi.stubEnv("GEMINI_API_KEY", "");
  vi.stubEnv("GEMINI_MODEL", "");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/keluhan", () => {
  it("menolak input terlalu pendek", async () => {
    const response = await POST(makeRequest("aneh"));
    expect(response.status).toBe(400);
  });

  it("menolak input terlalu panjang", async () => {
    const response = await POST(makeRequest("a".repeat(501)));
    expect(response.status).toBe(400);
  });

  it("fallback ke aturan dengan notice bila tidak ada key", async () => {
    const response = await POST(makeRequest("motor brebet pas digas"));
    expect(response.status).toBe(200);
    const body = (await response.json()) as Record<string, unknown>;
    expect(body.source).toBe("rule");
    expect(typeof body.notice).toBe("string");
  });

  it("tidak memanggil AI bila safety menyala", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-test");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(makeRequest("rem blong dan tuas rem empuk"));
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();

    const body = (await response.json()) as Record<string, unknown>;
    expect(body.source).toBe("rule");
    expect(Array.isArray(body.safetyWarnings)).toBe(true);
    expect((body.safetyWarnings as unknown[]).length).toBeGreaterThan(0);
  });

  it("membatasi rate limit per IP", async () => {
    for (let i = 0; i < 6; i += 1) {
      const response = await POST(makeRequest("motor brebet pas digas", "9.9.9.9"));
      expect(response.status).toBe(200);
    }
    const blocked = await POST(makeRequest("motor brebet pas digas", "9.9.9.9"));
    expect(blocked.status).toBe(200);
    const body = await blocked.json();
    expect(body.source).toBe("rule");
    expect(body.notice).toBe(AI_RATE_LIMIT_NOTICE);
  });
});
