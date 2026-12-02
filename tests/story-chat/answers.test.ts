import { describe, expect, it } from "vitest";

import { getStoryChatQuestion } from "@/data/ui/story-chat-questions";
import {
  answersToPhrases,
  buildAnswer,
  buildSafetyText,
  buildStorySessionInput,
  parseFreeTextAnswer,
  shouldThrottleSubmit,
} from "@/lib/story-chat/answers";
import { detectSafetyWarnings } from "@/lib/story-engine";
import { MIN_SUBMIT_INTERVAL_MS } from "@/lib/story-engine/limits";

function question(id: string) {
  const found = getStoryChatQuestion(id);
  if (!found) throw new Error(`Pertanyaan tidak ditemukan: ${id}`);
  return found;
}

function option(questionId: string, optionId: string) {
  const found = question(questionId).options.find((item) => item.id === optionId);
  if (!found) throw new Error(`Opsi tidak ditemukan: ${questionId}/${optionId}`);
  return found;
}

describe("parseFreeTextAnswer", () => {
  it("membaca suhu mesin dari jawaban ketik", () => {
    const engineTemperature = question("engine-temperature");

    expect(
      parseFreeTextAnswer(engineTemperature, "Paling terasa saat mesin dingin").patch
        .engineTemperature,
    ).toBe("dingin");
    expect(
      parseFreeTextAnswer(engineTemperature, "Muncul setelah mesin panas").patch
        .engineTemperature,
    ).toBe("panas");
    expect(
      parseFreeTextAnswer(engineTemperature, "Dingin maupun panas").patch
        .engineTemperature,
    ).toBe("tidak_tahu");
  });

  it("membaca lampu indikator dari jawaban ketik", () => {
    const indicator = question("indicator-light");

    expect(
      parseFreeTextAnswer(indicator, "Lampu indikator menyala").patch.indicatorLight,
    ).toBe(true);
    expect(
      parseFreeTextAnswer(indicator, "Tidak ada lampu indikator").patch.indicatorLight,
    ).toBe(false);
    expect(
      parseFreeTextAnswer(indicator, "Aku belum tahu").patch.indicatorLight,
    ).toBe("tidak_tahu");
  });

  it("membaca bunyi, asap, bau, dan kebocoran dari jawaban ketik", () => {
    const signs = question("other-signs");
    const answer = parseFreeTextAnswer(
      signs,
      "Ada bunyi kasar, asap putih, bau gosong, dan oli bocor",
    );

    expect(answer.patch.unusualSound).toBe(true);
    expect(answer.patch.smoke).toBe(true);
    expect(answer.patch.smell).toBe(true);
    expect(answer.patch.leak).toBe(true);
    expect(answer.phrase).toBe("Ada bunyi kasar, asap putih, bau gosong, dan oli bocor");
  });

  it("membaca jawaban negatif tanpa menganggapnya sebagai tanda positif", () => {
    const signs = question("other-signs");
    const answer = parseFreeTextAnswer(
      signs,
      "Tidak ada suara, asap, bau, atau kebocoran",
    );

    expect(answer.patch.unusualSound).toBe(false);
    expect(answer.patch.smoke).toBe(false);
    expect(answer.patch.smell).toBe(false);
    expect(answer.patch.leak).toBe(false);
  });

  it("membaca kecelakaan atau banjir dari jawaban ketik", () => {
    const accident = question("accident-flood");

    expect(
      parseFreeTextAnswer(accident, "Pernah kecelakaan dan banjir").patch
        .afterAccidentOrFlood,
    ).toBe(true);
    expect(
      parseFreeTextAnswer(accident, "Tidak pernah banjir").patch.afterAccidentOrFlood,
    ).toBe(false);
  });

  it("tetap menyimpan teks asli jawaban ketik", () => {
    const answer = parseFreeTextAnswer("ada bunyi dan asap");

    expect(answer.text).toBe("ada bunyi dan asap");
    expect(answer.patch.unusualSound).toBe(true);
    expect(answer.patch.smoke).toBe(true);
  });
});

describe("buildAnswer", () => {
  it("membentuk jawaban cepat dari opsi yang sudah pasti", () => {
    const answer = buildAnswer(question("motor-type"), option("motor-type", "matik"));

    expect(answer.optionId).toBe("matik");
    expect(answer.motorcycleType).toBe("matik");
    expect(answer.phrase).toBe("motorku matik");
    expect(answer.patch).toEqual({});
  });

  it("membawa patch jawaban cepat ke CompanionAnswers", () => {
    const answer = buildAnswer(
      question("engine-temperature"),
      option("engine-temperature", "dingin"),
    );

    expect(answer.patch.engineTemperature).toBe("dingin");
    expect(answer.phrase).toBe("masalah paling terasa saat mesin dingin");
  });
});

describe("buildStorySessionInput", () => {
  it("menggabungkan cerita, frasa jawaban, dan patch jawaban", () => {
    const session = buildStorySessionInput({
      story: "Motor saya susah hidup pagi",
      answers: [
        buildAnswer(question("motor-type"), option("motor-type", "matik")),
        buildAnswer(
          question("engine-temperature"),
          option("engine-temperature", "dingin"),
        ),
      ],
    });

    expect(session.motorcycleType).toBe("matik");
    expect(session.answers.engineTemperature).toBe("dingin");
    expect(session.complaint).toContain("Motor saya susah hidup pagi");
    expect(session.complaint).toContain("motorku matik");
    expect(session.complaint).toContain("masalah paling terasa saat mesin dingin");
  });

  it("memakai jenis motor dari cerita atau default yang aman", () => {
    expect(
      buildStorySessionInput({ story: "motor matik susah hidup" }).motorcycleType,
    ).toBe("matik");
    expect(buildStorySessionInput({ story: "motor susah hidup" }).motorcycleType).toBe(
      "matik",
    );
  });

  it("menggabungkan patch jawaban objek dan frasa turunannya", () => {
    const session = buildStorySessionInput({
      story: "motor brebet",
      answers: { unusualSound: true, engineTemperature: "dingin" },
    });

    expect(session.answers.unusualSound).toBe(true);
    expect(session.answers.engineTemperature).toBe("dingin");
    expect(session.complaint).toContain("ada suara tidak biasa");
    expect(session.complaint).toContain("masalah paling terasa saat mesin dingin");
  });
});

describe("buildSafetyText", () => {
  it("memasukkan frasa jawaban ke teks pemeriksaan keselamatan", () => {
    const answer = parseFreeTextAnswer("rem blong dan tuas rem empuk");
    const safetyText = buildSafetyText("Motor susah hidup pagi", [answer]);

    expect(safetyText).toContain("Motor susah hidup pagi");
    expect(safetyText).toContain("rem blong");
    expect(detectSafetyWarnings(safetyText).warnings.length).toBeGreaterThan(0);
  });

  it("menerima bentuk objek untuk cerita dan jawaban", () => {
    const safetyText = buildSafetyText({
      story: "Motor brebet",
      answers: { smoke: true, leak: true },
    });

    expect(safetyText).toContain("ada asap");
    expect(safetyText).toContain("ada kebocoran");
  });
});

describe("answersToPhrases", () => {
  it("mengubah jawaban pendamping menjadi kalimat yang bisa dibaca", () => {
    const phrases = answersToPhrases({
      indicatorLight: false,
      afterAccidentOrFlood: "tidak_tahu",
      replacedPartsBefore: true,
    });

    expect(phrases).toContain("lampu indikator tidak menyala");
    expect(phrases).toContain("aku tidak tahu apakah motor pernah kecelakaan atau banjir");
    expect(phrases).toContain("komponen terkait sudah pernah diganti");
  });
});

describe("shouldThrottleSubmit", () => {
  it("hanya membatasi cerita dan jawaban ketik", () => {
    const lastSubmitAt = 10_000;
    const now = lastSubmitAt + MIN_SUBMIT_INTERVAL_MS - 1;

    expect(shouldThrottleSubmit("story", lastSubmitAt, now)).toBe(true);
    expect(shouldThrottleSubmit("typed-answer", lastSubmitAt, now)).toBe(true);
    expect(shouldThrottleSubmit("quick-answer", lastSubmitAt, now)).toBe(false);
  });

  it("tidak membatasi setelah interval lewat", () => {
    const lastSubmitAt = 10_000;
    const now = lastSubmitAt + MIN_SUBMIT_INTERVAL_MS;

    expect(shouldThrottleSubmit("story", lastSubmitAt, now)).toBe(false);
    expect(shouldThrottleSubmit("typed-answer", lastSubmitAt, now)).toBe(false);
  });

  it("tidak membatasi pengiriman pertama", () => {
    expect(shouldThrottleSubmit("story", 0, Date.now())).toBe(false);
  });
});
