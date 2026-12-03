import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { DisclaimerBanner } from "@/components/layout/disclaimer-banner";
import { Badge } from "@/components/ui/badge";
import { CheckIcon, ShieldIcon } from "@/components/ui/icons";
import {
  SAFETY_CATEGORIES,
  SAFETY_CATEGORIES_TEXT,
  SITE,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang dan keselamatan",
};

const HOW_TO_STEPS = [
  {
    title: "Pilih jenis motor",
    description: "Pilih bebek, matik, atau sport agar pertanyaan sesuai.",
    href: "/keluhan",
  },
  {
    title: "Ceritakan keluhan",
    description:
      "Tulis keluhan dengan bahasa sehari-hari, lalu jawab pertanyaan pendamping.",
    href: "/keluhan",
  },
  {
    title: "Baca hasil awal",
    description:
      "Lihat ringkasan, kemungkinan penyebab, dan tingkat urgensi. Hasil ini bukan diagnosis pasti.",
    href: "/hasil",
  },
  {
    title: "Bawa checklist dan pesan ke mekanik",
    description:
      "Gunakan daftar Siap Bengkel dan pesan siap salin untuk mekanik.",
    href: "/checklist",
  },
] as const;

export default function TentangPage() {
  return (
    <div className="page-shell mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-2 border-ink bg-surface-2 p-5 shadow-note-lg sm:p-8">
        <Image
          src="/images/logo.png"
          alt="Logo RideCare: sepeda motor di dalam roda gigi ungu dan magenta"
          width={480}
          height={480}
          priority
          className="h-36 w-36 sm:h-48 sm:w-48"
        />
        <Badge variant="accent" className="mt-6">
          Tentang
        </Badge>
        <h1 className="mt-5 font-display text-4xl font-bold uppercase text-ink">
          {SITE.name}
        </h1>
        <p className="mt-4 text-base font-medium text-foreground">
          {SITE.tagline}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {SITE.description}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          RideCare memakai mesin aturan (rule-based): keluhan dan jawaban kamu
          dicocokkan dengan aturan yang sudah disiapkan untuk menghasilkan
          kemungkinan pemeriksaan awal. Hasil ini bukan diagnosis pasti. RideCare
          gratis, bisa dipakai tanpa login, dan tidak memakai AI berbayar.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          RideCare saat ini fokus pada motor berbahan bakar bensin.
        </p>

        <DisclaimerBanner className="mt-10" />

        <div className="mt-10 grid gap-5">
          <section className="border-2 border-ink bg-ink text-surface shadow-note">
            <div className="caution-tape h-3" aria-hidden="true" />
            <div className="p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-[2px] border-2 border-surface">
                  <ShieldIcon className="size-5 text-warning-bg" />
                </span>
                <h2 className="font-display text-xl font-bold uppercase text-surface">
                  Keselamatan di atas segalanya
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-surface">
                Untuk {SAFETY_CATEGORIES_TEXT}, RideCare selalu mengarahkan kamu
                ke bengkel atau teknisi kompeten. Tidak ada saran bongkar sendiri
                untuk kategori ini.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {SAFETY_CATEGORIES.map((category) => (
                  <li
                    key={category}
                    className="flex items-center gap-2 border-l-4 border-warning-bg pl-3 text-sm text-surface"
                  >
                    <CheckIcon className="size-4 shrink-0 text-warning-bg" />
                    {category}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="relative rotate-[-0.4deg] rounded-[2px] border-2 border-ink bg-surface p-4 shadow-note">
            <span
              className="absolute right-3 top-3 size-2.5 rotate-45 border border-ink bg-magenta"
              aria-hidden="true"
            />
            <h2 className="pr-8 font-display text-xl font-bold text-ink">
              Cara memakai RideCare
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Empat langkah singkat untuk menyiapkan keluhan sebelum ke bengkel.
            </p>
            <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-foreground marker:font-mono marker:font-semibold marker:text-accent-text">
              {HOW_TO_STEPS.map((step) => (
                <li key={step.href + step.title}>
                  <Link
                    href={step.href}
                    className="font-semibold text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {step.title}
                  </Link>{" "}
                  — {step.description}
                </li>
              ))}
            </ol>
          </section>

          <section className="relative rotate-[0.35deg] rounded-[2px] border-2 border-ink bg-surface p-4 shadow-note">
            <span
              className="absolute right-3 top-3 size-2.5 rotate-45 border border-ink bg-magenta"
              aria-hidden="true"
            />
            <h2 className="pr-8 font-display text-xl font-bold text-ink">
              Tanpa estimasi harga
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              RideCare tidak menampilkan perkiraan biaya perbaikan. Mintalah
              estimasi tertulis dari mekanik sebelum pekerjaan dimulai, lalu
              bandingkan dengan nota akhir.
            </p>
          </section>

          <section className="relative rotate-[-0.3deg] rounded-[2px] border-2 border-ink bg-surface p-4 shadow-note">
            <span
              className="absolute right-3 top-3 size-2.5 rotate-45 border border-ink bg-magenta"
              aria-hidden="true"
            />
            <h2 className="pr-8 font-display text-xl font-bold text-ink">
              Gratis dan tanpa akun
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              MVP RideCare dapat dipakai tanpa login. Analisis keluhan memakai
              mesin aturan lokal, bukan AI berbayar. Fitur login, riwayat servis,
              dan jadwal perawatan direncanakan untuk tahap berikutnya.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/keluhan"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[2px] border-2 border-ink bg-accent px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2 sm:w-auto"
          >
            Mulai susun keluhan
          </Link>
          <Link
            href="/pesan-mekanik"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[2px] border-2 border-ink bg-surface px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-ink shadow-note transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2 sm:w-auto"
          >
            Lihat pesan untuk mekanik
          </Link>
        </div>
      </div>
    </div>
  );
}
