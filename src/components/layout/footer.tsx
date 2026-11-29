import Link from "next/link";

import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {SITE.name}. Dibuat untuk pemilik motor di Indonesia.</p>
        <Link
          href="/tentang"
          className="font-semibold text-accent-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Tentang
        </Link>
      </div>
    </footer>
  );
}
