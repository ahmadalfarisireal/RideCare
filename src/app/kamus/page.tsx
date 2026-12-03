import type { Metadata } from "next";

import { GlossaryView } from "@/components/glossary/glossary-view";

export const metadata: Metadata = {
  title: "Kamus bengkel",
};

export default function KamusPage() {
  return (
    <div className="page-shell mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 space-y-2 border-2 border-ink bg-accent p-5 shadow-note-lg sm:p-6">
        <h1 className="font-display text-4xl font-bold uppercase text-accent-ink sm:text-5xl">Kamus bengkel</h1>
        <p className="text-sm leading-relaxed text-accent-ink sm:text-base">
          Penjelasan istilah dan komponen motor dengan bahasa sederhana. Klik kartu istilah untuk
          membuka penjelasan, tanda-tanda, dan pertanyaan untuk mekanik.
        </p>
      </div>
      <GlossaryView />
    </div>
  );
}
