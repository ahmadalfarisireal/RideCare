import { describe, expect, it } from "vitest";

import { AI_DANGER_PHRASES, appendAiDangerPhrases } from "@/lib/story-chat/danger-phrases";
import { detectSafetyWarnings } from "@/lib/story-engine";

describe("AI_DANGER_PHRASES", () => {
  // Jika tes ini gagal, frasa untuk kode tersebut tidak memicu peringatan mesin aturan
  // dan perlu disesuaikan dengan pola di mesin aturan.
  for (const [code, phrase] of Object.entries(AI_DANGER_PHRASES)) {
    it(`frasa untuk ${code} memicu peringatan dengan kode yang sama`, () => {
      const { warnings } = detectSafetyWarnings(phrase);
      expect(warnings.map((warning) => warning.code)).toContain(code);
    });
  }
});

describe("appendAiDangerPhrases", () => {
  it("tidak mengubah teks bila tidak ada kode bahaya", () => {
    expect(appendAiDangerPhrases("motor brebet", [])).toBe("motor brebet");
  });

  it("menambahkan frasa untuk tiap kode, tanpa duplikat", () => {
    const text = appendAiDangerPhrases("motor aneh", ["rem_tidak_pakem", "rem_tidak_pakem", "bensin_merembes"]);
    expect(text).toBe(`motor aneh. ${AI_DANGER_PHRASES.rem_tidak_pakem}. ${AI_DANGER_PHRASES.bensin_merembes}`);
  });

  it("mengabaikan kode yang tidak dikenal", () => {
    const unknown = "kode_tidak_ada" as never;
    expect(appendAiDangerPhrases("motor aneh", [unknown])).toBe("motor aneh");
  });

  it("tetap bekerja bila teks dasar kosong", () => {
    expect(appendAiDangerPhrases("", ["bunyi_logam_bergesek"])).toBe(AI_DANGER_PHRASES.bunyi_logam_bergesek);
  });
});
