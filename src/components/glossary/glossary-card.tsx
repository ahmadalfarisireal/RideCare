import Link from "next/link";

import { GlossaryImage } from "@/components/glossary/glossary-image";
import { GlossaryTermDetails } from "@/components/glossary/glossary-term-details";
import { Badge } from "@/components/ui/badge";
import { ChevronRightIcon } from "@/components/ui/icons";
import {
  GLOSSARY_CATEGORY_LABELS,
  GLOSSARY_DIY_LABELS,
  type GlossaryDiy,
  type GlossaryTerm,
} from "@/types/glossary";
import { cn } from "@/lib/utils";

const DIY_BADGE_LABELS: Record<GlossaryDiy, string> = {
  ...GLOSSARY_DIY_LABELS,
  boleh: "Boleh dicek",
};

const DIY_BADGE_STYLES: Record<GlossaryDiy, string> = {
  boleh: "border-safe bg-safe text-on-sem",
  hati: "border-warning bg-warning text-on-sem",
  bengkel: "border-danger bg-danger text-on-sem",
};

export function GlossaryCard({
  term,
  relatedTerms = [],
  onOpenRelated,
}: {
  term: GlossaryTerm;
  relatedTerms?: GlossaryTerm[];
  onOpenRelated?: (id: string) => void;
}) {
  const summary = term.short ?? term.definition;

  return (
    <details
      id={`term-${term.id}`}
      className="group scroll-mt-24 border-b-2 border-dashed border-line transition-colors last:border-b-0 open:bg-paper"
    >
      <summary className="cursor-pointer list-none p-3 marker:hidden sm:p-4">
        <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
          <div className="w-24 shrink-0 sm:w-32">
            <GlossaryImage term={term} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-bold leading-snug text-ink">{term.term}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{summary}</p>
          </div>
          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                {term.categoryLabel ?? GLOSSARY_CATEGORY_LABELS[term.category]}
              </Badge>
              {term.diy ? (
                <span
                  className={cn(
                    "rounded-[2px] border-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]",
                    DIY_BADGE_STYLES[term.diy],
                  )}
                >
                  {DIY_BADGE_LABELS[term.diy]}
                </span>
              ) : null}
            </div>
            <ChevronRightIcon className="size-4 shrink-0 text-muted transition-transform group-open:rotate-90" />
          </div>
        </div>
      </summary>

      <div className="space-y-4 border-t-2 border-dashed border-ink p-4 sm:p-5">
        <GlossaryTermDetails
          term={term}
          relatedTerms={relatedTerms}
          onOpenRelated={onOpenRelated}
        />
        <Link
          href={`/kamus/${term.id}`}
          className="inline-flex min-h-11 items-center rounded-[2px] border-2 border-ink bg-surface px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Buka halaman detail
        </Link>
      </div>
    </details>
  );
}
