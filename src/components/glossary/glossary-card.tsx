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
      className="group scroll-mt-24 rounded-xl border border-border bg-surface open:border-accent/40"
    >
      <summary className="cursor-pointer list-none p-3 marker:hidden sm:p-5">
        <div className="space-y-3">
          <GlossaryImage term={term} />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-base font-semibold text-foreground">{term.term}</p>
              <p className="text-sm leading-relaxed text-muted">{summary}</p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Badge variant="outline">
                {term.categoryLabel ?? GLOSSARY_CATEGORY_LABELS[term.category]}
              </Badge>
              {term.diy ? (
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em]",
                    DIY_BADGE_STYLES[term.diy],
                  )}
                >
                  {DIY_BADGE_LABELS[term.diy]}
                </span>
              ) : null}
              <ChevronRightIcon className="size-4 shrink-0 text-muted transition-transform group-open:rotate-90" />
            </div>
          </div>
        </div>
      </summary>

      <div className="space-y-4 border-t border-border p-5 pt-4">
        <GlossaryTermDetails
          term={term}
          relatedTerms={relatedTerms}
          onOpenRelated={onOpenRelated}
        />
        <Link
          href={`/kamus/${term.id}`}
          className="inline-flex min-h-10 items-center rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent-text hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Buka halaman detail
        </Link>
      </div>
    </details>
  );
}
