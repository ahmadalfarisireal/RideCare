export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function includesPhrase(normalizedHaystack: string, phrase: string): boolean {
  const normalizedPhrase = normalizeText(phrase);
  if (!normalizedPhrase) return false;
  const haystack = ` ${normalizedHaystack} `;
  const needle = ` ${normalizedPhrase} `;
  return haystack.includes(needle);
}

export function phraseWeight(phrase: string): number {
  const words = normalizeText(phrase).split(" ").filter(Boolean).length;
  if (words <= 1) return 1;
  if (words === 2) return 2;
  return 3;
}
