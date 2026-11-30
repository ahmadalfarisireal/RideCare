import { normalizeText } from "./normalize";
import type { StorySafetyCode, StorySafetyWarning } from "./types";

interface TriggerDef {
  code: StorySafetyCode;
  message: string;
  detail: string;
  patterns: RegExp[];
  workshopOnly: boolean;
}

const TRIGGERS: TriggerDef[] = [
  {
    code: "rem_tidak_pakem",
    message: "Jangan dikendarai, ke bengkel.",
    detail:
      "Ada tanda rem tidak pakem atau tuas rem terasa empuk. Ini berbahaya, jangan dipakai jalan dulu.",
    workshopOnly: true,
    patterns: [
      /\brem\b.{0,24}\b(blong|tidak pakem|gak pakem|ga pakem|nggak pakem|gak ngegigit|ga ngegigit|nggak ngegigit|tidak ngegigit|nggak ngigit|gak ngigit|kurang pakem|tidak berfungsi|loss|habis)\b/,
      /\b(blong|tidak pakem|gak pakem|ga pakem|nggak pakem)\b.{0,16}\brem\b/,
      /\btuas rem\b.{0,20}\b(empuk|dalam|lembek|spon|sponge|ngempos|kosong)\b/,
      /\brem\b.{0,20}\b(empuk|dalam|lembek|ngempos)\b/,
      /\b(tuas|handle|pedal)\b.{0,12}\brem\b.{0,16}\b(empuk|dalam|lembek|ngempos)\b/,
    ],
  },
  {
    code: "bensin_merembes",
    message: "Jangan dikendarai, ke bengkel.",
    detail:
      "Ada tanda bensin merembes atau bau bensin kuat. Risiko kebakaran, jangan dinyalakan atau dikendarai dulu.",
    workshopOnly: true,
    patterns: [
      /\bbensin\b.{0,24}\b(merembes|rembes|bocor|netes|menetes|tetes|ngecor|ngocor|keluar|meluber)\b/,
      /\b(merembes|rembes|bocor|netes|menetes|tetes|ngecor|ngocor)\b.{0,16}\bbensin\b/,
      /\bbau bensin\b.{0,16}\b(banget|kuat|menyengat|tajam|merembes|rembes|bocor|netes|menetes)\b/,
      /\bbau\b.{0,12}\bbensin\b.{0,12}\b(banget|kuat|menyengat|tajam)\b/,
      /\bbensin\b.{0,12}\bbau\b.{0,12}\b(banget|kuat|menyengat|tajam)\b/,
      /\bbau bensin banget\b/,
      /\bkebocoran\b.{0,12}\bbensin\b/,
      /\btangki\b.{0,12}\b(bocor|rembes|netes)\b/,
      /\bselang bensin\b.{0,12}\b(bocor|rembes|netes|getas)\b/,
    ],
  },
  {
    code: "bau_gosong_listrik",
    message: "Jangan dikendarai, ke bengkel.",
    detail:
      "Ada bau gosong atau tanda masalah listrik. Matikan motor dan jangan dipakai dulu untuk menghindari risiko korsleting.",
    workshopOnly: true,
    patterns: [
      /\bbau gosong\b/,
      /\bgosong\b.{0,16}\b(kabel|listrik|aki|sekring|arus)\b/,
      /\b(kabel|listrik|aki|sekring)\b.{0,16}\bgosong\b/,
      /\basap\b.{0,16}\b(listrik|kabel|aki|sekring)\b/,
      /\b(listrik|kabel)\b.{0,16}\basap\b/,
      /\bkorsleting\b/,
      /\bkonslet\b/,
      /\barus pendek\b/,
      /\bkabel\b.{0,16}\b(meleleh|terbakar|panas|gosong)\b/,
      /\b(sekring|fuse)\b.{0,16}\b(putus|gosong|meleleh)\b/,
    ],
  },
  {
    code: "bunyi_logam_bergesek",
    message: "Jangan dikendarai, ke bengkel.",
    detail:
      "Ada bunyi logam bergesek. Ini bisa tanda komponen habis atau saling gesek berbahaya, jangan dipaksakan jalan.",
    workshopOnly: true,
    patterns: [
      /\b(bunyi|suara|kedengaran|denger)\b.{0,24}\b(logam|besi)\b.{0,16}\b(gesek|bergesek|gesekan|grat|gretek|kasar)\b/,
      /\b(logam|besi)\b.{0,16}\b(gesek|bergesek|gesekan|grat|gretek)\b/,
      /\b(gesek|bergesek|gesekan|grat|gretek)\b.{0,16}\b(logam|besi)\b/,
      /\bgesekan\b.{0,12}\b(logam|besi)\b/,
      /\bbunyi\b.{0,16}\bgesek\b.{0,16}\b(logam|besi)\b/,
      /\bgrat\b.{0,12}\bgrat\b.{0,16}\b(logam|besi|rem|kampas)\b/,
      /\bbunyi\b.{0,12}\b(ngik ngik|gerinda|krek krek)\b.{0,16}\b(logam|besi)\b/,
    ],
  },
];

const STRONG_BENSIN_LEAK = [
  /\bmerembes\b/,
  /\brembes\b/,
  /\bbocor\b/,
  /\bnetes\b/,
  /\bmenetes\b/,
  /\btetes\b/,
  /\bngecor\b/,
  /\bngocor\b/,
  /\bmeluber\b/,
  /\bkeluar\b.{0,8}\bbensin\b/,
];

export interface SafetyDetectionResult {
  warnings: StorySafetyWarning[];
  codes: Set<StorySafetyCode>;
  hasBensinWarning: boolean;
  hasStrongBensinLeak: boolean;
}

export function detectSafetyWarnings(text: string): SafetyDetectionResult {
  const normalized = normalizeText(text);
  const codes = new Set<StorySafetyCode>();
  const warnings: StorySafetyWarning[] = [];

  for (const trigger of TRIGGERS) {
    const matched = trigger.patterns.some((pattern) => pattern.test(normalized));
    if (!matched || codes.has(trigger.code)) continue;
    codes.add(trigger.code);
    warnings.push({
      code: trigger.code,
      message: trigger.message,
      detail: trigger.detail,
    });
  }

  const hasBensinWarning = codes.has("bensin_merembes");
  const hasStrongBensinLeak = hasBensinWarning && STRONG_BENSIN_LEAK.some((p) => p.test(normalized));

  return { warnings, codes, hasBensinWarning, hasStrongBensinLeak };
}

export function isWorkshopOnlyGuess(code: StorySafetyCode | undefined, codes: Set<StorySafetyCode>): boolean {
  if (codes.has("rem_tidak_pakem") || codes.has("bensin_merembes")) return true;
  if (!code) return false;
  return codes.has(code);
}
