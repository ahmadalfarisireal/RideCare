import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Berkas yang dipindai sengaja dibatasi pada berkas Tahap 1.
 * Tambahkan berkas di sini saat tahap restyle berikutnya dikerjakan.
 */
const STAGE_ONE_FILES = [
  "src/app/globals.css",
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/components/layout/header.tsx",
  "src/components/layout/bottom-nav.tsx",
  "src/components/layout/footer.tsx",
  "src/components/home/home-samples-panel.tsx",
  "src/components/ui/logo.tsx",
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

describe("Pengaman tampilan Tahap 1", () => {
  it.each(STAGE_ONE_FILES)("%s bebas pola visual terlarang", (path) => {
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
