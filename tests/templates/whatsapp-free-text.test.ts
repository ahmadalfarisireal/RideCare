import { describe, expect, it } from "vitest";

import { buildMechanicMessage, buildMechanicMessageFromResult } from "@/lib/templates/whatsapp";
import { analyze } from "@/lib/complaint-engine";

describe("Pesan WhatsApp dengan cerita asli", () => {
  it("menampilkan cerita asli lalu ringkasan pilihan gejala", () => {
    const message = buildMechanicMessage({
      motorcycleType: "matik",
      complaint: "rem berbunyi",
      originalText: "Motor brebet, rem juga berbunyi.",
      componentsToCheck: ["Rem"],
      urgency: "jangan_dikendarai",
      safetyLocked: true,
    });

    expect(message).toContain("Keluhan (cerita asli):");
    expect(message).toContain("- Motor brebet, rem juga berbunyi.");
    expect(message).toContain("Ringkasan pilihan gejala:");
    expect(message).toContain("- rem berbunyi");
    expect(message).not.toMatch(/\bRp\b|\d+\s?ribu|\d+\s?juta|estimasi\s+\d/i);
  });

  it("memakai format lama saat tidak ada cerita asli", () => {
    const message = buildMechanicMessage({
      motorcycleType: "bebek",
      complaint: "Motor susah hidup pagi",
      componentsToCheck: ["Aki"],
      urgency: "perlu_segera_diperiksa",
    });

    expect(message).toContain("Keluhan:");
    expect(message).not.toContain("Keluhan (cerita asli):");
    expect(message).toContain("- Motor susah hidup pagi");
  });

  it("membuat pesan dari result dan teks bebas", () => {
    const result = analyze({
      complaint: "rem berbunyi",
      motorcycleType: "matik",
      answers: { unusualSound: true },
    });

    const message = buildMechanicMessageFromResult("matik", "rem berbunyi", result, "Motor brebet");

    expect(message).toContain("Keluhan (cerita asli):");
    expect(message).toContain("- Motor brebet");
    expect(message).toContain("Ringkasan pilihan gejala:");
    expect(message).toContain("- rem berbunyi");
  });
});
