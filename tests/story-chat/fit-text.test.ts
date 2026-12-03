import { describe, expect, it } from "vitest";
import { fitAnalysisText } from "@/lib/story-chat/fit-text";
import type { StoryChatAnswer } from "@/lib/story-chat/types";

const answer = (phrase: string): StoryChatAnswer => ({
  questionId: "q",
  optionId: "o",
  label: phrase,
  text: phrase,
  phrase,
  patch: {},
});

describe("fitAnalysisText", () => {
  it("menggabungkan cerita dengan jawaban", () => {
    expect(fitAnalysisText(["motor brebet."], [answer("motorku matik")])).toBe(
      "motor brebet. motorku matik",
    );
  });

  it("tidak mengirim jawaban negatif", () => {
    expect(fitAnalysisText(["motor brebet"], [answer("tidak ada asap")])).toBe("motor brebet");
  });

  it("mengutamakan pesan terbaru saat melewati batas", () => {
    const text = fitAnalysisText(["a".repeat(200), "b".repeat(150)], [], 300);
    expect(text).toBe("b".repeat(150));
  });
});
