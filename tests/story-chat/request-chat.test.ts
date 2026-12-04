import { afterEach, describe, expect, it, vi } from "vitest";

import { requestChatTurn } from "@/lib/story-chat/request-chat";
import { AI_CLIENT_TIMEOUT_MS } from "@/lib/story-engine/limits";

const INPUT = {
  turns: [{ role: "user" as const, text: "motor brebet pas digas" }],
  askedCount: 1,
};

const TURN = { done: false, reply: "Oke, aku catat ya.", question: "Brebetnya terasa kapan?", dangerCodes: [] };

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function stubFetch() {
  const fetchMock = vi.fn<typeof fetch>();
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("requestChatTurn", () => {
  it("mengirim riwayat dan jumlah pertanyaan ke endpoint chat", async () => {
    const fetchMock = stubFetch();
    fetchMock.mockResolvedValue(json({ ok: true, safetyStop: false, turn: TURN }));

    await requestChatTurn(INPUT);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/keluhan/chat");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual(INPUT);
  });

  it("mengembalikan giliran AI yang berhasil", async () => {
    stubFetch().mockResolvedValue(json({ ok: true, safetyStop: false, turn: TURN }));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "ok", turn: TURN, safetyStop: false });
  });

  it("meneruskan safetyStop dan dangerCodes", async () => {
    const turn = { done: true, reply: "", question: "", dangerCodes: ["rem_tidak_pakem"] };
    stubFetch().mockResolvedValue(json({ ok: true, safetyStop: true, turn }));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "ok", turn, safetyStop: true });
  });

  it("fallback bila server membalas ok:false", async () => {
    stubFetch().mockResolvedValue(json({ ok: false, reason: "rate_limited" }));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "fallback", reason: "rate_limited" });
  });

  it("fallback bila status HTTP bukan 2xx", async () => {
    stubFetch().mockResolvedValue(json({ error: "Riwayat obrolan tidak valid." }, 400));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "fallback", reason: "http_400" });
  });

  it("fallback bila isi balasan bukan JSON", async () => {
    stubFetch().mockResolvedValue(new Response("oops", { status: 200 }));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "fallback", reason: "bad_response" });
  });

  it("fallback bila bentuk giliran tidak sesuai", async () => {
    stubFetch().mockResolvedValue(json({ ok: true, turn: { done: "ya", reply: 1 } }));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "fallback", reason: "bad_response" });
  });

  it("fallback bila jaringan gagal", async () => {
    stubFetch().mockRejectedValue(new TypeError("Failed to fetch"));
    expect(await requestChatTurn(INPUT)).toEqual({ status: "fallback", reason: "network_error" });
  });

  it("fallback dengan alasan timeout bila server terlalu lama", async () => {
    vi.useFakeTimers();
    stubFetch().mockImplementation(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(new Error("aborted")));
        }),
    );

    const pending = requestChatTurn(INPUT);
    await vi.advanceTimersByTimeAsync(AI_CLIENT_TIMEOUT_MS);
    expect(await pending).toEqual({ status: "fallback", reason: "timeout" });
  });
});
