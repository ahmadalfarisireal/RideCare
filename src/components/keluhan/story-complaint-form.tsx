"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
      <Card>
        <CardContent className="p-5">
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label htmlFor="story-complaint" className="text-sm font-medium text-foreground">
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
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                placeholder={EXAMPLE}
              />
            </div>

            {error ? <p className="text-sm text-danger" role="alert">{error}</p> : null}

            <div className="flex flex-wrap gap-2">
              <Button type="submit">Cari dugaan</Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setText(EXAMPLE);
                  setError(null);
                  setResult(null);
                }}
              >
                Pakai contoh
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {result ? <StoryResult result={result} /> : null}
    </div>
  );
}
