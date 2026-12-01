import type { CauseView } from "@/lib/ui/analysis-view";
import { cn } from "@/lib/utils";

const RANK_STYLES = [
  "border-accent bg-accent/10 text-accent-text",
  "border-border bg-surface-2 text-ink",
  "border-border bg-surface text-muted",
] as const;

export function CauseCard({
  cause,
  index,
}: {
  cause: CauseView;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "border-2 bg-surface",
        index === 0 ? "border-ink" : "border-border",
      )}
    >
      <div className="border-b-2 border-ink p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex rounded-[2px] border-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]",
                RANK_STYLES[Math.min(index, 2)],
              )}
            >
              {cause.rankLabel}
            </span>
            {cause.locked ? (
              <span className="inline-flex rounded-[2px] border-2 border-danger bg-danger-bg px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-danger">
                Khusus bengkel
              </span>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="font-display text-4xl font-bold leading-none text-line"
          >
            {number}
          </span>
        </div>
        <p className="mt-2 text-base font-semibold leading-snug text-foreground">{cause.text}</p>
      </div>
      <div className="space-y-3 p-4 text-sm leading-relaxed">
        <div>
          <p className="font-semibold text-foreground">Kenapa ini mungkin</p>
          <p className="text-muted">{cause.why}</p>
        </div>
        <div>
          <p className="font-semibold text-foreground">Cara membedakannya</p>
          <p className="text-muted">{cause.differentiate}</p>
        </div>
        {cause.selfCheck ? (
          <div>
            <p className="font-semibold text-foreground">Yang boleh dilihat sendiri</p>
            <p className="text-muted">{cause.selfCheck}</p>
          </div>
        ) : null}
        <div>
          <p className="font-semibold text-foreground">{cause.locked ? "Penanganan" : "Di bengkel"}</p>
          <p className="text-muted">{cause.workshop}</p>
        </div>
      </div>
    </article>
  );
}
