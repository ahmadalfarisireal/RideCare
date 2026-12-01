"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import {
  GLOSSARY_DIY_LABELS,
  type GlossaryDiy,
  type GlossaryTerm,
} from "@/types/glossary";
import { cn } from "@/lib/utils";

const DIY_LEVELS: GlossaryDiy[] = ["boleh", "hati", "bengkel"];

const DIY_STYLES: Record<GlossaryDiy, string> = {
  boleh: "border-safe/40 bg-safe/10 text-safe",
  hati: "border-warning/40 bg-warning/10 text-warning",
  bengkel: "border-danger/40 bg-danger/10 text-danger",
};

const RELATED_CLASS =
  "inline-flex min-h-11 items-center rounded-[2px] border-2 border-ink bg-surface px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-text transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

function DiyMeter({ level }: { level: GlossaryDiy }) {
  return (
    <div
      role="img"
      aria-label={`Boleh dicek sendiri: ${GLOSSARY_DIY_LABELS[level]}`}
      className="grid grid-cols-3 gap-1 rounded-[2px] border-2 border-ink bg-surface p-1"
    >
      {DIY_LEVELS.map((item, index) => (
        <span
          key={item}
          className={cn(
            "rounded-[2px] border px-1 py-1.5 text-center font-mono text-[10px] uppercase tracking-wide",
            index === DIY_LEVELS.indexOf(level)
              ? DIY_STYLES[item]
              : "border-transparent text-muted",
          )}
        >
          {GLOSSARY_DIY_LABELS[item]}
        </span>
      ))}
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b-2 border-dashed border-line py-4 first:pt-0 last:border-b-0 last:pb-0">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
        {title}
      </p>
      <div className="mt-1.5 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/**
 * Isi penjelasan istilah. Dipakai bersama oleh kartu daftar dan halaman detail.
 * relatedBasePath mengubah tautan terkait menjadi navigasi halaman detail.
 */
export function GlossaryTermDetails({
  term,
  relatedTerms = [],
  onOpenRelated,
  relatedBasePath,
}: {
  term: GlossaryTerm;
  relatedTerms?: GlossaryTerm[];
  onOpenRelated?: (id: string) => void;
  relatedBasePath?: string;
}) {
  const hasDetail = Boolean(
    term.analogy ||
      term.how ||
      (term.signs && term.signs.length > 0) ||
      term.ignored ||
      term.diy ||
      term.diyWhy ||
      (term.ask && term.ask.length > 0) ||
      (term.related && term.related.length > 0),
  );

  return (
    <div>
      {hasDetail ? (
        <>
          {term.analogy ? (
            <Section title="Bayangkan begini">
              <p>{term.analogy}</p>
            </Section>
          ) : null}
          {term.how ? (
            <Section title="Apa yang terjadi di motormu">
              <p>{term.how}</p>
            </Section>
          ) : null}
          {term.signs && term.signs.length > 0 ? (
            <Section title="Tanda-tanda bermasalah">
              <ul className="list-disc space-y-1 pl-5">
                {term.signs.map((sign, index) => (
                  <li key={`${sign}-${index}`}>{sign}</li>
                ))}
              </ul>
            </Section>
          ) : null}
          {term.ignored ? (
            <Section title="Kalau dibiarkan">
              <p>{term.ignored}</p>
            </Section>
          ) : null}
          {term.diy ? (
            <Section title="Boleh dicek sendiri?">
              <DiyMeter level={term.diy} />
              {term.diyWhy ? (
                <p className="pt-3 text-sm leading-relaxed text-foreground">{term.diyWhy}</p>
              ) : null}
            </Section>
          ) : null}
          {term.ask && term.ask.length > 0 ? (
            <Section title="Tanya ini ke mekanik">
              <ul className="list-disc space-y-1 pl-5">
                {term.ask.map((question, index) => (
                  <li key={`${question}-${index}`}>{question}</li>
                ))}
              </ul>
            </Section>
          ) : null}
          {relatedTerms.length > 0 ? (
            <Section title="Sering dikaitkan dengan">
              <div className="flex flex-wrap gap-2">
                {relatedTerms.map((related) =>
                  relatedBasePath ? (
                    <Link
                      key={related.id}
                      href={`${relatedBasePath}/${related.id}`}
                      className={RELATED_CLASS}
                    >
                      {related.term}
                    </Link>
                  ) : (
                    <button
                      key={related.id}
                      type="button"
                      onClick={() => onOpenRelated?.(related.id)}
                      className={RELATED_CLASS}
                    >
                      {related.term}
                    </button>
                  ),
                )}
              </div>
            </Section>
          ) : null}
        </>
      ) : (
        <Section title="Penjelasan">
          <p className="text-foreground">{term.definition}</p>
        </Section>
      )}

      {term.related_components.length > 0 ? (
        <Section title="Komponen terkait">
          <div className="flex flex-wrap gap-2">
            {term.related_components.map((component) => (
              <Badge key={component} variant="default">
                {component}
              </Badge>
            ))}
          </div>
        </Section>
      ) : null}
    </div>
  );
}
