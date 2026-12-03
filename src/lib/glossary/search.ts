import type { GlossaryCategory, GlossaryTerm } from "@/types/glossary";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface GlossaryFilter {
  query?: string;
  category?: GlossaryCategory | "semua";
}

/** Skor kecocokan tertinggi menang. Makin besar, makin atas di daftar. */
const SCORE = {
  exactTerm: 100,
  termStarts: 90,
  termWord: 80,
  component: 60,
  mainText: 40,
  categoryLabel: 30,
  detailText: 10,
} as const;

/** Kata di teks diawali kueri ("aki" cocok dengan "aki dan sistem", bukan "kaki"). */
function hasWordStartingWith(text: string, query: string): boolean {
  return text === query || text.startsWith(`${query} `) || text.includes(` ${query}`);
}

/** Kata atau frasa utuh ("aki" cocok dengan "terminal aki", bukan "akibat"). */
function hasWholePhrase(text: string, query: string): boolean {
  return ` ${text} `.includes(` ${query} `);
}

function scoreTerm(term: GlossaryTerm, query: string): number {
  const name = normalize(term.term);
  if (name === query) return SCORE.exactTerm;
  if (name.startsWith(query)) return SCORE.termStarts;
  if (hasWordStartingWith(name, query)) return SCORE.termWord;

  if (hasWordStartingWith(normalize(term.related_components.join(" ")), query)) {
    return SCORE.component;
  }
  const mainText = normalize([term.definition, term.short ?? ""].join(" "));
  if (hasWordStartingWith(mainText, query)) return SCORE.mainText;
  if (hasWordStartingWith(normalize(term.categoryLabel ?? ""), query)) {
    return SCORE.categoryLabel;
  }

  // Teks panjang: hanya kata utuh, supaya "aki" tidak menarik "akibat" atau "makin".
  const detailText = normalize(
    [
      term.analogy ?? "",
      term.how ?? "",
      (term.signs ?? []).join(" "),
      term.ignored ?? "",
      term.diyWhy ?? "",
      (term.ask ?? []).join(" "),
    ].join(" "),
  );
  if (hasWholePhrase(detailText, query)) return SCORE.detailText;

  return 0;
}

export function filterGlossaryTerms(
  terms: GlossaryTerm[],
  filter: GlossaryFilter = {},
): GlossaryTerm[] {
  const query = normalize(filter.query ?? "");
  const category = filter.category ?? "semua";

  const inCategory = terms.filter(
    (term) => category === "semua" || term.category === category,
  );
  if (!query) return inCategory;

  return inCategory
    .map((term, index) => ({ term, index, score: scoreTerm(term, query) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((item) => item.term);
}
