import { describe, expect, it } from "vitest";

import { explainChatRejection, parseAiChatTurn } from "./chat-schema";

function turn(data: Record<string, unknown> = {}): string {
  return JSON.stringify({
    done: false,
    reply: "Oke, brebet ya.",
    question: "Brebetnya terasa saat gas baru dibuka?",
    dangerCodes: [],
    ...data,
  });
}

describe("explainChatRejection", () => {
  it("mengembalikan null untuk keluaran yang diterima", () => {
    expect(explainChatRejection(turn(), false)).toBeNull();
  });

  it("menyebut aturan yang menolak tanpa memuat isi teks", () => {
    expect(explainChatRejection("{ rusak", false)).toBe("json_rusak");
    expect(explainChatRejection(turn({ reply: "Ini pasti businya." }), false)).toBe("reply:diagnosis_pasti");
    expect(explainChatRejection(turn({ reply: "Biayanya 50 ribu." }), false)).toBe("reply:harga");
    expect(explainChatRejection(turn({ question: "" }), false)).toBe("question_kosong");
    expect(explainChatRejection(turn({ question: "Ada asap? Ada bau?" }), false)).toBe("question_lebih_dari_satu");
    expect(explainChatRejection(turn({ question: "Cek busi dulu, ya?" }), false)).toBe(
      "question:kalimat_diawali_kata_kerja_perintah",
    );
  });

  it("selalu sejalan dengan parseAiChatTurn", () => {
    const samples = [
      turn(),
      turn({ reply: "Ini pasti businya." }),
      turn({ question: "" }),
      turn({ question: "Ada asap? Ada bau?" }),
      turn({ reply: "Motormu aman dipakai." }),
      turn({ done: true, question: "" }),
    ];
    for (const sample of samples) {
      expect(explainChatRejection(sample, false) === null).toBe(parseAiChatTurn(sample, false) !== null);
    }
  });
});
