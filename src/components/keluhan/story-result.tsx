import Link from "next/link";

import type { StoryAnalysisResult } from "@/lib/story-engine";

interface StoryResultProps {
  result: StoryAnalysisResult;
}

function diyStyle(diy: "boleh" | "hati" | "bengkel") {
  if (diy === "bengkel") {
    return "border-danger bg-danger-bg text-danger";
  }
  if (diy === "hati") {
    return "border-warning bg-warning-bg text-warning-text";
  }
  return "border-safe bg-safe-bg text-safe-text";
}

export function StoryResult({ result }: StoryResultProps) {
  const hasSafety = result.safetyWarnings.length > 0;
  const extraCauses = result.extraCauses ?? [];

  return (
    <div className="space-y-4" aria-live="polite">
      {result.notice ? (
        <p className="rounded-xl border border-border bg-surface-2 p-3 text-xs leading-relaxed text-muted">
          {result.notice}
        </p>
      ) : null}

      {hasSafety ? (
        <div className="space-y-3">
          {result.safetyWarnings.map((warning) => (
            <div
              key={warning.code}
              role="alert"
              className="rounded-[2px] border-2 border-danger bg-danger-bg p-4 text-sm text-foreground"
            >
              <p className="font-display text-base font-bold uppercase tracking-[0.03em] text-danger">
                {warning.message}
              </p>
              <p className="mt-1 leading-relaxed">{warning.detail}</p>
            </div>
          ))}
        </div>
      ) : null}

      {result.hasConfidentMatch ? (
        <section className="border-2 border-ink bg-surface">
          <div className="border-b-2 border-ink p-4">
            <h2 className="font-display text-xl font-bold text-ink">Dugaan dari cerita kamu</h2>
            <p className="mt-1 text-sm text-muted">
              Ini bukan diagnosis pasti. Urutan berdasarkan kecocokan dengan cerita kamu.
            </p>
          </div>
          <div className="space-y-4 p-4">
            {result.guesses.map((guess, index) => (
              <div
                key={guess.glossaryId}
                className="border-l-4 border-ink bg-background p-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      Dugaan {index + 1}
                    </p>
                    <Link
                      href={`/kamus/${guess.glossaryId}`}
                      className="font-display text-lg font-bold text-accent-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {guess.term}
                    </Link>
                  </div>
                  <span
                    className={`inline-flex rounded-[2px] border-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${diyStyle(guess.diy)}`}
                  >
                    {guess.diyLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">{guess.shortReason}</p>

                {result.source === "ai" && guess.aiReason ? (
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    <span className="font-medium">Alasan tambahan dari AI: </span>
                    {guess.aiReason}
                  </p>
                ) : null}

                {guess.confidence ? (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
                    Keyakinan: {guess.confidence}
                  </p>
                ) : null}

                {guess.diyWhy ? (
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    <span className="font-medium">Catatan aman: </span>
                    {guess.diyWhy}
                  </p>
                ) : null}

                {guess.ask.length > 0 ? (
                  <div className="mt-3 border-t border-border pt-3">
                    <p className="text-sm font-medium text-foreground">Pertanyaan untuk mekanik:</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                      {guess.ask.slice(0, 3).map((question) => (
                        <li key={question}>{question}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="border-2 border-ink bg-surface">
          <div className="border-b-2 border-ink p-4">
            <h2 className="font-display text-xl font-bold text-ink">
              Aku belum bisa menduga dengan yakin
            </h2>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-sm leading-relaxed text-muted">
              Cerita kamu belum cukup spesifik untuk dicocokkan dengan kamus RideCare.
            </p>
            <div>
              <p className="text-sm font-medium text-foreground">Coba tambahkan detail ini:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                {result.clarifyingQuestions.map((q) => (
                  <li key={q.id}>{q.question}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {extraCauses.length > 0 ? (
        <section className="border-2 border-dashed border-ink bg-surface">
          <div className="border-b-2 border-dashed border-ink p-4">
            <h2 className="font-display text-xl font-bold text-ink">Dugaan tambahan dari AI</h2>
            <p className="mt-1 text-sm text-muted">
              Di luar kamus RideCare dan belum diverifikasi. Tanyakan ke mekanik, jangan dianggap pasti.
            </p>
          </div>
          <div className="space-y-4 p-4">
            {extraCauses.map((cause) => (
              <div key={cause.name} className="border-l-4 border-line bg-background p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-display text-lg font-bold text-ink">{cause.name}</p>
                  <span
                    className={`inline-flex rounded-[2px] border-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${diyStyle(cause.diy)}`}
                  >
                    {cause.diyLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{cause.reason}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <span className="font-medium">Tandanya: </span>
                  {cause.howToTell}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
                  Keyakinan: {cause.confidence}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <p className="border-l-4 border-line pl-3 text-xs leading-relaxed text-muted">
        {result.disclaimer}
      </p>
    </div>
  );
}
