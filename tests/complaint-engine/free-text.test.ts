import { describe, expect, it } from "vitest";

import { complaintRules } from "@/data/complaint-rules";
import {
  MAX_FREE_TEXT_LENGTH,
  SAFETY_PATTERNS,
  SYNONYM_MAPPINGS,
  detectSafetyFromFreeText,
  normalizeFreeTextForMatching,
  sanitizeFreeText,
  splitFreeTextClauses,
} from "@/lib/complaint-engine";
import { analyze, type AnalysisInput } from "@/lib/complaint-engine";

function baseInput(overrides: Partial<AnalysisInput> = {}): AnalysisInput {
  return {
    complaint: "",
    motorcycleType: "matik",
    answers: {},
    freeText: "",
    ...overrides,
  };
}

function analyzeFreeText(freeText: string, answers: AnalysisInput["answers"] = {}) {
  return analyze(baseInput({ freeText, answers }));
}

describe("free-text", () => {
  it("mensanitasi teks bebas dan memotong 300 karakter tanpa memecah karakter Unicode", () => {
    expect(sanitizeFreeText("  Motor   brebet!!! ")).toBe("Motor brebet!!!");
    expect(sanitizeFreeText("a".repeat(400))).toBe("a".repeat(300));

    const emoji = "😀".repeat(301);
    const cleanedEmoji = sanitizeFreeText(emoji);
    expect(Array.from(cleanedEmoji)).toHaveLength(300);
    expect(cleanedEmoji).toBe("😀".repeat(300));
    expect(Array.from(cleanedEmoji).every((char) => char === "😀")).toBe(true);
  });

  it("memisahkan teks bebas menjadi klausa", () => {
    expect(splitFreeTextClauses("bensin boros, ban belakang bocor")).toEqual([
      "bensin boros",
      "ban belakang bocor",
    ]);
    expect(splitFreeTextClauses("rem blong\nbensin bocor")).toEqual([
      "rem blong",
      "bensin bocor",
    ]);
  });

  it("membangun normalisasi teks bebas dari klausa dan sinonim", () => {
    expect(normalizeFreeTextForMatching("Motor   brebet!!!")).toContain("brebet");
    expect(normalizeFreeTextForMatching("motor ngerok")).not.toContain("brebet");
  });

  it("memastikan setiap pasangan sinonim menunjuk ke keywords yang benar di aturan tujuan", () => {
    for (const mapping of SYNONYM_MAPPINGS) {
      const rule = complaintRules.find((item) => item.id === mapping.targetRuleId);
      expect(rule, `Aturan ${mapping.targetRuleId} harus ada`).toBeDefined();
      expect(rule?.keywords).toContain(mapping.targetKeyword);
    }

    expect(SYNONYM_MAPPINGS.some((mapping) => mapping.phrase === "motor terasa berat")).toBe(false);
    const knalpotMappings = SYNONYM_MAPPINGS.filter(
      (mapping) => mapping.targetRuleId === "knalpot-asap-putih-tebal",
    );
    expect(knalpotMappings).toHaveLength(1);
    expect(knalpotMappings[0]?.phrase).toBe("knalpot ngebul");
  });

  it("membaca variasi sehari-hari dari teks bebas", () => {
    expect(analyzeFreeText("motor mbrebet").matchedRuleIds).toContain(
      "mesin-brebet-tarikan-tidak-stabil",
    );

    const nglitik = analyzeFreeText("motor nglitik");
    const ngetrik = analyzeFreeText("motor ngetrik");
    const ngelitik = analyzeFreeText("motor ngelitik");

    expect(nglitik.matchedRuleIds).toEqual(ngelitik.matchedRuleIds);
    expect(ngetrik.matchedRuleIds).toEqual(ngelitik.matchedRuleIds);
    expect(ngelitik.safetyLocked).toBe(false);

    expect(analyzeFreeText("motor ngorok").matchedRuleIds).toEqual([]);
  });

  it("memakai pola keselamatan freteks dan menegakkan lock akut", () => {
    const rem = analyzeFreeText("rem blong");
    expect(rem.safetyLocked).toBe(true);
    expect(rem.safetyCategories).toContain("rem");
    expect(rem.urgency).toBe("jangan_dikendarai");
    expect(rem.recommendedTutorials).toEqual([]);

    for (const text of [
      "bensin bocor",
      "bensin netes",
      "bensin rembes",
      "bensin tumpah",
      "bau bensin",
    ]) {
      const result = analyzeFreeText(text);
      expect(result.safetyLocked).toBe(true);
      expect(result.safetyCategories).toContain("kebocoran_bahan_bakar");
      expect(result.urgency).toBe("jangan_dikendarai");
    }

    for (const text of [
      "kabel gosong",
      "kabel kebakar",
      "korslet",
      "konslet",
      "kabel ngebul",
    ]) {
      const result = analyzeFreeText(text);
      expect(result.safetyLocked).toBe(true);
      expect(result.safetyCategories).toContain("kelistrikan_utama");
      expect(result.urgency).toBe("jangan_dikendarai");
    }

    for (const text of [
      "aki panas",
      "aki kembung",
      "aki bengkak",
      "aki meleleh",
      "aki berasap",
    ]) {
      const result = analyzeFreeText(text);
      expect(result.safetyLocked).toBe(true);
      expect(result.safetyCategories).toContain("kelistrikan_utama");
      expect(result.urgency).toBe("jangan_dikendarai");
    }

    for (const text of ["asap tebal", "overheat"]) {
      const result = analyzeFreeText(text);
      expect(result.safetyLocked).toBe(true);
      expect(result.safetyCategories).toContain("mesin");
      expect(result.urgency).toBe("jangan_dikendarai");
    }
  });

  it("menggunakan hasil keselamatan untuk teks bebas tanpa aturan yang cocok", () => {
    const kabel = analyzeFreeText("kabel gosong");
    expect(kabel.matchedRuleIds).toEqual([]);
    expect(kabel.safetyLocked).toBe(true);
    expect(kabel.safetyCategories).toContain("kelistrikan_utama");
    expect(kabel.urgency).toBe("jangan_dikendarai");
    expect(kabel.possibleCauses).toEqual([]);
    expect(kabel.recommendedTutorials).toEqual([]);
    expect(kabel.mechanicQuestions.join(" ").toLowerCase()).toContain("bengkel");
    expect(kabel.mechanicQuestions.join(" ").toLowerCase()).toContain("jangan bongkar");

    const rem = analyze(baseInput({
      freeText: "rem blong",
      answers: { unusualSound: false },
    }));
    expect(rem.matchedRuleIds).toEqual([]);
    expect(rem.safetyLocked).toBe(true);
    expect(rem.safetyCategories).toContain("rem");
    expect(rem.urgency).toBe("jangan_dikendarai");
    expect(rem.possibleCauses).toEqual([]);
  });

  it("menjadikan oli terbakar sebagai kunci saja, bukan akut", () => {
    const result = analyzeFreeText("oli terbakar");
    expect(result.safetyLocked).toBe(true);
    expect(result.safetyCategories).toContain("mesin");
    expect(result.urgency).toBe("perlu_segera_diperiksa");
    expect(result.recommendedTutorials).toEqual([]);
  });

  it("tidak mengunci false positive yang diusulkan", () => {
    const bensin = analyzeFreeText("bensin boros ban belakang bocor");
    expect(bensin.safetyLocked).toBe(false);
    expect(bensin.safetyCategories).not.toContain("kebocoran_bahan_bakar");

    const aki = analyzeFreeText("aki lemah mesin panas");
    expect(aki.safetyLocked).toBe(false);
    expect(aki.safetyCategories).not.toContain("kelistrikan_utama");

    const asapRokok = analyzeFreeText("asap rokok");
    expect(asapRokok.safetyLocked).toBe(false);
    expect(asapRokok.safetyCategories).not.toContain("mesin");

    const asapTipis = analyzeFreeText("asap tipis");
    expect(asapTipis.safetyLocked).toBe(false);
    expect(asapTipis.safetyCategories).not.toContain("mesin");

    const asapRokokTebal = analyzeFreeText("asap rokok tebal");
    expect(asapRokokTebal.safetyLocked).toBe(false);
    expect(asapRokokTebal.safetyCategories).not.toContain("mesin");
  });

  it("menjalankan deteksi keselamatan per klausa", () => {
    const combined = detectSafetyFromFreeText("rem blong, bensin bocor");
    expect(combined.categories).toContain("rem");
    expect(combined.categories).toContain("kebocoran_bahan_bakar");
    expect(combined.acute).toBe(true);

    const split = detectSafetyFromFreeText("bensin boros. ban belakang bocor");
    expect(split.categories).toEqual([]);
    expect(split.acute).toBe(false);
  });

  it("memastikan teks bebas tidak menurunkan urgensi hasil", () => {
    const normal = analyze({
      complaint: "rem berbunyi",
      motorcycleType: "matik",
      answers: { unusualSound: true },
    });
    const withFreeText = analyze({
      complaint: "rem berbunyi",
      motorcycleType: "matik",
      answers: { unusualSound: true },
      freeText: "motor brebet",
    });

    expect(normal.urgency).toBe("jangan_dikendarai");
    expect(withFreeText.urgency).toBe("jangan_dikendarai");
  });

  it("memuat pola keselamatan yang direncanakan", () => {
    expect(SAFETY_PATTERNS.length).toBeGreaterThan(0);
    expect(SAFETY_PATTERNS.some((item) => item.id === "rem-kata-kerja")).toBe(true);
    expect(SAFETY_PATTERNS.some((item) => item.id === "rem-blob-habis-kosong-ngunci")).toBe(true);
    expect(SAFETY_PATTERNS.some((item) => item.id === "rem-bocor")).toBe(true);
    expect(SAFETY_PATTERNS.some((item) => item.id === "oli-terbakar")).toBe(true);
  });

  it("menggunakan batas panjang konstanta", () => {
    expect(MAX_FREE_TEXT_LENGTH).toBe(300);
  });
});
