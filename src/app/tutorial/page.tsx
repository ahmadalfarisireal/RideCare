import type { Metadata } from "next";

import { DisclaimerBanner } from "@/components/layout/disclaimer-banner";
import { getAllTutorials } from "@/data/tutorials";
import { TutorialCard } from "@/components/tutorial/tutorial-card";

export const metadata: Metadata = {
  title: "Tutorial perawatan dasar",
};

export default function TutorialPage() {
  const tutorials = getAllTutorials();

  return (
    <div className="page-shell mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 space-y-2 border-b-2 border-ink pb-3">
        <h1 className="font-display text-3xl font-bold uppercase text-ink">
          Tutorial perawatan dasar
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Panduan perawatan dan pengecekan dasar yang aman. Ikuti langkah dengan tenang, perhatikan
          peringatan keselamatan, dan berhenti jika menemukan tanda yang perlu ditangani bengkel.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {tutorials.map((tutorial) => (
          <TutorialCard key={tutorial.slug} tutorial={tutorial} />
        ))}
      </div>
      <DisclaimerBanner className="mt-6" />
    </div>
  );
}
