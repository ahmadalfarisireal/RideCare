"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { DisclaimerBanner } from "@/components/layout/disclaimer-banner";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { ChecklistGroupList } from "@/components/result/checklist-group-list";
import { PhraseList } from "@/components/result/phrase-list";
import { ANTI_RIPOFF_CHECKLIST } from "@/lib/complaint-engine/templates";
import { analyze } from "@/lib/complaint-engine";
import { loadComplaintInput } from "@/lib/storage/complaint-session";

export function ChecklistPageView() {
  const [status, setStatus] = useState<"loading" | "ready">("loading");
  const [items, setItems] = useState<string[]>(ANTI_RIPOFF_CHECKLIST);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    const stored = loadComplaintInput();
    queueMicrotask(() => {
      if (!stored) {
        setStatus("ready");
        return;
      }

      const result = analyze({
        complaint: stored.complaint,
        motorcycleType: stored.motorcycleType,
        answers: stored.answers ?? {},
      });
      setItems(result.checklist?.length ? result.checklist : ANTI_RIPOFF_CHECKLIST);
      setHasSession(true);
      setStatus("ready");
    });
  }, []);

  const content = useMemo(() => (items.length ? items : ANTI_RIPOFF_CHECKLIST), [items]);

  if (status === "loading") {
    return (
      <div className="page-shell mx-auto w-full max-w-2xl space-y-4 px-4 py-8 sm:px-6">
        <div className="border-2 border-ink bg-surface p-5">
          <p className="text-sm text-muted">Memuat checklist…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell mx-auto w-full max-w-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className="border-b-2 border-ink pb-2">
        <Link
          href={hasSession ? "/hasil" : "/"}
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeftIcon className="size-4" />
          {hasSession ? "Kembali ke hasil" : "Kembali ke beranda"}
        </Link>
      </div>

      <div className="page-hero space-y-2">
        <h1 className="font-display text-3xl font-bold uppercase text-ink">
          Siap Bengkel
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Centang yang sudah kamu siapkan. Tujuannya satu: kamu mengerti apa yang dikerjakan dan
          kamu yang memutuskan. {hasSession ? "" : "Ini checklist umum untuk semua keluhan."}
        </p>
      </div>

      <ChecklistGroupList key={content.join("|")} items={content} />

      <div className="rounded-[2px] border-2 border-dashed border-ink bg-surface p-4">
        <p className="text-sm leading-relaxed text-foreground">
          Catatan: minta estimasi biaya jasa dan sparepart dari mekanik secara tertulis sebelum
          pekerjaan dimulai. RideCare tidak menampilkan perkiraan harga.
        </p>
      </div>

      <PhraseList />

      <DisclaimerBanner />

      {hasSession ? (
        <Link
          href="/pesan-mekanik"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] border-2 border-ink bg-accent px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
        >
          Buat pesan untuk mekanik
          <ArrowRightIcon className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
