import { describe, expect, it } from "vitest";
import { filterGlossaryTerms } from "@/lib/glossary/search";
import type { GlossaryTerm } from "@/types/glossary";

const sample: GlossaryTerm[] = [
  {
    id: "busi",
    term: "Busi",
    definition: "Komponen pemantik api di ruang bakar.",
    category: "mesin",
    related_components: ["Koil pengapian"],
  },
  {
    id: "aki",
    term: "Aki",
    definition: "Penyimpan daya listrik motor.",
    category: "kelistrikan",
    related_components: ["Terminal aki"],
  },
  {
    id: "kampas-rem",
    term: "Kampas rem",
    definition: "Bagian yang membantu menghentikan motor.",
    category: "pengereman",
    related_components: ["Cakram"],
  },
];

describe("filterGlossaryTerms", () => {
  it("mengembalikan semua istilah saat kueri kosong dan kategori semua", () => {
    expect(filterGlossaryTerms(sample)).toHaveLength(3);
    expect(filterGlossaryTerms(sample, { query: "  ", category: "semua" })).toHaveLength(3);
  });

  it("memfilter berdasarkan kategori", () => {
    const result = filterGlossaryTerms(sample, { category: "kelistrikan" });
    expect(result.map((t) => t.id)).toEqual(["aki"]);
  });

  it("mencari berdasarkan istilah, definisi, atau komponen terkait", () => {
    expect(filterGlossaryTerms(sample, { query: "busi" }).map((t) => t.id)).toEqual(["busi"]);
    expect(filterGlossaryTerms(sample, { query: "LISTRIK" }).map((t) => t.id)).toEqual(["aki"]);
    expect(filterGlossaryTerms(sample, { query: "cakram" }).map((t) => t.id)).toEqual(["kampas-rem"]);
  });

  it("menggabungkan pencarian dan kategori", () => {
    expect(
      filterGlossaryTerms(sample, { query: "aki", category: "kelistrikan" }).map((t) => t.id),
    ).toEqual(["aki"]);
    expect(filterGlossaryTerms(sample, { query: "aki", category: "mesin" })).toEqual([]);
  });

  it("mengembalikan kosong jika tidak ada yang cocok", () => {
    expect(filterGlossaryTerms(sample, { query: "karburator" })).toEqual([]);
  });

  describe("urutan hasil pencarian", () => {
    const terms: GlossaryTerm[] = [
      {
        id: "busi",
        term: "Busi",
        definition: "Pemantik api. Makin lama makin aus.",
        category: "mesin",
        related_components: ["Koil pengapian"],
        ignored: "Akibatnya mesin brebet.",
      },
      {
        id: "kaki-kaki",
        term: "Kaki-kaki",
        definition: "Rangka penopang roda.",
        category: "mesin",
        related_components: ["Shock"],
      },
      {
        id: "charging",
        term: "Sistem charging",
        definition: "Mengisi ulang listrik.",
        category: "kelistrikan",
        related_components: ["Aki", "Spul"],
      },
      {
        id: "aki",
        term: "Aki dan sistem pengisian",
        definition: "Penyimpan daya listrik motor.",
        category: "kelistrikan",
        related_components: ["Terminal aki"],
      },
    ];
    const ids = (query: string) => filterGlossaryTerms(terms, { query }).map((t) => t.id);

    it("menaruh istilah yang namanya paling cocok di urutan pertama", () => {
      expect(ids("aki")).toEqual(["aki", "charging"]);
    });

    it("tidak mencocokkan potongan di tengah kata lain", () => {
      expect(ids("aki")).not.toContain("busi");
      expect(ids("aki")).not.toContain("kaki-kaki");
    });

    it("tetap menemukan istilah saat kata baru separuh diketik", () => {
      expect(ids("bus")).toEqual(["busi"]);
      expect(ids("sis")).toEqual(["charging", "aki"]);
    });

    it("mengurutkan nama persis, awalan nama, lalu kata di nama", () => {
      const list: GlossaryTerm[] = [
        { id: "c", term: "Kampas rem", definition: "x", category: "mesin", related_components: ["y"] },
        { id: "b", term: "Rem cakram", definition: "x", category: "mesin", related_components: ["y"] },
        { id: "a", term: "Rem", definition: "x", category: "mesin", related_components: ["y"] },
      ];
      expect(filterGlossaryTerms(list, { query: "rem" }).map((t) => t.id)).toEqual(["a", "b", "c"]);
    });

    it("mempertahankan urutan asli saat kueri kosong", () => {
      expect(filterGlossaryTerms(terms).map((t) => t.id)).toEqual([
        "busi",
        "kaki-kaki",
        "charging",
        "aki",
      ]);
    });
  });
});
