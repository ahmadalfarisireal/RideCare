export { analyze } from "./engine";
export { MAX_FREE_TEXT_LENGTH, SAFETY_PATTERNS, SYNONYM_MAPPINGS, detectSafetyFromFreeText, normalizeFreeTextForMatching, sanitizeFreeText, splitFreeTextClauses } from "./free-text";
export { normalizeText } from "./normalize";
export type {
  AnalysisInput,
  AnalysisResult,
  Cause,
  CompanionAnswers,
  EngineTemperature,
  Flag,
  MotorType,
  Rule,
  RuleCondition,
  SafetyCategory,
  Urgency,
} from "./types";
