import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/keluhan/chat/route";
import { askGeminiChat } from "@/lib/story-engine/ai/chat";
import { __resetChatRateLimitForTest, CHAT_MAX_REQUESTS_PER_MINUTE } from "@/lib/story-engine/ai/chat-rate-limit";
import { CHAT_MAX_MESSAGES, CHAT_MAX_QUESTIONS, STORY_INPUT_MAX } from "@/lib/story-engine/limits";

vi.mock("@/lib/story-engine/ai/chat", () => ({ askGeminiChat: vi.fn() }));

const mockedAsk = vi.mocked(askGeminiChat);

const OK_TURN = {
  done: false,
  reply: "Oke, aku catat ya.",
  question: "Brebetnya terasa saat gas baru dibuka?",
  dangerCodes: [],
};

function makeRequest(body: unknown, ip = "1.2.3.4") {
  return new Request("http://localhost/api/keluhan/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const STORY = [{ role: "user", text: "motor brebet pas digas" }];

beforeEach(() => {
  __resetChatRateLimitForTest();
  mockedAsk.mockReset();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POST /api/keluhan/chat: validasi permintaan", () => {
  it("menolak body yang bukan JSON", async () => {
    const response = await POST(makeRequest("bukan json"));
    expect(response.status).toBe(400);
    expect(mockedAsk).not.toHaveBeenCalled();
  });

  it("menolak riwayat kosong atau bukan array", async () => {
    expect((await POST(makeRequest({ turns: [], askedCount: 0 }))).status).toBe(400);
    expect((await POST(makeRequest({ turns: "halo", askedCount: 0 }))).status).toBe(400);
  });

  it("menolak peran atau teks yang tidak valid", async () => {
    expect((await POST(makeRequest({ turns: [{ role: "admin", text: "halo" }], askedCount: 0 }))).status).toBe(400);
    expect((await POST(makeRequest({ turns: [{ role: "user", text: 123 }], askedCount: 0 }))).status).toBe(400);
    expect((await POST(makeRequest({ turns: [{ role: "user", text: "   " }], askedCount: 0 }))).status).toBe(400);
  });

  it("menolak pesan pengguna yang terlalu panjang", async () => {
    const turns = [{ role: "user", text: "a".repeat(STORY_INPUT_MAX + 1) }];
    expect((await POST(makeRequest({ turns, askedCount: 0 }))).status).toBe(400);
  });

  it("menolak riwayat yang terlalu panjang", async () => {
    const turns = Array.from({ length: CHAT_MAX_MESSAGES + 1 }, (_, i) => ({
      role: i % 2 === 0 ? "user" : "bot",
      text: "pesan",
    }));
    expect((await POST(makeRequest({ turns, askedCount: 0 }))).status).toBe(400);
  });

  it("menolak bila pesan terakhir bukan dari pengguna", async () => {
    const turns = [
      { role: "user", text: "motor brebet pas digas" },
      { role: "bot", text: "Brebetnya kapan?" },
    ];
    expect((await POST(makeRequest({ turns, askedCount: 1 }))).status).toBe(400);
  });

  it("menolak askedCount yang tidak valid", async () => {
    for (const askedCount of [-1, 1.5, "1", null, CHAT_MAX_QUESTIONS + 1]) {
      const response = await POST(makeRequest({ turns: STORY, askedCount }));
      expect(response.status).toBe(400);
    }
    expect(mockedAsk).not.toHaveBeenCalled();
  });
});

describe("POST /api/keluhan/chat: jalur AI", () => {
  it("meneruskan giliran AI yang berhasil", async () => {
    mockedAsk.mockResolvedValue({ ok: true, turn: OK_TURN });

    const response = await POST(makeRequest({ turns: STORY, askedCount: 1 }));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body.safetyStop).toBe(false);
    expect(body.turn).toEqual(OK_TURN);
    expect(mockedAsk).toHaveBeenCalledWith(STORY, 1);
  });

  it("memangkas spasi di tepi teks sebelum dikirim ke AI", async () => {
    mockedAsk.mockResolvedValue({ ok: true, turn: OK_TURN });
    await POST(makeRequest({ turns: [{ role: "user", text: "  motor brebet pas digas  " }], askedCount: 0 }));
    expect(mockedAsk).toHaveBeenCalledWith(STORY, 0);
  });

  it("meneruskan dangerCodes dari AI apa adanya", async () => {
    mockedAsk.mockResolvedValue({
      ok: true,
      turn: { done: true, reply: "", question: "", dangerCodes: ["rem_tidak_pakem"] },
    });
    const body = await (await POST(makeRequest({ turns: STORY, askedCount: 2 }))).json();
    expect(body.turn.done).toBe(true);
    expect(body.turn.dangerCodes).toEqual(["rem_tidak_pakem"]);
  });

  it("mengembalikan fallback bila keluaran AI ditolak validasi", async () => {
    mockedAsk.mockResolvedValue({ ok: false, reason: "rejected" });
    const response = await POST(makeRequest({ turns: STORY, askedCount: 1 }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: false, reason: "rejected" });
  });

  it("mengembalikan fallback bila AI melempar error", async () => {
    mockedAsk.mockRejectedValue(new Error("boom"));
    const response = await POST(makeRequest({ turns: STORY, askedCount: 1 }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: false, reason: "unexpected_error" });
  });
});

describe("POST /api/keluhan/chat: keselamatan dan batas", () => {
  it("berhenti bertanya dan tidak memanggil AI bila mesin aturan menemukan bahaya", async () => {
    const turns = [{ role: "user", text: "rem blong dan tuas rem empuk" }];
    const response = await POST(makeRequest({ turns, askedCount: 0 }));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body.safetyStop).toBe(true);
    expect(body.turn.done).toBe(true);
    expect(body.turn.question).toBe("");
    expect(mockedAsk).not.toHaveBeenCalled();
  });

  it("membaca bahaya dari jawaban pengguna yang muncul belakangan", async () => {
    const turns = [
      { role: "user", text: "motor saya terasa aneh" },
      { role: "bot", text: "Bagian apa yang terasa aneh?" },
      { role: "user", text: "rem blong dan tuas rem empuk" },
    ];
    const body = await (await POST(makeRequest({ turns, askedCount: 1 }))).json();
    expect(body.safetyStop).toBe(true);
    expect(mockedAsk).not.toHaveBeenCalled();
  });

  it("membatasi permintaan per IP dengan batas chat sendiri", async () => {
    mockedAsk.mockResolvedValue({ ok: true, turn: OK_TURN });

    for (let i = 0; i < CHAT_MAX_REQUESTS_PER_MINUTE; i += 1) {
      const response = await POST(makeRequest({ turns: STORY, askedCount: 1 }, "9.9.9.9"));
      expect((await response.json()).ok).toBe(true);
    }
    const blocked = await POST(makeRequest({ turns: STORY, askedCount: 1 }, "9.9.9.9"));
    expect(blocked.status).toBe(200);
    expect(await blocked.json()).toEqual({ ok: false, reason: "rate_limited" });
    expect(mockedAsk).toHaveBeenCalledTimes(CHAT_MAX_REQUESTS_PER_MINUTE);

    // IP lain tidak ikut terblokir.
    const other = await POST(makeRequest({ turns: STORY, askedCount: 1 }, "8.8.8.8"));
    expect((await other.json()).ok).toBe(true);
  });

  it("tidak mencatat isi percakapan di log", async () => {
    mockedAsk.mockResolvedValue({ ok: false, reason: "rejected" });
    await POST(makeRequest({ turns: [{ role: "user", text: "rahasia-motor-saya brebet" }], askedCount: 1 }));

    const logged = vi.mocked(console.warn).mock.calls.flat().join(" ");
    expect(logged).toContain("[chat-ai] fallback reason=rejected");
    expect(logged).not.toContain("rahasia-motor-saya");
  });
});
