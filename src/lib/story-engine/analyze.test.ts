import { describe, expect, it } from "vitest";

import { analyzeStory } from "./analyze";

describe("analyzeStory", () => {
  it("mencocokkan keluhan brebet ke dugaan yang relevan", () => {
    const result = analyzeStory({ text: "Motor saya brebet pas digas, tenaganya kaya ilang-ilangan" });
    expect(result.hasConfidentMatch).toBe(true);
    expect(result.guesses.length).toBeGreaterThan(0);
    expect(result.guesses.some((g) => g.glossaryId === "busi")).toBe(true);
    expect(result.disclaimer).toMatch(/dugaan dari cerita, bukan diagnosis/i);
  });

  it("mengenali sinonim bahasa sehari-hari untuk aki/starter", () => {
    const result = analyzeStory({ text: "Pagi susah nyala, starter cuma ngelitik tok tok" });
    expect(result.hasConfidentMatch).toBe(true);
    expect(result.guesses[0]?.glossaryId === "aki" || result.guesses.some((g) => g.glossaryId === "aki")).toBe(true);
  });

  it("tidak menebak saat cerita tidak jelas", () => {
    const result = analyzeStory({ text: "Motorku kayaknya aneh deh" });
    expect(result.hasConfidentMatch).toBe(false);
    expect(result.guesses).toHaveLength(0);
    expect(result.clarifyingQuestions.length).toBeGreaterThanOrEqual(3);
    expect(result.disclaimer).toMatch(/dugaan dari cerita, bukan diagnosis/i);
  });

  it("memicu peringatan keselamatan rem blong dan tetap menampilkan dugaan setelah peringatan", () => {
    const result = analyzeStory({ text: "Rem depan bunyi gesek logam keras dan tuasnya empuk, rem blong" });
    expect(result.safetyWarnings.some((w) => w.code === "bunyi_logam_bergesek")).toBe(true);
    expect(result.safetyWarnings.some((w) => w.code === "rem_tidak_pakem")).toBe(true);
    // dugaan boleh tampil setelah warning
    expect(result.guesses.length).toBeGreaterThan(0);
    // rem/bensin: hanya arahkan ke bengkel, tanpa saran DIY
    expect(result.guesses.every((g) => g.diy === "bengkel")).toBe(true);
  });

  it("memicu peringatan untuk variasi/salah ketik keselamatan", () => {
    const cases = [
      { text: "rem nggak ngegigit pas turun", code: "rem_tidak_pakem" },
      { text: "bau bensin banget dari motor", code: "bensin_merembes" },
      { text: "tiba tiba bau gosong dari bodi", code: "bau_gosong_listrik" },
    ] as const;

    for (const c of cases) {
      const result = analyzeStory({ text: c.text });
      expect(result.safetyWarnings.some((w) => w.code === c.code), c.text).toBe(true);
    }
  });

  it("negasi tidak membatalkan peringatan keselamatan", () => {
    const result = analyzeStory({ text: "katanya tidak ada bau gosong, tapi tadi sempat tercium" });
    expect(result.safetyWarnings.some((w) => w.code === "bau_gosong_listrik")).toBe(true);
  });

  it("bensin merembes sinyal lemah menampilkan peringatan saja", () => {
    const result = analyzeStory({ text: "bau bensin banget" });
    expect(result.safetyWarnings.some((w) => w.code === "bensin_merembes")).toBe(true);
    expect(result.guesses).toHaveLength(0);
    expect(result.hasConfidentMatch).toBe(false);
  });

  it("bensin merembes sinyal kuat menampilkan peringatan dan dugaan bengkel", () => {
    const result = analyzeStory({ text: "bensin merembes netes dari selang dekat karburator" });
    expect(result.safetyWarnings.some((w) => w.code === "bensin_merembes")).toBe(true);
    // boleh ada dugaan, tapi harus bengkel
    if (result.guesses.length > 0) {
      expect(result.guesses.every((g) => g.diy === "bengkel")).toBe(true);
    }
  });

  it("kelompok CVT tidak menghasilkan banyak dugaan setara", () => {
    const result = analyzeStory({ text: "motor matic gredek dan bunyi mber dari cvt saat jalan" });
    const cvtGuesses = result.guesses.filter((g) =>
      ["cvt", "v-belt", "roller", "rumah-roller", "puli-primer", "puli-sekunder", "kampas-ganda", "mangkok-kopling", "pegas-cvt"].includes(g.glossaryId),
    );
    expect(cvtGuesses.length).toBeGreaterThan(0);
    expect(cvtGuesses.length).toBeLessThanOrEqual(5);
    // primaries should be present/preferred
    expect(cvtGuesses.some((g) => ["v-belt", "roller", "kampas-ganda"].includes(g.glossaryId))).toBe(true);
  });

  it("membatasi hasil ke top 3 kecuali skor dekat", () => {
    const result = analyzeStory({ text: "motor brebet susah nyala pagi starter lemah aki soak" });
    expect(result.guesses.length).toBeLessThanOrEqual(5);
    expect(result.guesses.length).toBeGreaterThan(0);
  });
});
