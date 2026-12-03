import type { ReactNode } from "react";

import type { StorySafetyWarning } from "@/lib/story-engine";

export function ChatBubble({ from, children }: { from: "bot" | "user"; children: ReactNode }) {
  const mine = from === "user";
  return (
    <div className={mine ? "flex justify-end" : "flex justify-start"}>
      <div
        className={`max-w-[85%] break-words rounded-[2px] border-2 border-ink px-3 py-2 text-sm leading-relaxed ${
          mine ? "bg-accent text-accent-ink" : "bg-background text-foreground"
        }`}
      >
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] opacity-80">
          {mine ? "Kamu" : "RideCare"}
        </p>
        {children}
      </div>
    </div>
  );
}

export function ChatSafetyBubble({ warnings }: { warnings: StorySafetyWarning[] }) {
  return (
    <div role="alert" className="rounded-[2px] border-2 border-danger bg-danger-bg p-3 text-sm">
      {warnings.map((warning) => (
        <div key={warning.code} className="mb-2">
          <p className="font-display font-bold uppercase text-danger">{warning.message}</p>
          <p className="leading-relaxed text-foreground">{warning.detail}</p>
        </div>
      ))}
      <p className="font-medium text-foreground">Jangan bongkar sendiri.</p>
    </div>
  );
}

export function ChatSystemMessage({ children }: { children: ReactNode }) {
  return <p className="text-center text-xs leading-relaxed text-muted">{children}</p>;
}

export function ChatTypingIndicator() {
  return (
    <p role="status" className="animate-pulse text-xs text-muted motion-reduce:animate-none">
      RideCare sedang menulis...
    </p>
  );
}
