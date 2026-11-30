import { normalizeText } from "./normalize";
import type { SafetyCategory } from "./types";

export const MAX_FREE_TEXT_LENGTH = 300;

export interface SynonymMapping {
  phrase: string;
  targetRuleId: string;
  targetKeyword: string;
}

export type SafetyPatternEffect = "akut" | "kunci";

export interface SafetyPattern {
  id: string;
  category: SafetyCategory;
  effect: SafetyPatternEffect;
  pattern: RegExp;
}

export interface FreeTextSafety {
  categories: SafetyCategory[];
  acute: boolean;
  matchedPatternIds: string[];
}

function mappings(
  targetRuleId: string,
  targetKeyword: string,
  phrases: string[],
): SynonymMapping[] {
  return phrases.map((phrase) => ({ phrase, targetRuleId, targetKeyword }));
}

export const SYNONYM_MAPPINGS: SynonymMapping[] = [
  ...mappings("starter-susah-hidup-pagi", "susah hidup", [
    "susah nyala",
    "susah menyala",
    "susah dihidupkan",
    "sulit hidup",
    "sulit nyala",
    "gak mau nyala",
    "ga mau nyala",
    "tidak mau nyala",
    "tidak mau menyala",
    "gak bisa nyala",
    "ga bisa nyala",
    "tidak bisa nyala",
  ]),
  ...mappings("starter-susah-hidup-pagi", "susah distarter", [
    "susah start",
    "susah starter",
    "susah distart",
    "susah di starter",
  ]),
  ...mappings("starter-susah-hidup-pagi", "pagi susah hidup", [
    "pagi susah nyala",
    "pagi susah menyala",
    "pagi sulit hidup",
  ]),

  ...mappings("mesin-mati-lampu-merah", "mati di lampu merah", [
    "mati di perempatan",
    "mati di simpang",
    "mati di traffic light",
  ]),
  ...mappings("mesin-mati-lampu-merah", "mati saat berhenti", [
    "mati pas berhenti",
    "mati waktu berhenti",
    "mati ketika berhenti",
  ]),
  ...mappings("mesin-mati-lampu-merah", "mati saat idle", [
    "mati saat langsam",
    "mati saat stasioner",
    "mati saat stationer",
    "mati di idle",
  ]),
  ...mappings("mesin-mati-lampu-merah", "ngelitik lalu mati", [
    "nglitik lalu mati",
    "ngetrik lalu mati",
  ]),

  ...mappings("rem-berbunyi-tidak-pakem", "rem berdecit", [
    "rem cit",
    "rem decit",
    "rem mencicit",
    "rem menjerit",
    "rem bunyi cit",
    "rem bunyi decit",
  ]),
  ...mappings("rem-berbunyi-tidak-pakem", "rem berbunyi", [
    "rem bergesek",
    "rem menggerus",
    "rem bunyi kasar",
    "ngerem bunyi",
    "ngerem berisik",
    "direm bunyi",
  ]),
  ...mappings("rem-berbunyi-tidak-pakem", "rem tidak pakem", [
    "rem tidak mengerem",
    "rem tidak berfungsi",
    "rem gagal",
    "rem mati",
    "rem tidak makan",
    "rem kurang pakem",
    "tuas rem dalam",
  ]),

  ...mappings("performa-lemah-tanjakan", "lemah di tanjakan", [
    "lemah nanjak",
    "lemah naik",
  ]),
  ...mappings("performa-lemah-tanjakan", "tidak kuat nanjak", [
    "gak kuat nanjak",
    "ga kuat nanjak",
    "nggak kuat nanjak",
    "tidak kuat naik",
    "gak kuat naik",
  ]),
  ...mappings("performa-lemah-tanjakan", "tenaga turun", [
    "tenaga kurang",
    "power turun",
    "tidak bertenaga",
    "tarikan kurang",
    "tarikan lemah",
  ]),

  ...mappings("rantai-berderak-kasar", "rantai bunyi", [
    "rantai berisik",
    "rantai berdecit",
  ]),
  ...mappings("rantai-berderak-kasar", "rantai kasar", ["rantai menggerus"]),
  ...mappings("rantai-berderak-kasar", "rantai longgar", ["rantai kendor"]),

  ...mappings("lampu-redup-aki-tekor", "lampu redup", [
    "lampu kunang kunang",
    "lampu remang",
  ]),
  ...mappings("lampu-redup-aki-tekor", "aki tekor", [
    "aki soak",
    "aki drop",
    "aki habis",
  ]),
  ...mappings("lampu-redup-aki-tekor", "starter lemah", [
    "starter ngik ngik",
    "starter berat",
    "starter tidak kuat",
  ]),

  ...mappings("kelistrikan-korsleting-bau-gosong", "bau gosong", [
    "bau terbakar",
    "bau hangus",
    "bau kabel terbakar",
  ]),
  ...mappings("kelistrikan-korsleting-bau-gosong", "korsleting", [
    "korslet",
    "konslet",
    "korsletting",
  ]),
  ...mappings("kelistrikan-korsleting-bau-gosong", "kabel panas", [
    "kabel kepanasan",
  ]),
  ...mappings("kelistrikan-korsleting-bau-gosong", "kabel meleleh", [
    "kabel leleh",
  ]),
  ...mappings("kelistrikan-korsleting-bau-gosong", "sekring putus berulang", [
    "sekring putus terus",
    "sekring putus lagi",
  ]),

  ...mappings("mesin-brebet-tarikan-tidak-stabil", "brebet", [
    "mbrebet",
    "brebetan",
  ]),
  ...mappings("mesin-brebet-tarikan-tidak-stabil", "ngelitik", [
    "nglitik",
    "ngetrik",
  ]),
  ...mappings("mesin-brebet-tarikan-tidak-stabil", "tersendat", [
    "tersendat sendat",
  ]),
  ...mappings("mesin-brebet-tarikan-tidak-stabil", "gas tidak responsif", [
    "gas tidak nyaut",
    "gas kurang responsif",
    "gas lemot",
    "gas telat",
  ]),

  ...mappings("knalpot-asap-putih-tebal", "asap dari knalpot", [
    "knalpot ngebul",
  ]),

  ...mappings("bensin-bocor-bau-menyengat", "bensin menetes", [
    "bensin netes",
    "bensin ngeces",
  ]),
  ...mappings("bensin-bocor-bau-menyengat", "bensin bocor", ["bensin rembes"]),
  ...mappings("bensin-bocor-bau-menyengat", "bau bensin", ["bensin bau"]),
  ...mappings("bensin-bocor-bau-menyengat", "tangki bocor", [
    "tangki bensin bocor",
  ]),

  ...mappings("bekas-banjir-kecelakaan-periksa-menyeluruh", "habis banjir", [
    "abis banjir",
  ]),
  ...mappings("bekas-banjir-kecelakaan-periksa-menyeluruh", "terendam banjir", [
    "kena banjir",
    "kebanjiran",
  ]),
  ...mappings("bekas-banjir-kecelakaan-periksa-menyeluruh", "habis kecelakaan", [
    "abis kecelakaan",
    "kena kecelakaan",
  ]),
  ...mappings("bekas-banjir-kecelakaan-periksa-menyeluruh", "tabrakan", [
    "nabrak",
  ]),

  ...mappings("oli-bocor-rembes", "oli menetes", ["oli netes", "oli ngeces"]),
  ...mappings("oli-bocor-rembes", "oli rembes", ["oli merembes"]),
  ...mappings("oli-bocor-rembes", "ada oli di bawah motor", [
    "oli di bawah motor",
  ]),

  ...mappings("kampas-rem-menipis-cek-rutin", "kampas rem tipis", [
    "kampas rem habis",
    "kampas rem aus",
    "kampas rem menipis",
  ]),

  ...mappings("mesin-overheat-parah", "overheat", [
    "over heat",
    "over heating",
    "overheating",
    "panas berlebih",
  ]),
  ...mappings("mesin-overheat-parah", "mesin sangat panas", [
    "mesin panas banget",
    "mesin panas sekali",
  ]),
  ...mappings("mesin-overheat-parah", "suhu mesin tinggi", [
    "temperatur mesin tinggi",
  ]),
];

const BRIDGE_SOURCE = String.raw`(?:\s+(?:yang|di|dari|ke|pada|saya|aku|motorku|motor|kendaraan|bagian|area|dekat|sekitar|bawah|atas|depan|belakang|dalam|luar|tangki|selang|pipa|kabel|aki|baterai|mesin|rem|bensin|oli|minyak|sistem|komponen|kampas|kaliper|silinder|master|tidak|gak|ga|nggak|kurang|sangat|sekali|banget|terlalu|agak|cukup|cepat|total|parah|sering|berulang|terus|lagi|ikut|hitam|putih|kelabu|abu|bekas)){0,3}`;

function pairPattern(left: string, right: string): RegExp {
  return new RegExp(
    String.raw`\b(?:${left})\b(?:${BRIDGE_SOURCE})\s+(?:${right})\b|\b(?:${right})\b(?:${BRIDGE_SOURCE})\s+(?:${left})\b`,
  );
}

function pattern(source: string): RegExp {
  return new RegExp(source);
}

export const SAFETY_PATTERNS: SafetyPattern[] = [
  {
    id: "rem-kata-kerja",
    category: "rem",
    effect: "kunci",
    pattern: pattern(String.raw`\b(?:ngerem|mengerem|direm|pengereman)\b`),
  },
  {
    id: "rem-blob-habis-kosong-ngunci",
    category: "rem",
    effect: "akut",
    pattern: pairPattern("rem", "blong|habis|kosong|ngunci|mengunci"),
  },
  {
    id: "rem-tidak-makan-pakem-berfungsi",
    category: "rem",
    effect: "akut",
    pattern: pairPattern(
      "rem",
      String.raw`(?:tidak|kurang|gak|ga|nggak)\s+(?:makan|pakem|berfungsi)`,
    ),
  },
  {
    id: "rem-gagal-mati",
    category: "rem",
    effect: "akut",
    pattern: pairPattern("rem", "gagal|mati"),
  },
  {
    id: "rem-bocor",
    category: "rem",
    effect: "akut",
    pattern: pairPattern("rem", "bocor|netes|menetes|rembes|tetes"),
  },
  {
    id: "rem-berbunyi",
    category: "rem",
    effect: "kunci",
    pattern: pairPattern(
      "rem",
      "berbunyi|berdecit|bunyi|keras|seret|bergesek|menggerus",
    ),
  },
  {
    id: "minyak-rem-bocor",
    category: "rem",
    effect: "akut",
    pattern: pairPattern(
      String.raw`minyak\s+rem`,
      "bocor|netes|menetes|rembes|tetes",
    ),
  },
  {
    id: "bensin-bocor",
    category: "kebocoran_bahan_bakar",
    effect: "akut",
    pattern: pairPattern(
      "bensin",
      "bocor|netes|menetes|rembes|ngeces|tumpah",
    ),
  },
  {
    id: "bau-bensin",
    category: "kebocoran_bahan_bakar",
    effect: "akut",
    pattern: pattern(String.raw`\b(?:bau\s+bensin|bensin\s+bau)\b`),
  },
  {
    id: "tetes-bensin",
    category: "kebocoran_bahan_bakar",
    effect: "akut",
    pattern: pattern(String.raw`\b(?:tetes\s+bensin|bensin\s+menetes)\b`),
  },
  {
    id: "selang-tangki-bocor",
    category: "kebocoran_bahan_bakar",
    effect: "akut",
    pattern: pairPattern(
      String.raw`selang\s+bensin|tangki`,
      "bocor|rembes|retak",
    ),
  },
  {
    id: "kabel-bermasalah",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pairPattern(
      "kabel",
      "gosong|kebakar|terbakar|panas|meleleh|leleh|ngebul|berasap|korslet|konslet|korsleting",
    ),
  },
  {
    id: "korsleting",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pattern(
      String.raw`\b(?:korsleting|korslet|konslet|korsletting)\b`,
    ),
  },
  {
    id: "bau-gosong",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pattern(
      String.raw`\b(?:bau\s+gosong|bau\s+terbakar|bau\s+hangus|gosong\s+bau)\b`,
    ),
  },
  {
    id: "sekring-putus",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pairPattern(
      "sekring",
      String.raw`putus|sering\s+putus|putus\s+berulang`,
    ),
  },
  {
    id: "arus-pendek",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pattern(String.raw`\barus\s+pendek\b`),
  },
  {
    id: "aki-bermasalah",
    category: "kelistrikan_utama",
    effect: "akut",
    pattern: pairPattern(
      "aki|baterai",
      "panas|kembung|bengkak|meleleh|berasap",
    ),
  },
  {
    id: "overheat",
    category: "mesin",
    effect: "akut",
    pattern: pattern(String.raw`\b(?:overheat|over\s+heat|overheating)\b`),
  },
  {
    id: "mesin-sangat-panas",
    category: "mesin",
    effect: "akut",
    pattern: pairPattern(
      "mesin",
      String.raw`sangat\s+panas|kepanasan|panas\s+berlebih`,
    ),
  },
  {
    id: "mesin-cepat-panas",
    category: "mesin",
    effect: "kunci",
    pattern: pairPattern("mesin", String.raw`cepat\s+panas|suhu\s+tinggi`),
  },
  {
    id: "asap-tebal",
    category: "mesin",
    effect: "akut",
    pattern: pairPattern("asap", "tebal"),
  },
  {
    id: "asap-putih-tebal",
    category: "mesin",
    effect: "akut",
    pattern: pairPattern("asap", String.raw`putih\s+tebal`),
  },
  {
    id: "mesin-berasap",
    category: "mesin",
    effect: "akut",
    pattern: pairPattern("mesin", "asap|berasap|ngebul"),
  },
  {
    id: "oli-terbakar",
    category: "mesin",
    effect: "kunci",
    pattern: pairPattern("oli", String.raw`ikut\s+terbakar|terbakar`),
  },
];

export function sanitizeFreeText(text: unknown): string {
  if (typeof text !== "string") return "";
  const cleaned = text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return Array.from(cleaned).slice(0, MAX_FREE_TEXT_LENGTH).join("");
}

export function splitFreeTextClauses(text: string): string[] {
  return text
    .split(/[,.;?!\n\r]+/)
    .map((clause) => clause.trim())
    .filter(Boolean);
}

function containsPhrase(haystack: string, phrase: string): boolean {
  const normalized = normalizeText(phrase);
  if (!normalized) return false;
  return ` ${haystack} `.includes(` ${normalized} `);
}

export function expandSynonymKeywords(normalizedClause: string): string {
  const additions = new Set<string>();
  for (const mapping of SYNONYM_MAPPINGS) {
    if (containsPhrase(normalizedClause, mapping.phrase)) {
      additions.add(normalizeText(mapping.targetKeyword));
    }
  }
  return [normalizedClause, ...additions].filter(Boolean).join(" ");
}

export function normalizeFreeTextForMatching(freeText: unknown): string {
  const sanitized = sanitizeFreeText(freeText);
  if (!sanitized) return "";
  return splitFreeTextClauses(sanitized)
    .map((clause) => expandSynonymKeywords(normalizeText(clause)))
    .filter(Boolean)
    .join(" ; ");
}

export function detectSafetyFromFreeText(freeText: unknown): FreeTextSafety {
  const sanitized = sanitizeFreeText(freeText);
  if (!sanitized) {
    return { categories: [], acute: false, matchedPatternIds: [] };
  }

  const categories = new Set<SafetyCategory>();
  const matchedPatternIds = new Set<string>();
  let acute = false;

  for (const clause of splitFreeTextClauses(sanitized)) {
    const normalizedClause = normalizeText(clause);
    if (!normalizedClause) continue;
    for (const safetyPattern of SAFETY_PATTERNS) {
      if (!safetyPattern.pattern.test(normalizedClause)) continue;
      categories.add(safetyPattern.category);
      matchedPatternIds.add(safetyPattern.id);
      if (safetyPattern.effect === "akut") acute = true;
    }
  }

  return {
    categories: Array.from(categories),
    acute,
    matchedPatternIds: Array.from(matchedPatternIds),
  };
}
