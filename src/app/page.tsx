import Image from "next/image";
import Link from "next/link";

import { HomeTipsPanel } from "@/components/home/home-samples-panel";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChevronRightIcon,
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
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-magenta/10 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-text">
              Servis motor tanpa tebak-tebakan
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Servis lebih paham, biaya lebih aman.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Ceritakan keluhanmu, dapatkan dugaan awal beserta tingkat
              urgensinya, lalu bawa pesan siap kirim ke mekanik.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/keluhan"
                className={buttonVariants({
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Mulai cek keluhan
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/checklist"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Lihat Siap Bengkel
                <ChevronRightIcon className="size-4" />
              </Link>
            </div>

            <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted">
              <ShieldIcon className="mt-0.5 size-4 shrink-0 text-accent-text" />
              Hasil awal, bukan diagnosis pasti. Pemeriksaan akhir tetap
              dilakukan oleh teknisi atau bengkel.
            </p>
          </div>

          <div className="flex flex-col items-center lg:items-start">
            <Image
              src="/images/logo.png"
              alt="Logo RideCare: sepeda motor di dalam roda gigi ungu dan magenta"
              width={480}
              height={480}
              priority
              className="h-40 w-40 sm:h-56 sm:w-56"
            />
            <Card className="mt-6 w-full max-w-sm">
              <div className="flex items-start gap-3 p-5">
                <GaugeIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
                <div className="min-w-0">
                  <h2 className="text-base font-bold leading-snug">
                    Dugaan awal
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Hasil ini hanya perkiraan awal berdasarkan keluhanmu, beserta
                    tingkat urgensinya. Bukan diagnosis pasti.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="ticks" aria-hidden="true" />
      </div>

      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold tracking-tight">
          Mau mulai dari mana?
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routeCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link key={item.href} href={item.href} className="group">
                <Card className="h-full transition-all hover:-translate-y-0.5 hover:border-accent/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-10 place-items-center rounded-lg bg-magenta/10 text-accent-text">
                        <Icon className="size-5" />
                      </span>
                      {index === 0 ? (
                        <Badge variant="accent">Paling populer</Badge>
                      ) : null}
                    </div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent-text">
                      {item.cta}
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
        <HomeTipsPanel />
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <GaugeIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <p className="text-sm leading-relaxed text-muted">
              RideCare tidak menampilkan estimasi harga. Mintalah rincian biaya
              jasa dan sparepart dari mekanik sebelum pekerjaan dimulai.
            </p>
          </div>
          <Link
            href="/checklist"
            className={buttonVariants({
              variant: "secondary",
              size: "sm",
              className: "shrink-0",
            })}
          >
            Lihat checklist
          </Link>
        </div>
      </section>
    </>
  );
}
