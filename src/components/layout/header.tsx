"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";
import { HEADER_NAV_LINKS } from "@/lib/constants";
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
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto w-full max-w-5xl px-3 pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 pb-3">
          <Logo className="shrink-0" />
          <Link
            href="/keluhan"
            className={buttonVariants({
              size: "sm",
              className: "shrink-0",
            })}
          >
            Mulai cek keluhan
          </Link>
        </div>

        <nav aria-label="Menu utama" className="hidden pb-3 sm:block">
          <ul className="flex items-center gap-1 overflow-x-auto">
            {HEADER_NAV_LINKS.map((item) => {
              const active = isTabActive(item.href, pathname);
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-3 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4 sm:text-sm",
                      active
                        ? "bg-accent text-accent-ink"
                        : "text-muted hover:bg-surface-2 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
