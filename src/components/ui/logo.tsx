import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="RideCare — Beranda"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.02em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="-rotate-2 border-2 border-ink bg-accent px-1.5 py-0.5 text-base font-black leading-none text-accent-ink"
      >
        R
      </span>
      <span>RideCare</span>
    </Link>
  );
}
