"use client";

import { useState } from "react";
import Link from "next/link";

import { DisclaimerBanner } from "@/components/layout/disclaimer-banner";
import { Badge } from "@/components/ui/badge";
import { AlertTriangleIcon } from "@/components/ui/icons";
import { glossaryTerms } from "@/data/glossary";
import { cn } from "@/lib/utils";
import type { GlossaryTerm } from "@/types/glossary";
import {
  DIFFICULTY_LABELS,
  MOTOR_TYPE_LABELS,
  type Tutorial,
} from "@/types/tutorial";

const difficultyVariant = {
  mudah: "success",
  sedang: "warning",
  sulit: "danger",
} as const;

export function TutorialDetail({ tutorial }: { tutorial: Tutorial }) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    tutorial.steps.map(() => false),
  );

  const total = tutorial.steps.length;
  const completed = checked.filter(Boolean).length;
  const progress = total > 0 ? completed / total : 0;
  const ringOffset = 163.36 * (1 - progress);

  const toggleStep = (index: number) => {
    setChecked((current) =>
      current.map((value, position) => (position === index ? !value : value)),
    );
  };

  const resetProgress = () => {
    setChecked(tutorial.steps.map(() => false));
  };

  const relatedTerms = tutorial.related_glossary_ids
    .map((id) => glossaryTerms.find((term) => term.id === id))
    .filter((term): term is GlossaryTerm => term !== undefined);

  return (
    <div className="space-y-6">
      <div className="space-y-3 border-b-2 border-ink pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant={difficultyVariant[tutorial.difficulty]}
            className="-rotate-2"
          >
            {DIFFICULTY_LABELS[tutorial.difficulty]}
          </Badge>
          {tutorial.motorcycle_types.map((type) => (
            <Badge key={type} variant="outline">
              {MOTOR_TYPE_LABELS[type]}
            </Badge>
          ))}
        </div>
        <h1 className="font-display text-3xl font-bold uppercase text-ink">
          {tutorial.title}
        </h1>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
          Perkiraan waktu: {tutorial.estimated_time}
        </p>
      </div>

      <div className="border-2 border-danger bg-danger-bg shadow-note" role="note">
        <div className="caution-tape h-3" aria-hidden="true" />
        <div className="flex gap-3 p-4">
          <AlertTriangleIcon className="mt-0.5 size-5 shrink-0 text-danger" />
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-danger">
              Peringatan keselamatan
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground">
              {tutorial.safety_warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {tutorial.kenapaPerlu || tutorial.kapanDilakukan ? (
        <section className="border-2 border-ink bg-surface">
          <h2 className="border-b-2 border-ink px-4 py-3 font-display text-xl font-bold text-ink">
            Kenapa dan kapan dilakukan
          </h2>
          <div className="space-y-4 p-4">
            {tutorial.kenapaPerlu ? (
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                  Kenapa ini perlu
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {tutorial.kenapaPerlu}
                </p>
              </div>
            ) : null}
            {tutorial.kapanDilakukan ? (
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                  Kapan dilakukan
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {tutorial.kapanDilakukan}
                </p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {tutorial.sebelumMulai && tutorial.sebelumMulai.length > 0 ? (
        <section className="border-2 border-ink bg-surface">
          <h2 className="border-b-2 border-ink px-4 py-3 font-display text-xl font-bold text-ink">
            Sebelum mulai
          </h2>
          <ul className="space-y-1.5 p-4 text-sm leading-relaxed text-foreground">
            {tutorial.sebelumMulai.map((item, index) => (
              <li key={index} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 bg-ink" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="border-2 border-ink bg-surface">
        <h2 className="border-b-2 border-ink px-4 py-3 font-display text-xl font-bold text-ink">
          Alat yang dibutuhkan
        </h2>
        <ul className="space-y-1.5 p-4 text-sm leading-relaxed text-foreground">
          {tutorial.tools.map((tool) => (
            <li key={tool} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 bg-ink" aria-hidden="true" />
              <span>{tool}</span>
            </li>
          ))}
        </ul>
      </section>

      {relatedTerms.length > 0 ? (
        <section className="border-2 border-ink bg-surface">
          <div className="border-b-2 border-ink px-4 py-3">
            <h2 className="font-display text-xl font-bold text-ink">
              Istilah yang sering muncul
            </h2>
            <p className="mt-1 text-sm text-muted">
              Istilah teknis dijelaskan dengan bahasa sederhana di kamus. Ketuk untuk membuka.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 p-4">
            {relatedTerms.map((term) => (
              <Link
                key={term.id}
                href={`/kamus#term-${term.id}`}
                className="inline-flex min-h-11 items-center rounded-[2px] border-2 border-ink bg-surface px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-text transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {term.term}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-2 border-ink bg-surface">
        <div className="flex flex-row items-center justify-between gap-3 border-b-2 border-dashed border-ink px-4 py-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Progres langkah</h2>
            <p className="mt-1 text-sm text-muted" aria-live="polite">
              {completed} dari {total} langkah selesai
            </p>
          </div>
          <button
            type="button"
            onClick={resetProgress}
            className="min-h-11 shrink-0 rounded-[2px] border-2 border-ink bg-surface px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Ulangi
          </button>
        </div>
        <div className="flex items-center gap-4 p-4">
          <svg
            viewBox="0 0 60 60"
            className="size-16 shrink-0 -rotate-90"
            role="img"
            aria-label={`Progres ${completed} dari ${total} langkah`}
          >
            <circle
              cx="30"
              cy="30"
              r="26"
              fill="none"
              stroke="var(--surface-2)"
              strokeWidth="6"
            />
            <circle
              cx="30"
              cy="30"
              r="26"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="163.36"
              strokeDashoffset={ringOffset}
            />
          </svg>
          <div className="h-3 flex-1 border-2 border-ink bg-surface-2">
            <div
              className="h-full bg-accent transition-all"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </section>

      <section className="border-2 border-ink bg-surface">
        <div className="border-b-2 border-ink px-4 py-3">
          <h2 className="font-display text-xl font-bold text-ink">Langkah-langkah</h2>
          <p className="mt-1 text-sm text-muted">
            Centang setiap langkah yang sudah kamu lakukan.
          </p>
        </div>
        <ol className="px-4 py-1">
          {tutorial.steps.map((step, index) => {
            const reason = tutorial.alasanPerLangkah?.[index];
            return (
              <li
                key={index}
                className="border-b-2 border-dashed border-line py-3 last:border-b-0"
              >
                <label
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-[2px] p-2 transition-colors",
                    checked[index] ? "bg-surface-2" : "hover:bg-surface-2",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked[index]}
                    onChange={() => toggleStep(index)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-[2px] border-2 border-ink font-display text-xl font-bold transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface",
                      checked[index] ? "bg-accent text-accent-ink" : "bg-paper text-ink",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="space-y-1">
                    <span
                      className={cn(
                        "block text-sm leading-relaxed",
                        checked[index] ? "text-muted line-through" : "text-foreground",
                      )}
                    >
                      {step}
                    </span>
                    {reason ? (
                      <span className="block text-xs leading-relaxed text-muted">
                        Kenapa: {reason}
                      </span>
                    ) : null}
                  </span>
                </label>
              </li>
            );
          })}
        </ol>
      </section>

      {tutorial.tandaBenar ? (
        <section
          className={cn(
            "border-2 border-ink bg-surface",
            completed === total && "border-safe bg-safe-bg",
          )}
          role={completed === total ? "status" : undefined}
        >
          <h2
            className={cn(
              "border-b-2 border-ink px-4 py-3 font-display text-xl font-bold text-ink",
              completed === total && "border-safe text-safe",
            )}
          >
            Tandanya sudah benar
          </h2>
          <p className="p-4 text-sm leading-relaxed text-foreground">
            {tutorial.tandaBenar}
          </p>
        </section>
      ) : null}

      <section className="border-2 border-danger bg-surface">
        <h2 className="border-b-2 border-danger px-4 py-3 font-display text-xl font-bold text-danger">
          Kapan harus berhenti dan ke bengkel
        </h2>
        <div className="p-4">
          <p className="mb-3 text-sm text-muted">
            Hentikan dan minta bantuan bengkel atau teknisi kompeten jika kamu menemukan tanda berikut:
          </p>
          <ul className="space-y-2 text-sm leading-relaxed text-foreground">
            {tutorial.when_to_stop.map((item, index) => (
              <li key={index} className="flex gap-2 border-l-4 border-danger pl-3">
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
