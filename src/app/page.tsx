import Image from "next/image";
import Link from "next/link";

import { HomeTipsPanel } from "@/components/home/home-samples-panel";
import {
  BookOpenIcon,
  GaugeIcon,
  ShieldIcon,
  WrenchIcon,
} from "@/components/ui/icons";

const routeCards = [
  {
    href: "/keluhan",
    title: "Cek keluhan",
    description:
      "Ceritakan gejalanya. Dapat dugaan awal, urgensi, dan pesan untuk mekanik.",
    cta: "Mulai",
    icon: GaugeIcon,
  },
  {
    href: "/kamus",
    title: "Kamus bengkel",
    description: "Istilah dijelaskan dengan analogi sehari-hari.",
    cta: "Buka",
    icon: BookOpenIcon,
  },
  {
    href: "/tutorial",
    title: "Tutorial",
    description: "Perawatan dasar dengan alasan di setiap langkah.",
    cta: "Buka",
    icon: WrenchIcon,
  },
  {
    href: "/checklist",
    title: "Siap Bengkel",
    description:
      "Hal yang perlu kamu tanyakan sebelum menyetujui servis.",
    cta: "Buka",
    icon: ShieldIcon,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="border-b-2 border-ink bg-surface">
        <div className="mx-auto w-full max-w-5xl lg:max-w-none lg:px-16 px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:py-12">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
            <Image
              src="/images/logo.png"
              alt="Logo RideCare: sepeda motor di dalam roda gigi ungu dan magenta"
              width={480}
              height={480}
              priority
              className="h-32 w-32 sm:h-40 sm:w-40 lg:col-start-2 lg:row-start-1 lg:h-[28rem] lg:w-[28rem] xl:mr-24 2xl:h-[32rem] 2xl:w-[32rem]"
            />
            <div className="lg:col-start-1 lg:row-start-1">
            <p className="mt-6 lg:mt-0 inline-flex -rotate-1 border-2 border-ink bg-magenta px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-surface">
              Servis motor tanpa tebak-tebakan
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-[0.01em] text-ink sm:text-6xl xl:text-8xl">
              Servis lebih paham, biaya lebih aman.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg xl:max-w-2xl xl:text-2xl">
              Ceritakan keluhanmu, dapatkan dugaan awal beserta tingkat
              urgensinya, lalu bawa pesan siap kirim ke mekanik.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/keluhan"
                className="inline-flex min-h-12 items-center justify-center border-2 border-ink bg-accent px-6 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Mulai cek keluhan
              </Link>
              <Link
                href="/checklist"
                className="inline-flex min-h-12 items-center justify-center rounded-[2px] border-b-2 border-ink px-1 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-text transition-colors hover:text-magenta-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Lihat Siap Bengkel
              </Link>
            </div>

            <p className="mt-6 flex max-w-xl items-start gap-2 border-l-4 border-magenta-text pl-3 text-sm leading-relaxed text-muted">
              <ShieldIcon className="mt-0.5 size-4 shrink-0 text-magenta-text" />
              Hasil awal, bukan diagnosis pasti. Pemeriksaan akhir tetap
              dilakukan oleh teknisi atau bengkel.
            </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl lg:max-w-none lg:px-16 px-4 sm:px-6">
        <div className="ticks" aria-hidden="true" />
      </div>

      <section className="mx-auto w-full max-w-5xl lg:max-w-none lg:px-16 px-4 py-12 sm:px-6 sm:py-16 lg:py-8">
        <h2 className="border-b-2 border-ink pb-3 font-display text-2xl font-bold tracking-[0.01em] text-ink sm:text-3xl">
          Mau mulai dari mana?
        </h2>
        <div className="mt-6 space-y-4 lg:grid lg:grid-cols-4 lg:gap-4 lg:space-y-0">
          {routeCards.map((item, index) => {
            const Icon = item.icon;
            const number = String(index + 1).padStart(2, "0");

            if (index === 0) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block border-2 border-ink bg-surface p-5 shadow-note-lg transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-semibold tracking-[0.14em] text-magenta-text"
                    >
                      {number}
                    </span>
                    <Icon className="size-5 text-accent-text" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex border-b-2 border-magenta-text font-mono text-xs font-bold uppercase tracking-[0.12em] text-magenta-text">
                    {item.cta}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group grid grid-cols-[auto_1fr] gap-3 rounded-[2px] border-b-2 border-border px-1 py-4 lg:content-start lg:border-2 lg:border-ink lg:bg-surface lg:p-4 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm font-semibold text-muted"
                >
                  {number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold leading-tight text-ink lg:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted lg:text-lg">
                    {item.description}
                  </p>
                  <span className="mt-2 inline-block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent-text">
                    {item.cta}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <HomeTipsPanel />
      </section>

      <section className="mx-auto w-full max-w-5xl lg:max-w-none lg:px-16 px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 border-2 border-ink bg-surface-2 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <GaugeIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <p className="text-sm leading-relaxed text-muted">
              RideCare tidak menampilkan estimasi harga. Mintalah rincian biaya
              jasa dan sparepart dari mekanik sebelum pekerjaan dimulai.
            </p>
          </div>
          <Link
            href="/checklist"
            className="inline-flex min-h-11 shrink-0 items-center justify-center border-2 border-ink bg-surface px-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Lihat checklist
          </Link>
        </div>
      </section>
    </>
  );
}
