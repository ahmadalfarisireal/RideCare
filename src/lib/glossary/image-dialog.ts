/**
 * Logika keyboard untuk dialog pembesaran gambar kamus.
 * Dipisahkan dari komponen supaya bisa diuji tanpa DOM (vitest environment: node).
 */
export type GlossaryImageKeyAction = "open" | "close" | null;

export function glossaryImageKeyAction(key: string): GlossaryImageKeyAction {
  if (key === "Enter" || key === " " || key === "Spacebar") return "open";
  if (key === "Escape" || key === "Esc") return "close";
  return null;
}

/** Dipanggil saat dialog ditutup agar fokus kembali ke gambar pemicu. */
export function focusGlossaryImageTrigger(
  trigger: { focus: () => void } | null | undefined,
): void {
  trigger?.focus();
}
