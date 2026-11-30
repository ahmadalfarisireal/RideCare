import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { FreeTextStep } from "@/components/forms/free-text-step";
import { MAX_FREE_TEXT_LENGTH } from "@/lib/complaint-engine";

function renderFreeTextStep(value: string) {
  return renderToStaticMarkup(
    <FreeTextStep
      value={value}
      onChange={() => {}}
      onContinue={() => {}}
      onSkip={() => {}}
      onDirectSubmit={() => {}}
    />,
  );
}

describe("FreeTextStep", () => {
  it("menampilkan kolom, bantuan, penghitung, dan tombol", () => {
    const html = renderFreeTextStep("");

    expect(html).toContain("Ceritakan dengan kata-katamu sendiri");
    expect(html).toContain(`maxLength="${MAX_FREE_TEXT_LENGTH}"`);
    expect(html).toContain("0/300");
    expect(html).toContain(
      "Hanya tersimpan di browser-mu, tidak dikirim ke mana pun. Jangan tulis nomor telepon atau plat nomor.",
    );
    expect(html).toContain("Lanjut pilih gejala");
    expect(html).toContain("Lewati");
    expect(html).toContain("Lihat hasil dari ceritaku");
  });

  it("menandai tombol hasil tidak aktif untuk teks yang lebih pendek dari 10 karakter", () => {
    const html = renderFreeTextStep("abc");

    expect(html).toContain("Lihat hasil dari ceritaku");
    expect(html).toContain('disabled="">');
  });

  it("mengaktifkan tombol hasil untuk teks dengan minimal 10 karakter", () => {
    const html = renderFreeTextStep("1234567890");

    expect(html).toContain("Lihat hasil dari ceritaku");
    expect(html).not.toContain('disabled="">');
  });
});
