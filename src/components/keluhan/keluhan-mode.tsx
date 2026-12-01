"use client";

import { useState } from "react";

import { ConversationFlow } from "@/components/forms/conversation-flow";
import { cn } from "@/lib/utils";
import { StoryComplaintForm } from "./story-complaint-form";

type Mode = "guided" | "story";

const MODES: { id: Mode; label: string; description: string }[] = [
  { id: "guided", label: "Pilih gejala", description: "Jawab pertanyaan singkat" },
  { id: "story", label: "Ceritakan sendiri", description: "Tulis keluhan dengan kata-kata sendiri" },
];

export function KeluhanMode() {
  const [mode, setMode] = useState<Mode>("guided");

  return (
    <div className="space-y-0">
      <div role="tablist" aria-label="Mode keluhan" className="flex items-end gap-1">
        {MODES.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`keluhan-panel-${item.id}`}
              id={`keluhan-tab-${item.id}`}
              onClick={() => setMode(item.id)}
              className={cn(
                "min-h-11 min-w-0 flex-1 rounded-t-[4px] border-2 px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4",
                active
                  ? "relative z-10 border-ink border-b-surface bg-surface text-ink"
                  : "border-transparent border-b-border bg-surface-2 text-muted hover:bg-surface hover:text-ink",
              )}
            >
              <span className="block font-display text-sm font-bold sm:text-base">
                {item.label}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug">
                {item.description}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`keluhan-panel-${mode}`}
        aria-labelledby={`keluhan-tab-${mode}`}
        className="-mt-[2px] rounded-[2px] border-2 border-ink bg-surface p-3 sm:p-4"
      >
        {mode === "guided" ? <ConversationFlow /> : <StoryComplaintForm />}
      </div>
    </div>
  );
}
