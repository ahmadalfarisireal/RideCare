"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  analyzeStory,
  detectSafetyWarnings,
  type StoryAnalysisResult,
} from "@/lib/story-engine";
import {
  AI_CLIENT_TIMEOUT_MS,
  MIN_SUBMIT_INTERVAL_MS,
  SIMPLE_MODE_NOTICE,
  STORY_INPUT_MAX,
  STORY_INPUT_MIN,
} from "@/lib/story-engine/limits";
import { StoryResult } from "./story-result";

const EXAMPLE = "Motor saya brebet pas digas, tenaganya kaya ilang-ilangan.";

function isStoryAnalysisResult(value: unknown): value is StoryAnalysisResult {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    (obj.source === "ai" || obj.source === "rule") &&
    typeof obj.inputText === "string" &&
    Array.isArray(obj.safetyWarnings) &&
    Array.isArray(obj.guesses) &&
    typeof obj.hasConfidentMatch === "boolean" &&
    Array.isArray(obj.clarifyingQuestions) &&
    typeof obj.disclaimer === "string"
  );
}

function localFallback(text: string, notice?: string): StoryAnalysisResult {
  return { ...analyzeStory({ text }), source: "rule", notice };
}

export function StoryComplaintForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<StoryAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const lastSubmitAt = useRef(0);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const trimmed = text.trim();
    if (trimmed.length < STORY_INPUT_MIN) {
      setError("Ceritakan sedikit lebih jelas supaya aku bisa mencari dugaan yang lebih bertanggung jawab.");
      setResult(null);
      return;
    }
    if (trimmed.length > STORY_INPUT_MAX) {
      setError(`Cerita terlalu panjang. Maksimal ${STORY_INPUT_MAX} karakter.`);
      setResult(null);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt.current < MIN_SUBMIT_INTERVAL_MS) {
      setError("Tunggu sebentar sebelum mencoba lagi.");
      return;
    }
    lastSubmitAt.current = now;

    setError(null);
    setLoading(true);

    // Safety deterministik di klien: bila menyala, jangan panggil AI.
    if (detectSafetyWarnings(trimmed).warnings.length > 0) {
      setResult(analyzeStory({ text: trimmed }));
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_CLIENT_TIMEOUT_MS);

    try {
      const response = await fetch("/api/keluhan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
        signal: controller.signal,
      });

      const body = (await response.json().catch(() => null)) as unknown;

      if (response.ok && isStoryAnalysisResult(body)) {
        setResult(body);
        return;
      }

      if (response.status === 400 && typeof body === "object" && body !== null) {
        const message = (body as Record<string, unknown>).error;
        if (typeof message === "string" && message) {
          setError(message);
          setResult(null);
          return;
        }
      }

      if (isStoryAnalysisResult(body)) {
        setResult(body);
        return;
      }

      setResult(localFallback(trimmed, SIMPLE_MODE_NOTICE));
    } catch {
      setResult(localFallback(trimmed, SIMPLE_MODE_NOTICE));
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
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
                maxLength={STORY_INPUT_MAX}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                placeholder={EXAMPLE}
              />
              <div className="flex items-center justify-between gap-3 text-xs text-muted">
                <span>Maksimal {STORY_INPUT_MAX} karakter.</span>
                <span aria-live="polite">
                  {text.length}/{STORY_INPUT_MAX}
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              Cerita kamu dikirim ke layanan AI pihak ketiga untuk membantu menyusun dugaan.
            </p>

            {error ? <p className="text-sm text-danger" role="alert">{error}</p> : null}

            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={loading}>
                {loading ? "Menyusun dugaan…" : "Cari dugaan"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                disabled={loading}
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
