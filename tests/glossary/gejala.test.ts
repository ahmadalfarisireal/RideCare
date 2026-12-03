import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GlossaryView } from "@/components/glossary/glossary-view";
import { componentTerms, getGlossaryCategories, glossaryTerms } from "@/data/glossary";
import { glossarySymptomTerms } from "@/data/glossary-gejala";
import { filterGlossaryTerms } from "@/lib/glossary/search";
import { scoreGlossaryTerms } from "@/lib/story-engine/matcher";
import { GLOSSARY_CATEGORY_LABELS } from "@/types/glossary";

const SYMPTOM_COUNT = 35;

const ALWAYS_WORKSHOP = [
  "blong",
  "rem-seret",
  "bau-gosong",
  "mati-mendadak",
  "overheat",
  "ngebul-putih",
  "ngebul-biru",
  "medok",
  "selip",
];

describe("kamus gejala dan istilah bengkel", () => {
  it("memuat istilah gejala dengan id unik", () => {
    const ids = glossarySymptomTerms.map((term) => term.id);

    expect(ids).toHaveLength(SYMPTOM_COUNT);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("setiap istilah lengkap dan konsisten dengan format kamus", () => {
    const allIds = new Set(glossaryTerms.map((term) => term.id));

    for (const term of glossarySymptomTerms) {
      expect(term.category, `category: ${term.id}`).toBe("gejala_dan_istilah");
      expect(term.categoryLabel, `categoryLabel: ${term.id}`).toBeTruthy();
      expect(term.definition.length, `definition: ${term.id}`).toBeGreaterThan(0);
      expect(term.related_components.length, `related_components: ${term.id}`).toBeGreaterThan(0);
      expect(term.short, `short: ${term.id}`).toBeTruthy();
      expect(term.analogy, `analogy: ${term.id}`).toBeTruthy();
      expect(term.how, `how: ${term.id}`).toBeTruthy();
      expect(term.signs?.length ?? 0, `signs: ${term.id}`).toBeGreaterThanOrEqual(3);
      expect(term.ignored, `ignored: ${term.id}`).toBeTruthy();
      expect(["boleh", "hati", "bengkel"], `diy: ${term.id}`).toContain(term.diy);
      expect(term.diyWhy, `diyWhy: ${term.id}`).toBeTruthy();
      expect(term.ask?.length ?? 0, `ask: ${term.id}`).toBeGreaterThanOrEqual(2);
      for (const relatedId of term.related ?? []) {
        expect(allIds.has(relatedId), `${term.id} -> ${relatedId}`).toBe(true);
      }
      expect(JSON.stringify(term), `harga: ${term.id}`).not.toMatch(
        /harga|\bRp\b|\d+\s?ribu|\d+\s?juta/i,
      );
    }
  });

  it("menggabungkan komponen dan gejala untuk halaman kamus", () => {
    expect(glossaryTerms).toHaveLength(componentTerms.length + glossarySymptomTerms.length);
    expect(new Set(glossaryTerms.map((term) => term.id)).size).toBe(glossaryTerms.length);
  });

  it("tidak ikut menjadi kandidat penyebab di analisis keluhan", () => {
    const symptomIds = new Set(glossarySymptomTerms.map((term) => term.id));

    for (const term of componentTerms) {
      expect(symptomIds.has(term.id), `komponen bentrok: ${term.id}`).toBe(false);
    }

    const stories = [
      "motor saya brebet, ngelitik, dan gredek saat digas",
      "susah hidup, starter lemah, lalu mati mendadak",
      "ngebul putih dan bau gosong, rem blong dan oblak",
    ];
    for (const story of stories) {
      for (const item of scoreGlossaryTerms(story)) {
        expect(symptomIds.has(item.term.id), `${item.term.id} muncul sebagai penyebab`).toBe(false);
      }
    }
  });

  it("gejala yang menyangkut keselamatan selalu bengkel saja", () => {
    for (const id of ALWAYS_WORKSHOP) {
      const term = glossarySymptomTerms.find((item) => item.id === id);
      expect(term, `istilah tidak ditemukan: ${id}`).toBeDefined();
      expect(term?.diy, `diy: ${id}`).toBe("bengkel");
    }
  });

  it("menampilkan kategori Gejala & Istilah sebagai filter otomatis", () => {
    expect(GLOSSARY_CATEGORY_LABELS.gejala_dan_istilah).toBe("Gejala & Istilah");
    expect(getGlossaryCategories()).toContain("gejala_dan_istilah");

    const html = renderToStaticMarkup(createElement(GlossaryView));
    expect(html).toContain(">Gejala &amp; Istilah</button>");
  });

  it("bisa dicari lewat nama dan sebutan lain", () => {
    const idsFor = (query: string) =>
      filterGlossaryTerms(glossaryTerms, { query }).map((term) => term.id);

    expect(idsFor("ngelitik")).toContain("ngelitik");
    expect(idsFor("detonasi")).toContain("ngelitik");
    expect(idsFor("gredek")).toContain("gredek");
    expect(idsFor("ndut-ndutan")).toContain("nyentak");
    expect(
      filterGlossaryTerms(glossaryTerms, { category: "gejala_dan_istilah" }),
    ).toHaveLength(SYMPTOM_COUNT);
  });
});
