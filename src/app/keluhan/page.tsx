import type { Metadata } from "next";

import { KeluhanMode } from "@/components/keluhan/keluhan-mode";

export const metadata: Metadata = {
  title: "Ceritakan keluhan motormu",
};

export default function KeluhanPage() {
  return (
    <div className="page-shell mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 border-b-2 border-ink pb-4">
        <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
          Ceritakan keluhan motormu
        </h1>
        <p className="mt-3 max-w-xl border-l-4 border-line pl-3 text-sm leading-relaxed text-muted">
          Pilih gejala atau ceritakan dengan kata-kata sendiri. Hasilnya berupa kemungkinan awal,
          bukan diagnosis pasti.
        </p>
      </div>
      <KeluhanMode />
    </div>
  );
}
