"use client";

import { useState } from "react";

import { CheckIcon } from "@/components/ui/icons";
import { groupChecklistItems } from "@/data/ui/checklist-ui";
import { cn } from "@/lib/utils";

export function ChecklistGroupList({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const groups = groupChecklistItems(items);
  const total = items.length;
  const completed = checked.filter(Boolean).length;

  const toggleItem = (index: number) => {
    setChecked((current) =>
      current.map((value, position) => (position === index ? !value : value)),
    );
  };

  const resetProgress = () => {
    setChecked(items.map(() => false));
  };

  return (
    <div className="space-y-4">
      <section className="border-2 border-ink bg-surface shadow-note">
        <div className="flex flex-row items-center justify-between gap-3 border-b-2 border-dashed border-ink px-4 py-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              Siap {completed} dari {total}
            </h2>
            <p className="mt-1 text-sm text-muted" aria-live="polite">
              Centang yang sudah kamu siapkan sebelum ke bengkel.
            </p>
          </div>
          <button
            type="button"
            onClick={resetProgress}
            className="min-h-11 shrink-0 rounded-[2px] border-2 border-ink bg-surface px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Ulangi
          </button>
        </div>
        <div className="p-4">
          <div
            className="h-3 border-2 border-ink bg-surface-2"
            role="progressbar"
            aria-label="Progres Siap Bengkel"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={completed}
          >
            <div
              className="h-full bg-accent transition-all"
              style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.title} className="border-2 border-ink bg-surface">
          <h3 className="border-b-2 border-ink bg-surface-2 px-4 py-3 font-display text-xl font-bold text-ink">
            {group.title}
          </h3>
          <div className="px-4">
            {group.items.length === 0 ? (
              <p className="py-4 text-sm text-muted">Belum ada item pada kelompok ini.</p>
            ) : (
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item.index}
                    className="border-b-2 border-dashed border-line last:border-b-0"
                  >
                    <label
                      className={cn(
                        "flex cursor-pointer gap-3 rounded-[2px] p-3 transition-colors",
                        checked[item.index] ? "bg-surface-2" : "hover:bg-surface-2",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked[item.index]}
                        onChange={() => toggleItem(item.index)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[2px] border-2 border-ink transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface",
                          checked[item.index] ? "bg-accent" : "bg-surface",
                        )}
                      >
                        {checked[item.index] ? (
                          <CheckIcon className="size-4 text-accent-ink" />
                        ) : null}
                      </span>
                      <span className="space-y-1">
                        <span
                          className={cn(
                            "block text-sm leading-relaxed",
                            checked[item.index] ? "text-muted line-through" : "text-foreground",
                          )}
                        >
                          {item.text}
                        </span>
                        <span className="block text-xs leading-relaxed text-muted">
                          Kenapa: {item.reason}
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
