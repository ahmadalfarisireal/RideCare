import { describe, expect, it } from "vitest";
import { parseAiStoryResponse } from "./schema";

const base = {
  name: "Setelan klep berubah",
  reason: "Suara kasar muncul saat mesin hidup.",
  howToTell: "Bunyi ketukan terdengar dari area mesin.",
  category: "mesin",
  confidence: "sedang",
};

function parseExtra(extraCauses: unknown[]) {
  const result = parseAiStoryResponse(
    { guesses: [], followUpQuestions: ["Kapan mulai terasa?"], extraCauses },
    new Set<string>(),
  );
  return result?.extraCauses ?? [];
}

describe("extraCauses", () => {
  it("menerima item yang valid", () => {
    expect(parseExtra([base])).toHaveLength(1);
  });

  it("membuang kategori yang tidak dikenal", () => {
    expect(parseExtra([{ ...base, category: "listrik-motor" }])).toHaveLength(0);
  });

  it("menurunkan confidence di luar daftar menjadi rendah", () => {
    expect(parseExtra([{ ...base, confidence: "tinggi" }])[0]?.confidence).toBe("rendah");
  });

  it.each([
    "Coba lepas busi lalu lihat ujungnya.",
    "Coba setel klepnya.",
    "Silakan bongkar tutup mesin.",
    "Dengarkan bunyinya, lalu buka tutup mesin.",
    "Dengarkan bunyinya. Periksa bagian dalam mesin.",
  ])("membuang ajakan tindakan mandiri: %s", (howToTell) => {
    expect(parseExtra([{ ...base, howToTell }])).toHaveLength(0);
  });

  it("membuang nama ganda dan membatasi tiga item", () => {
    const items = ["A", "A", "B", "C", "D"].map((suffix) => ({
      ...base,
      name: `Dugaan ${suffix}`,
    }));
    expect(parseExtra(items).map((item) => item.name)).toEqual([
      "Dugaan A",
      "Dugaan B",
      "Dugaan C",
    ]);
  });

  it("tetap null bila hanya ada extraCauses", () => {
    expect(parseAiStoryResponse({ extraCauses: [base] }, new Set<string>())).toBeNull();
  });
});
