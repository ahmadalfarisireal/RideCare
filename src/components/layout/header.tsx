"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/ui/logo";
import { PRIMARY_TABS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function isTabActive(href: string, pathname: string | null): boolean {
  if (!pathname) return false;
  if (href === "/keluhan") {
    return ["/keluhan", "/hasil", "/pesan-mekanik"].includes(pathname);
  }
  if (href === "/tutorial") {
    return pathname === "/tutorial" || pathname.startsWith("/tutorial/");
  }
  return pathname === href;
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-background">
      <div className="mx-auto w-full max-w-5xl lg:max-w-none lg:px-16 px-3 pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 pb-2">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden border-l-2 border-border pl-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:inline">
              {SITE.tagline}
            </span>
            <Link
              href="/tentang"
              className="inline-flex min-h-11 items-center rounded-[2px] border-2 border-transparent px-2 font-display text-sm font-bold uppercase tracking-[0.06em] text-muted transition-colors hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Tentang
            </Link>
          </div>
        </div>

        <nav
          aria-label="Menu utama"
          className="hidden grid-cols-4 gap-0 border-t-2 border-ink sm:grid"
        >
          {PRIMARY_TABS.map((tab) => {
            const active = isTabActive(tab.href, pathname);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "min-h-11 min-w-0 border-b-4 px-1 pb-2 pt-2 text-center font-display text-[13px] font-bold uppercase leading-none tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-base",
                  active
                    ? "border-magenta-strong text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
