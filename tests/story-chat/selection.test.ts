import { describe, expect, it } from "vitest";

import {
  STORY_CHAT_FALLBACK_QUESTIONS,
  STORY_CHAT_QUESTIONS,
  getStoryChatQuestion,
} from "@/data/ui/story-chat-questions";
import type { StoryChatAnswer } from "@/lib/story-chat/types";
import {
  extractStoryAnswers,
  hasMotorTypeMention,
  inferMotorType,
  isQuestionAnswered,
  mergeSafetyWarnings,
  selectCompanionQuestions,
} from "@/lib/story-chat/selection";
import { detectSafetyWarnings } from "@/lib/story-engine";

function question(id: string) {
  const found = getStoryChatQuestion(id);
  if (!found) throw new Error(`Pertanyaan tidak ditemukan: ${id}`);
  return found;
}

function allQuestionIds(): string[] {
  return [...STORY_CHAT_QUESTIONS, ...STORY_CHAT_FALLBACK_QUESTIONS].map(
    (item) => item.id,
  );
}

describe("inferMotorType", () => {
  it("mengenali jenis motor yang disebut cerita", () => {
    expect(inferMotorType("motor matik saya susah hidup")).toBe("matik");
    expect(inferMotorType("motorku bebek, remnya berbunyi")).toBe("bebek");
    expect(inferMotorType("motor sport ini brebet")).toBe("sport");
    expect(inferMotorType("motorku tidak jelas jenisnya")).toBeUndefined();
  });

  it("membedakan sebutan jenis motor yang tidak didukung mesin aturan", () => {
    expect(inferMotorType("motor listrik saya tidak mau menyala")).toBeUndefined();
    expect(hasMotorTypeMention("motor listrik saya tidak mau menyala")).toBe(true);
  });
});

describe("extractStoryAnswers", () => {
  it("mengambil jawaban yang jelas disebut cerita", () => {
    const answers = extractStoryAnswers(
      "Motor matik, masalah muncul saat mesin dingin. Lampu indikator menyala, ada bunyi kasar dan asap. Bensin tidak bocor, dan tidak pernah kecelakaan.",
    );

    expect(answers.engineTemperature).toBe("dingin");
    expect(answers.indicatorLight).toBe(true);
    expect(answers.unusualSound).toBe(true);
    expect(answers.smoke).toBe(true);
    expect(answers.leak).toBe(false);
    expect(answers.afterAccidentOrFlood).toBe(false);
  });

  it("menganggap jawaban negatif sebagai jawaban yang sudah jelas", () => {
    const answers = extractStoryAnswers(
      "Tidak ada suara, asap, bau, atau kebocoran. Lampu indikator tidak menyala.",
    );

    expect(answers.unusualSound).toBe(false);
    expect(answers.smoke).toBe(false);
    expect(answers.smell).toBe(false);
    expect(answers.leak).toBe(false);
    expect(answers.indicatorLight).toBe(false);
  });

  it("menangkap jawaban dingin maupun panas", () => {
    const answers = extractStoryAnswers("Masalahnya muncul saat mesin dingin maupun panas.");
    expect(answers.engineTemperature).toBe("tidak_tahu");
  });
});

describe("isQuestionAnswered", () => {
  it("melewati pertanyaan yang jawabannya sudah ada di cerita", () => {
    expect(isQuestionAnswered(question("motor-type"), "motor matik saya")).toBe(true);
    expect(
      isQuestionAnswered(
        question("engine-temperature"),
        "masalah paling terasa saat mesin dingin",
      ),
    ).toBe(true);
    expect(
      isQuestionAnswered(question("started-when"), "masalah mulai muncul kemarin"),
    ).toBe(true);
    expect(
      isQuestionAnswered(
        question("accident-flood"),
        "motorku belum pernah kecelakaan atau banjir",
      ),
    ).toBe(true);
  });

  it("menganggap pertanyaan sudah dijawab jika ada jawaban tersimpan", () => {
    const answers: StoryChatAnswer[] = [
      {
        questionId: "started-when",
        optionId: "baru",
        label: "Baru-baru ini",
        text: "Baru-baru ini",
        phrase: "masalah mulai muncul baru-baru ini",
        patch: {},
      },
    ];

    expect(isQuestionAnswered(question("started-when"), "motor susah hidup", answers)).toBe(
      true,
    );
  });
});

describe("selectCompanionQuestions", () => {
  it("deterministik: input yang sama menghasilkan urutan yang sama", () => {
    const first = selectCompanionQuestions("motorku matik, mesin terasa dingin");
    const second = selectCompanionQuestions("motorku matik, mesin terasa dingin");

    expect(first.map((item) => item.id)).toEqual(second.map((item) => item.id));
    expect(first.map((item) => item.id)).not.toContain("motor-type");
    expect(first.map((item) => item.id)).not.toContain("engine-temperature");
  });

  it("memilih 2 sampai 4 pertanyaan untuk cerita yang belum lengkap", () => {
    const stories = [
      "",
      "motor susah hidup",
      "motorku matik, mesin dingin",
      "motor bebek brebet saat digas",
      "motor sport rem berbunyi",
    ];

    for (const story of stories) {
      const selected = selectCompanionQuestions(story);
      expect(selected.length).toBeGreaterThanOrEqual(2);
      expect(selected.length).toBeLessThanOrEqual(4);
    }
  });

  it("memakai pertanyaan fallback saat pertanyaan utama sudah terjawab", () => {
    const selected = selectCompanionQuestions(
      "Motor matik. Masalah muncul saat mesin dingin. Tidak ada suara, asap, bau, atau kebocoran. Lampu indikator tidak menyala. Masalah mulai muncul kemarin. Tidak pernah kecelakaan atau banjir.",
    );

    expect(selected.map((item) => item.id)).toEqual([
      "warmup-disappear",
      "parts-replaced",
    ]);
    expect(selected.every((item) => item.fallback)).toBe(true);
  });

  it("tidak mengajukan pertanyaan jika semua sudah terjawab", () => {
    const answers: StoryChatAnswer[] = allQuestionIds().map((questionId) => ({
      questionId,
      label: "Sudah dijawab",
      text: "Sudah dijawab",
      phrase: "sudah dijawab",
      patch: {},
    }));

    expect(selectCompanionQuestions({ story: "motor susah hidup", answers })).toEqual([]);
  });
});

describe("mergeSafetyWarnings", () => {
  it("menggabungkan peringatan tanpa duplikasi kode", () => {
    const rem = detectSafetyWarnings("rem blong dan tuas rem empuk");
    const bensin = detectSafetyWarnings("bensin bocor di dekat tangki");

    const merged = mergeSafetyWarnings(rem.warnings, bensin.warnings, rem.warnings);

    expect(merged.map((warning) => warning.code)).toEqual([
      "rem_tidak_pakem",
      "bensin_merembes",
    ]);
  });
});
