import Link from "next/link";

import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink bg-surface">
      <div className="mx-auto flex w-full max-w-5xl lg:max-w-none lg:px-16 flex-col gap-1 px-4 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {SITE.name}. Dibuat untuk pemilik motor di Indonesia.</p>
        <Link
          href="/tentang"
          className="inline-flex min-h-11 items-center font-semibold text-accent-text underline decoration-2 underline-offset-4 transition-colors hover:text-magenta-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Tentang
        </Link>
      </div>
    </footer>
  );
}
