import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { StoryAnalysisResult } from "@/lib/story-engine";

interface StoryResultProps {
  result: StoryAnalysisResult;
}

export function StoryResult({ result }: StoryResultProps) {
  const hasSafety = result.safetyWarnings.length > 0;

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
              className="rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm text-foreground"
            >
              <p className="font-semibold text-danger">{warning.message}</p>
              <p className="mt-1 leading-relaxed">{warning.detail}</p>
            </div>
          ))}
        </div>
      ) : null}

      {result.hasConfidentMatch ? (
        <Card>
          <CardHeader>
            <CardTitle>Dugaan dari cerita kamu</CardTitle>
            <p className="text-sm text-muted">
              Ini bukan diagnosis pasti. Urutan berdasarkan kecocokan dengan cerita kamu.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.guesses.map((guess, index) => (
              <div
                key={guess.glossaryId}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.08em] text-muted">
                      Dugaan {index + 1}
                    </p>
                    <Link
                      href={`/kamus/${guess.glossaryId}`}
                      className="text-base font-semibold text-accent-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {guess.term}
                    </Link>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      guess.diy === "bengkel"
                        ? "bg-danger/15 text-danger"
                        : guess.diy === "hati"
                          ? "bg-accent/15 text-accent-text"
                          : "bg-green-500/15 text-green-700 dark:text-green-400"
                    }`}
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
                  <div className="mt-3">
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
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Aku belum bisa menduga dengan yakin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed text-muted">
              Cerita kamu belum cukup spesifik untuk dibuat dugaan yang bertanggung jawab. Aku tidak mau menebak.
            </p>
            <div>
              <p className="text-sm font-medium text-foreground">Coba tambahkan detail ini:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                {result.clarifyingQuestions.map((q) => (
                  <li key={q.id}>{q.question}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <p className="text-xs leading-relaxed text-muted">{result.disclaimer}</p>
    </div>
  );
}
