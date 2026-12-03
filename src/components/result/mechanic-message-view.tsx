"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { analyze, type AnalysisInput } from "@/lib/complaint-engine";
import { loadComplaintInput } from "@/lib/storage/complaint-session";
import {
  buildMechanicMessageFromResult,
  buildWhatsAppLink,
} from "@/lib/templates/whatsapp";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

export function MechanicMessageView() {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "ready" | "empty">("loading");
  const [input, setInput] = useState<AnalysisInput | null>(null);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");

  useEffect(() => {
    const stored = loadComplaintInput();
    queueMicrotask(() => {
      if (!stored) {
        setStatus("empty");
        return;
      }
      setInput({
        complaint: stored.complaint,
        motorcycleType: stored.motorcycleType,
        answers: stored.answers ?? {},
      });
      setStatus("ready");
    });
  }, []);

  useEffect(() => {
    if (status === "empty") {
      router.replace("/keluhan");
    }
  }, [status, router]);

  const message = useMemo(() => {
    if (!input) return "";
    const result = analyze(input);
    return buildMechanicMessageFromResult(input.motorcycleType, input.complaint, result);
  }, [input]);

  if (status === "loading" || status === "empty" || !input) {
    return (
      <div className="page-shell mx-auto w-full max-w-2xl space-y-4 px-4 py-8 sm:px-6">
        <div className="border-2 border-ink bg-surface p-5">
          <p className="text-sm text-muted">Memuat pesan untuk mekanik…</p>
        </div>
      </div>
    );
  }

  const waLink = buildWhatsAppLink(message);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied("idle"), 2500);
  };

  return (
    <div className="page-shell mx-auto w-full max-w-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className="border-b-2 border-ink pb-2">
        <Link
          href="/hasil"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeftIcon className="size-4" />
          Kembali ke hasil
        </Link>
      </div>

      <section className="border-2 border-ink bg-surface shadow-note">
        <div className="border-b-2 border-dashed border-ink px-4 py-3">
          <h1 className="font-display text-2xl font-bold uppercase text-ink">
            Pesan untuk mekanik
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Salin pesan ini dan kirim ke mekanik lewat WhatsApp. Periksa kembali isi pesan sebelum
            dikirim.
          </p>
        </div>
        <div className="space-y-4 p-4">
          <label htmlFor="mechanic-message" className="sr-only">
            Teks pesan untuk mekanik
          </label>
          <textarea
            id="mechanic-message"
            readOnly
            value={message}
            rows={18}
            className="w-full resize-y rounded-[2px] border-2 border-ink bg-paper p-4 font-mono text-sm leading-7 text-foreground shadow-note focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] border-2 border-ink bg-accent px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {copied === "ok"
                ? "Pesan disalin"
                : copied === "fail"
                  ? "Gagal menyalin"
                  : "Salin pesan"}
            </button>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] border-2 border-ink bg-surface px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Buka WhatsApp
              <ArrowRightIcon className="size-4" />
            </a>
          </div>
          <p className="border-l-4 border-line pl-3 text-xs leading-relaxed text-muted">
            Tombol WhatsApp membuka wa.me tanpa nomor tujuan. Pesan tidak mengandung perkiraan
            harga.
          </p>
        </div>
      </section>
    </div>
  );
}
