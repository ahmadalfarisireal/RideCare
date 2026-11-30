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
    <div className="space-y-6">
      <div role="tablist" aria-label="Mode keluhan" className="grid grid-cols-2 gap-2">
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
                "min-h-11 rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                active
                  ? "border-accent bg-accent/10 text-foreground"
                  : "border-border bg-surface text-muted hover:border-accent/50 hover:bg-surface-2",
              )}
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className="block text-xs">{item.description}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`keluhan-panel-${mode}`}
        aria-labelledby={`keluhan-tab-${mode}`}
      >
        {mode === "guided" ? <ConversationFlow /> : <StoryComplaintForm />}
      </div>
    </div>
  );
}
