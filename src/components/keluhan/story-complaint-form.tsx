"use client";

import { useState } from "react";

import { analyzeStory, type StoryAnalysisResult } from "@/lib/story-engine";
import { StoryResult } from "./story-result";

const EXAMPLE = "Motor saya brebet pas digas, tenaganya kaya ilang-ilangan.";

export function StoryComplaintForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<StoryAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed.length < 8) {
      setError("Ceritakan sedikit lebih jelas supaya aku bisa mencari dugaan yang lebih bertanggung jawab.");
      setResult(null);
      return;
    }
    setError(null);
    setResult(analyzeStory({ text: trimmed }));
  };

  return (
    <div className="space-y-4">
      <div className="border-b-2 border-ink pb-4">
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label htmlFor="story-complaint" className="font-display text-lg font-bold text-ink">
              Ceritakan keluhan motormu
            </label>
            <p className="text-xs leading-relaxed text-muted">
              Tulis dengan kata-kata sendiri. Sebutkan kapan muncul, bunyi/bau/asap/kebocoran, dan apakah saat mesin dingin atau panas.
            </p>
            <textarea
              id="story-complaint"
              name="story-complaint"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              className="w-full rounded-[2px] border-2 border-ink bg-background px-3 py-2 text-sm leading-relaxed text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              placeholder={EXAMPLE}
            />
          </div>

          {error ? (
            <p className="border-l-4 border-danger pl-3 text-sm text-danger" role="alert">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center border-2 border-ink bg-accent px-5 font-display text-sm font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Cari dugaan
            </button>
            <button
              type="button"
              onClick={() => {
                setText(EXAMPLE);
                setError(null);
                setResult(null);
              }}
              className="inline-flex min-h-11 items-center justify-center border-2 border-ink bg-surface px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Pakai contoh
            </button>
          </div>
        </form>
      </div>

      {result ? <StoryResult result={result} /> : null}
    </div>
  );
}
