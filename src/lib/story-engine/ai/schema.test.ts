import { describe, expect, it } from "vitest";

import { parseAiStoryResponse, parseAiStoryResponseText } from "./schema";

const VALID_IDS = new Set(["busi", "aki"]);

describe("parseAiStoryResponseText", () => {
  it("menerima JSON valid dan memetakan confidence", () => {
    const parsed = parseAiStoryResponseText(
      JSON.stringify({
        guesses: [{ id: "busi", reason: "Mirip gejala busi.", confidence: "tinggi" }],
        followUpQuestions: ["Apakah muncul saat dingin?"],
      }),
      VALID_IDS,
    );
    expect(parsed?.guesses).toEqual([{ id: "busi", reason: "Mirip gejala busi.", confidence: "tinggi" }]);
    expect(parsed?.followUpQuestions).toEqual(["Apakah muncul saat dingin?"]);
  });

  it("membuang id palsu dan dedupe id", () => {
    const parsed = parseAiStoryResponseText(
      JSON.stringify({
        guesses: [
          { id: "palsu", reason: "x", confidence: "tinggi" },
          { id: "aki", reason: "aki", confidence: "sedang" },
          { id: "aki", reason: "aki lagi", confidence: "rendah" },
        ],
        followUpQuestions: [],
      }),
      VALID_IDS,
    );
    expect(parsed?.guesses.map((g) => g.id)).toEqual(["aki"]);
  });

  it("mengembalikan null untuk JSON rusak", () => {
    expect(parseAiStoryResponseText("{ bukan json", VALID_IDS)).toBeNull();
  });

  it("strip fence markdown sebagai cadangan", () => {
    const parsed = parseAiStoryResponseText(
      "```json\n" +
        JSON.stringify({
          guesses: [{ id: "busi", reason: "ok", confidence: "sedang" }],
          followUpQuestions: [],
        }) +
        "\n```",
      VALID_IDS,
    );
    expect(parsed?.guesses[0]?.id).toBe("busi");
  });

  it("menolak/mengganti reason yang berisi harga, url, atau angka teknis", () => {
    const parsed = parseAiStoryResponseText(
      JSON.stringify({
        guesses: [
          { id: "busi", reason: "Biaya Rp 100 ribu.", confidence: "tinggi" },
          { id: "aki", reason: "Cek di https://contoh.test", confidence: "sedang" },
        ],
        followUpQuestions: [],
      }),
      VALID_IDS,
    );
    expect(parsed?.guesses).toHaveLength(2);
    for (const guess of parsed?.guesses ?? []) {
      expect(guess.reason).not.toMatch(/Rp|ribu|https?:\/\//i);
      expect(guess.reason).toBe("Kemungkinan ini mirip dengan cerita kamu.");
    }
  });

  it("menolak reason dengan angka dan satuan teknis, termasuk persen", () => {
    const parsed = parseAiStoryResponse(
      {
        guesses: [
          { id: "busi", reason: "Tekanan 32 psi.", confidence: "tinggi" },
          { id: "aki", reason: "Suhu naik 10%.", confidence: "sedang" },
        ],
        followUpQuestions: [],
      },
      VALID_IDS,
    );
    expect(parsed?.guesses.every((g) => g.reason === "Kemungkinan ini mirip dengan cerita kamu.")).toBe(true);
  });

  it("mengembalikan klarifikasi bila guesses kosong tapi followUpQuestions valid", () => {
    const parsed = parseAiStoryResponseText(
      JSON.stringify({ guesses: [], followUpQuestions: ["Kapan muncul?", "Ada bunyi apa?"] }),
      VALID_IDS,
    );
    expect(parsed).not.toBeNull();
    expect(parsed?.guesses).toEqual([]);
    expect(parsed?.followUpQuestions).toHaveLength(2);
  });

  it("mengembalikan null bila guesses dan followUpQuestions kosong", () => {
    const parsed = parseAiStoryResponseText(
      JSON.stringify({ guesses: [], followUpQuestions: [] }),
      VALID_IDS,
    );
    expect(parsed).toBeNull();
  });

  it("membatasi panjang reason dan jumlah pertanyaan", () => {
    const longReason = "a".repeat(300);
    const parsed = parseAiStoryResponseText(
      JSON.stringify({
        guesses: [{ id: "busi", reason: longReason, confidence: "sedang" }],
        followUpQuestions: ["q1", "q2", "q3"],
      }),
      VALID_IDS,
    );
    expect(parsed?.guesses[0]?.reason).toHaveLength(160);
    expect(parsed?.followUpQuestions).toHaveLength(2);
  });
});
