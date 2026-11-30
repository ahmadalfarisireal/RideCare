import { readdirSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GlossaryCard } from "@/components/glossary/glossary-card";
import { GlossaryDetail } from "@/components/glossary/glossary-detail";
import { GlossaryImage } from "@/components/glossary/glossary-image";
import { GLOSSARY_IMAGES, getGlossaryImage } from "@/data/glossary-images";
import { glossaryTerms } from "@/data/glossary";
import {
  focusGlossaryImageTrigger,
  glossaryImageKeyAction,
} from "@/lib/glossary/image-dialog";

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/kamus");

function imageStemsOnDisk(): string[] {
  return readdirSync(IMAGE_DIR)
    .filter((name) => name.endsWith(".webp"))
    .map((name) => name.replace(/\.webp$/, ""))
    .sort();
}

function findTerm(id: string) {
  const term = glossaryTerms.find((item) => item.id === id);
  expect(term, `istilah kamus tidak ditemukan: ${id}`).toBeDefined();
  return term!;
}

describe("pemetaan gambar kamus", () => {
  it("setiap file di public/images/kamus punya entri kamus, dan sebaliknya", () => {
    const files = imageStemsOnDisk();
    const mapped = Object.values(GLOSSARY_IMAGES)
      .map((info) => info.file)
      .sort();

    expect(files).toEqual(mapped);
    expect(files).toHaveLength(28);

    for (const id of Object.keys(GLOSSARY_IMAGES)) {
      expect(
        glossaryTerms.some((term) => term.id === id),
        `file gambar tanpa entri kamus: ${id}`,
      ).toBe(true);
    }
  });

  it("memetakan nama file yang tidak identik dengan id entri secara eksplisit", () => {
    expect(GLOSSARY_IMAGES["ban-dan-tekanan-angin"].file).toBe("ban");
    expect(findTerm("ban-dan-tekanan-angin").term).toBe("Ban dan tekanan angin");

    expect(GLOSSARY_IMAGES.aki.file).toBe("aki");
    expect(findTerm("aki").term).toBe("Aki dan sistem pengisian");
    expect(GLOSSARY_IMAGES["sistem-charging"].file).toBe("sistem-charging");
    expect(findTerm("sistem-charging").term).toBe("Sistem charging");
  });

  it("hanya entri dengan gambar yang menghasilkan src", () => {
    expect(getGlossaryImage("busi")?.src).toBe("/images/kamus/busi.webp");
    expect(getGlossaryImage("ban-dan-tekanan-angin")?.src).toBe(
      "/images/kamus/ban.webp",
    );
    expect(getGlossaryImage("servis-rutin")).toBeNull();
    expect(getGlossaryImage("tune-up")).toBeNull();
    expect(getGlossaryImage("v-belt")?.src).toBe("/images/kamus/v-belt.webp");
    expect(getGlossaryImage("shock-absorber")?.src).toBe(
      "/images/kamus/shock-absorber.webp",
    );
  });
});

describe("GlossaryImage", () => {
  it("merender gambar dengan alt dan lazy loading", () => {
    const html = renderToStaticMarkup(<GlossaryImage term={findTerm("busi")} />);

    expect(html).toContain('alt="Ilustrasi Busi"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain("object-contain");
    expect(html).toContain("aspect-[7/2]");
    expect(html).toContain("Perbesar ilustrasi Busi");
    expect(html).toMatch(/busi\.webp/);
  });

  it("tidak merender apa pun bila entri tidak punya gambar", () => {
    const html = renderToStaticMarkup(
      <GlossaryImage term={findTerm("servis-rutin")} />,
    );

    expect(html).toBe("");
  });

  it("kartu dan halaman detail tidak menyisakan ruang untuk entri tanpa gambar", () => {
    const servis = findTerm("servis-rutin");
    const cardHtml = renderToStaticMarkup(<GlossaryCard term={servis} />);
    const detailHtml = renderToStaticMarkup(<GlossaryDetail term={servis} />);

    expect(cardHtml).not.toContain("<img");
    expect(cardHtml).not.toContain("/images/kamus/");
    expect(detailHtml).not.toContain("<img");
    expect(detailHtml).not.toContain("/images/kamus/");
  });

  it("menampilkan gambar di bagian atas halaman detail", () => {
    const busi = findTerm("busi");
    const html = renderToStaticMarkup(<GlossaryDetail term={busi} />);
    const imageIndex = html.indexOf('alt="Ilustrasi Busi"');
    const headingIndex = html.indexOf("<h1");

    expect(imageIndex).toBeGreaterThan(-1);
    expect(headingIndex).toBeGreaterThan(imageIndex);
    expect(html).toContain('href="/kamus/filter-udara"');
    expect(html).toContain('href="/kamus/aki"');
  });
});

describe("keyboard dialog gambar kamus", () => {
  it("membuka dengan Enter atau Spasi", () => {
    expect(glossaryImageKeyAction("Enter")).toBe("open");
    expect(glossaryImageKeyAction(" ")).toBe("open");
    expect(glossaryImageKeyAction("Spacebar")).toBe("open");
  });

  it("menutup dengan Esc", () => {
    expect(glossaryImageKeyAction("Escape")).toBe("close");
    expect(glossaryImageKeyAction("Tab")).toBeNull();
  });

  it("mengembalikan fokus ke gambar setelah dialog ditutup", () => {
    const focused: string[] = [];
    focusGlossaryImageTrigger({ focus: () => focused.push("gambar") });

    expect(focused).toEqual(["gambar"]);
    expect(() => focusGlossaryImageTrigger(null)).not.toThrow();
  });
});
