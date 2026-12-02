import {
  STORY_CHAT_FALLBACK_QUESTIONS,
  STORY_CHAT_QUESTIONS,
  getStoryChatQuestion,
} from "@/data/ui/story-chat-questions";
import type { CompanionAnswers, EngineTemperature, Flag, MotorType } from "@/lib/complaint-engine";
import { normalizeText, type StorySafetyWarning } from "@/lib/story-engine";
import type { StoryChatAnswer, StoryChatAnswerState, StoryChatQuestion } from "./types";

const MOTOR_TYPE_PATTERNS: { type: MotorType; pattern: RegExp }[] = [
  { type: "matik", pattern: /\b(matik|matic|automatik|skuter|scooter)\b/ },
  { type: "bebek", pattern: /\bbebek\b/ },
  { type: "sport", pattern: /\bsport\b/ },
];

const MOTOR_MENTION_PATTERN = /\b(matik|matic|automatik|skuter|scooter|bebek|sport|listrik)\b/;
const UNKNOWN_PATTERN = /\b(tidak tahu|nggak tahu|gak tahu|belum tahu|tidak yakin|nggak yakin|gak yakin)\b/;

const BOTH_TEMPERATURE_PATTERNS = [
  /\b(dingin|panas)\b.{0,24}\b(maupun|dan|atau)\b.{0,12}\b(dingin|panas)\b/,
  /\b(dingin maupun panas|panas maupun dingin|dua duanya|kadang dingin kadang panas|selalu|setiap saat|kapan saja)\b/,
];

const PANAS_PATTERNS = [
  /\bpanas\b/,
  /\bmesin (sudah )?panas\b/,
  /\bsetelah (mesin )?panas\b/,
];

const DINGIN_PATTERNS = [
  /\bdingin\b/,
  /\bmesin dingin\b/,
  /\bbaru dinyalakan\b/,
  /\bawal nyala\b/,
];

const INDICATOR_MENTION = /\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b/;
const INDICATOR_POSITIVE = [
  /\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b.{0,20}\b(nyala|menyala|berkedip|kedip|hidup|kuning|merah)\b/,
  /\b(nyala|menyala|berkedip|kedip|hidup)\b.{0,20}\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b/,
];
const INDICATOR_NEGATIVE = [
  /\b(tidak|nggak|gak|belum)\b.{0,16}\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b/,
  /\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b.{0,16}\b(tidak|nggak|gak|belum)\b.{0,12}\b(nyala|menyala|berkedip|kedip|hidup)\b/,
  /\b(lampu indikator|indikator|check engine|kode mil|mil|lampu tanda)\b.{0,16}\b(mati|normal)\b/,
];

const SMOKE_MENTION = /\b(asap|berasap)\b/;
const SMOKE_NEGATIVE = [
  /\b(tidak|nggak|gak|tanpa|belum)\b.{0,16}\b(asap|berasap)\b/,
  /\b(asap|berasap)\b.{0,16}\b(tidak|nggak|gak) ada\b/,
];

const SOUND_MENTION = /\b(bunyi|suara|berisik|kasar|ngik|gredek|berderak|berdecit|cit|tek tek|kletek|gemerincing|berdenging)\b/;
const SOUND_NEGATIVE = [
  /\b(tidak|nggak|gak|tanpa|belum)\b.{0,16}\b(bunyi|suara|berisik)\b/,
  /\b(bunyi|suara|berisik)\b.{0,16}\b(normal|tidak ada|nggak ada|gak ada)\b/,
];

const LEAK_MENTION = /\b(bocor|bocoran|kebocoran|rembes|merembes|netes|menetes|tetes)\b/;
const LEAK_NEGATIVE = [
  /\b(tidak|nggak|gak|tanpa|belum)\b.{0,48}\b(bocor|bocoran|kebocoran|rembes|merembes|netes|menetes|tetes)\b/,
  /\b(bocor|bocoran|kebocoran|rembes|merembes|netes|menetes|tetes)\b.{0,20}\b(tidak|nggak|gak) ada\b/,
];

const SMELL_MENTION = /\b(bau|berbau|menyengat)\b/;
const SMELL_NEGATIVE = [
  /\b(tidak|nggak|gak|tanpa|belum)\b.{0,16}\b(bau|berbau|menyengat)\b/,
  /\b(bau|berbau|menyengat)\b.{0,16}\b(tidak|nggak|gak) ada\b/,
];

const WARMUP_MENTION = /\b(hilang|membaik|normal lagi)\b/;
const WARMUP_POSITIVE = [
  /\b(hilang|membaik|normal lagi)\b.{0,24}\b(setelah|kalau|saat|ketika)\b.{0,20}\b(mesin|dipakai|panas|beberapa menit)\b/,
  /\b(setelah|kalau|saat|ketika)\b.{0,24}\b(hilang|membaik|normal lagi)\b/,
];
const WARMUP_NEGATIVE = [
  /\b(tidak|nggak|gak|belum)\b.{0,16}\b(hilang|membaik)\b/,
  /\b(tetap|masih)\b.{0,16}\b(hilang|membaik)\b/,
];

const ACCIDENT_MENTION = /\b(kecelakaan|tabrakan|jatuh|banjir|terendam|kecemplung)\b/;
const ACCIDENT_NEGATIVE = [
  /\b(tidak|nggak|gak|belum)\b.{0,20}\b(kecelakaan|tabrakan|jatuh|banjir|terendam|kecemplung)\b/,
  /\b(bukan karena|bukan akibat)\b.{0,16}\b(kecelakaan|tabrakan|jatuh|banjir|terendam|kecemplung)\b/,
];

const REPLACED_MENTION = /\b(ganti|diganti|gantian|baru)\b/;
const REPLACED_POSITIVE = [
  /\bsudah (pernah )?ganti\b/,
  /\bpernah ganti\b/,
  /\bbaru ganti\b/,
  /\b(ganti|diganti)\b.{0,20}\b(busi|aki|oli|filter|rantai|kampas|cvt|v belt|roller)\b/,
  /\b(busi|aki|oli|filter|rantai|kampas|cvt|v belt|roller)\b.{0,20}\b(baru|sudah diganti|sudah ganti)\b/,
];
const REPLACED_NEGATIVE = [
  /\b(belum|tidak)\b.{0,12}\b(pernah )?(ganti|diganti)\b/,
  /\b(ganti|diganti)\b.{0,12}\b(belum|tidak)\b/,
];

function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(text));
}

function detectFlag(
  text: string,
  mention: RegExp,
  positive: RegExp[],
  negative: RegExp[],
): Flag | undefined {
  if (!mention.test(text)) return undefined;
  if (UNKNOWN_PATTERN.test(text)) return "tidak_tahu";
  if (matchesAny(text, negative)) return false;
  if (matchesAny(text, positive)) return true;
  return undefined;
}

function detectEngineTemperature(text: string): EngineTemperature | undefined {
  if (matchesAny(text, BOTH_TEMPERATURE_PATTERNS)) return "tidak_tahu";
  if (matchesAny(text, PANAS_PATTERNS)) return "panas";
  if (matchesAny(text, DINGIN_PATTERNS)) return "dingin";
  return undefined;
}

export function inferMotorType(text: string): MotorType | undefined {
  const normalized = normalizeText(text);
  for (const { type, pattern } of MOTOR_TYPE_PATTERNS) {
    if (pattern.test(normalized)) return type;
  }
  return undefined;
}

export function hasMotorTypeMention(text: string): boolean {
  return MOTOR_MENTION_PATTERN.test(normalizeText(text));
}

export function extractStoryAnswers(text: string): CompanionAnswers {
  const normalized = normalizeText(text);
  if (!normalized) return {};

  const answers: CompanionAnswers = {};

  const temperature = detectEngineTemperature(normalized);
  if (temperature !== undefined) answers.engineTemperature = temperature;

  const indicatorLight = detectFlag(
    normalized,
    INDICATOR_MENTION,
    INDICATOR_POSITIVE,
    INDICATOR_NEGATIVE,
  );
  if (indicatorLight !== undefined) answers.indicatorLight = indicatorLight;

  const smoke = detectFlag(normalized, SMOKE_MENTION, [SMOKE_MENTION], SMOKE_NEGATIVE);
  if (smoke !== undefined) answers.smoke = smoke;

  const unusualSound = detectFlag(normalized, SOUND_MENTION, [SOUND_MENTION], SOUND_NEGATIVE);
  if (unusualSound !== undefined) answers.unusualSound = unusualSound;

  const leak = detectFlag(normalized, LEAK_MENTION, [LEAK_MENTION], LEAK_NEGATIVE);
  if (leak !== undefined) answers.leak = leak;

  const smell = detectFlag(normalized, SMELL_MENTION, [SMELL_MENTION], SMELL_NEGATIVE);
  if (smell !== undefined) answers.smell = smell;

  const disappearsAfterWarmup = detectFlag(
    normalized,
    WARMUP_MENTION,
    WARMUP_POSITIVE,
    WARMUP_NEGATIVE,
  );
  if (disappearsAfterWarmup !== undefined) {
    answers.disappearsAfterWarmup = disappearsAfterWarmup;
  }

  const afterAccidentOrFlood = detectFlag(
    normalized,
    ACCIDENT_MENTION,
    [ACCIDENT_MENTION],
    ACCIDENT_NEGATIVE,
  );
  if (afterAccidentOrFlood !== undefined) {
    answers.afterAccidentOrFlood = afterAccidentOrFlood;
  }

  const replacedPartsBefore = detectFlag(
    normalized,
    REPLACED_MENTION,
    REPLACED_POSITIVE,
    REPLACED_NEGATIVE,
  );
  if (replacedPartsBefore !== undefined) {
    answers.replacedPartsBefore = replacedPartsBefore;
  }

  return answers;
}

function resolveQuestion(
  questionInput: StoryChatQuestion | string,
): StoryChatQuestion | undefined {
  if (typeof questionInput !== "string") return questionInput;
  return getStoryChatQuestion(questionInput);
}

function normalizeAnswerState(state?: StoryChatAnswerState): {
  patch: Partial<CompanionAnswers>;
  answers: StoryChatAnswer[];
} {
  if (Array.isArray(state)) {
    const patch: Partial<CompanionAnswers> = {};
    for (const answer of state) Object.assign(patch, answer.patch);
    return { patch, answers: state };
  }
  return { patch: state ?? {}, answers: [] };
}

export function isQuestionAnswered(
  questionInput: StoryChatQuestion | string,
  text: string,
  answers?: StoryChatAnswerState,
): boolean {
  const question = resolveQuestion(questionInput);
  if (!question) return false;

  const normalized = normalizeText(text);
  const state = normalizeAnswerState(answers);
  const extracted = extractStoryAnswers(text);
  const answeredInState = state.answers.some((answer) => answer.questionId === question.id);

  if (answeredInState) return true;

  if (question.id === "motor-type") {
    const stateMotorType = (state.patch as { motorcycleType?: MotorType }).motorcycleType;
    if (stateMotorType) return true;
    return inferMotorType(text) !== undefined || hasMotorTypeMention(text);
  }

  if (question.fields && question.fields.length > 0) {
    const allFieldsAnswered = question.fields.every(
      (field) => state.patch[field] !== undefined || extracted[field] !== undefined,
    );
    if (allFieldsAnswered) return true;
  }

  return question.skipPatterns.some((pattern) => pattern.test(normalized));
}

export interface SelectCompanionQuestionsInput {
  story: string;
  answers?: StoryChatAnswerState;
  motorcycleType?: MotorType;
  maxQuestions?: number;
}

export function selectCompanionQuestions(
  input: string | SelectCompanionQuestionsInput,
  answers?: StoryChatAnswerState,
): StoryChatQuestion[] {
  const story = typeof input === "string" ? input : input.story;
  const state = typeof input === "string" ? answers : input.answers;
  const motorcycleType = typeof input === "string" ? undefined : input.motorcycleType;
  const requestedMax = typeof input === "string" ? 4 : input.maxQuestions ?? 4;
  const maxQuestions = Math.min(4, Math.max(2, requestedMax));

  const selected = STORY_CHAT_QUESTIONS.filter((question) => {
    if (question.id === "motor-type" && motorcycleType) return false;
    return !isQuestionAnswered(question, story, state);
  }).slice(0, maxQuestions);

  if (selected.length < 2) {
    for (const question of STORY_CHAT_FALLBACK_QUESTIONS) {
      if (selected.length >= 2) break;
      if (selected.some((selectedQuestion) => selectedQuestion.id === question.id)) continue;
      if (isQuestionAnswered(question, story, state)) continue;
      selected.push(question);
    }
  }

  return selected;
}

export function mergeSafetyWarnings(
  ...groups: Array<StorySafetyWarning[] | undefined>
): StorySafetyWarning[] {
  const merged: StorySafetyWarning[] = [];
  const seenCodes = new Set<string>();

  for (const group of groups) {
    for (const warning of group ?? []) {
      if (seenCodes.has(warning.code)) continue;
      seenCodes.add(warning.code);
      merged.push(warning);
    }
  }

  return merged;
}
