import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  Public_Sans,
  Saira_Condensed,
} from "next/font/google";
import type { ReactNode } from "react";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SITE } from "@/lib/constants";

import "./globals.css";

const display = Saira_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-saira-condensed",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "servis motor",
    "keluhan motor",
    "bengkel motor",
    "perawatan motor",
    "RideCare",
  ],
};

export const viewport: Viewport = {
  themeColor: "#F6F0E4",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`h-full ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="flex min-h-full flex-col bg-background pb-16 font-sans text-foreground antialiased sm:pb-0">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:border-2 focus:border-ink focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Lewati ke konten
        </a>
        <Header />
        <main id="konten" className="page-enter flex-1">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
