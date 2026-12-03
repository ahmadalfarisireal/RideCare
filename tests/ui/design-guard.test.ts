import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Berkas yang dipindai sengaja dibatasi pada berkas yang sudah direstyle.
 * Tambahkan berkas di sini saat tahap restyle berikutnya dikerjakan.
 */
const RESTYLED_FILES = [
  // Tahap 1
  "src/app/globals.css",
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/components/layout/header.tsx",
  "src/components/layout/bottom-nav.tsx",
  "src/components/layout/footer.tsx",
  "src/components/home/home-samples-panel.tsx",
  "src/components/ui/logo.tsx",
  // Tahap 2: /keluhan
  "src/app/keluhan/page.tsx",
  "src/components/keluhan/keluhan-mode.tsx",
  "src/components/keluhan/story-complaint-form.tsx",
  "src/components/keluhan/chat-bubble.tsx",
  "src/components/keluhan/story-result.tsx",
  "src/components/forms/conversation-flow.tsx",
  // Tahap 2: /hasil
  "src/components/result/result-view.tsx",
  "src/components/result/cause-card.tsx",
  "src/components/result/urgency-gauge.tsx",
  "src/components/result/checklist-view.tsx",
  "src/components/result/danger-banner.tsx",
  "src/components/result/safety-alert.tsx",
  "src/components/result/mechanic-questions.tsx",
  "src/components/result/whatsapp-panel.tsx",
  // Tahap 2: komponen bersama yang ikut direstyle
  "src/components/ui/badge.tsx",
  "src/components/ui/copy-button.tsx",
  "src/components/layout/disclaimer-banner.tsx",
  // Tahap 3: /pesan-mekanik
  "src/app/pesan-mekanik/page.tsx",
  "src/components/result/mechanic-message-view.tsx",
  // Tahap 3: /checklist
  "src/app/checklist/page.tsx",
  "src/components/result/checklist-page-view.tsx",
  "src/components/result/checklist-group-list.tsx",
  "src/components/result/phrase-list.tsx",
  // Tahap 3: /kamus
  "src/app/kamus/page.tsx",
  "src/app/kamus/[id]/page.tsx",
  "src/components/glossary/glossary-view.tsx",
  "src/components/glossary/glossary-card.tsx",
  "src/components/glossary/glossary-detail.tsx",
  "src/components/glossary/glossary-term-details.tsx",
  "src/components/glossary/glossary-image.tsx",
  "src/components/ui/input.tsx",
  // Tahap 3: /tutorial
  "src/app/tutorial/page.tsx",
  "src/app/tutorial/[slug]/page.tsx",
  "src/components/tutorial/tutorial-card.tsx",
  "src/components/tutorial/tutorial-detail.tsx",
  // Tahap 3: /tentang
  "src/app/tentang/page.tsx",
] as const;

const FORBIDDEN_CLASSES = [
  "bg-gradient",
  "backdrop-blur",
  "shadow-lg",
  "shadow-xl",
  "rounded-2xl",
] as const;

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function read(path: string) {
  return readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
}

describe("Pengaman tampilan tahap restyle", () => {
  it.each(RESTYLED_FILES)("%s bebas pola visual terlarang", (path) => {
    const source = read(path);

    for (const forbidden of FORBIDDEN_CLASSES) {
      expect(source, `${path} memakai ${forbidden}`).not.toContain(forbidden);
    }

    expect(source, `${path} memakai emoji`).not.toMatch(EMOJI);
    expect(source, `${path} memakai panah teks`).not.toContain("→");
  });

  it("globals.css memakai palet baru tanpa tema lama", () => {
    const css = read("src/app/globals.css");

    expect(css).not.toContain("#F7F3F8");
    expect(css).not.toContain("prefers-color-scheme");
    expect(css).not.toContain("data-theme");
    expect(css).toContain("--paper: #F6F0E4;");
    expect(css).toContain("--magenta: #D50A70;");
  });

  it("hero gambar motor dan hotspot sudah dibatalkan", () => {
    const page = read("src/app/page.tsx");

    expect(page).not.toContain("HeroBike");
    expect(page).not.toContain("hotspot");
    expect(page).not.toContain("/preview");
    expect(
      existsSync(
        new URL(
          "../../src/components/home/hero-bike-art.tsx",
          import.meta.url,
        ),
      ),
    ).toBe(false);
    expect(
      existsSync(new URL("../../src/app/preview", import.meta.url)),
    ).toBe(false);
  });
});
