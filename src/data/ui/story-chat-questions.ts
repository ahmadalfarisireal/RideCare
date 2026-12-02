import type { StoryChatQuestion } from "@/lib/story-chat/types";

export const STORY_CHAT_QUESTIONS: StoryChatQuestion[] = [
  {
    id: "motor-type",
    text: "Motormu jenis apa? Pilih yang paling mirip, ya.",
    options: [
      {
        id: "bebek",
        label: "Bebek (pindah gigi, tanpa kopling)",
        phrase: "motorku bebek",
        motorcycleType: "bebek",
      },
      {
        id: "matik",
        label: "Matik (tanpa pindah gigi)",
        phrase: "motorku matik",
        motorcycleType: "matik",
      },
      {
        id: "sport",
        label: "Sport (pindah gigi, ada kopling)",
        phrase: "motorku sport",
        motorcycleType: "sport",
      },
    ],
    skipPatterns: [],
  },
  {
    id: "engine-temperature",
    text: "Masalahnya paling terasa saat mesin dingin atau setelah mesin panas?",
    options: [
      {
        id: "dingin",
        label: "Saat mesin dingin",
        phrase: "masalah paling terasa saat mesin dingin",
        patch: { engineTemperature: "dingin" },
      },
      {
        id: "panas",
        label: "Setelah mesin panas",
        phrase: "masalah muncul setelah mesin panas",
        patch: { engineTemperature: "panas" },
      },
      {
        id: "dua-duanya",
        label: "Dingin maupun panas",
        phrase: "masalah muncul saat mesin dingin maupun panas",
        patch: { engineTemperature: "tidak_tahu" },
      },
    ],
    skipPatterns: [
      /\bmesin dingin\b/,
      /\bmesin panas\b/,
      /\bdingin maupun panas\b/,
      /\bpanas maupun dingin\b/,
    ],
    fields: ["engineTemperature"],
  },
  {
    id: "other-signs",
    text: "Ada suara, asap, bau, atau kebocoran yang ikut muncul?",
    options: [
      {
        id: "tidak-ada",
        label: "Tidak ada",
        phrase: "tidak ada suara, asap, bau, atau kebocoran",
        patch: {
          unusualSound: false,
          smoke: false,
          smell: false,
          leak: false,
        },
      },
      {
        id: "suara",
        label: "Ada suara tidak biasa",
        phrase: "ada suara tidak biasa",
        patch: { unusualSound: true },
      },
      {
        id: "asap",
        label: "Ada asap",
        phrase: "ada asap",
        patch: { smoke: true },
      },
      {
        id: "bau",
        label: "Ada bau tidak biasa",
        phrase: "ada bau tidak biasa",
        patch: { smell: true },
      },
      {
        id: "bocor",
        label: "Ada kebocoran",
        phrase: "ada kebocoran",
        patch: { leak: true },
      },
    ],
    skipPatterns: [
      /\btidak ada suara\b/,
      /\btidak ada asap\b/,
      /\btidak ada bau\b/,
      /\btidak ada kebocoran\b/,
    ],
    fields: ["unusualSound", "smoke", "smell", "leak"],
  },
  {
    id: "indicator-light",
    text: "Apakah ada lampu indikator yang menyala? Lampu indikator adalah lampu tanda di panel motor.",
    options: [
      {
        id: "ya",
        label: "Ya, ada",
        phrase: "lampu indikator menyala",
        patch: { indicatorLight: true },
      },
      {
        id: "tidak",
        label: "Tidak ada",
        phrase: "lampu indikator tidak menyala",
        patch: { indicatorLight: false },
      },
      {
        id: "tidak-tahu",
        label: "Aku belum tahu",
        phrase: "aku belum tahu apakah lampu indikator menyala",
        patch: { indicatorLight: "tidak_tahu" },
      },
    ],
    skipPatterns: [
      /\blampu indikator\b/,
      /\bcheck engine\b/,
      /\bkode mil\b/,
      /\blampu tanda\b/,
    ],
    fields: ["indicatorLight"],
  },
  {
    id: "started-when",
    text: "Sejak kapan masalahnya mulai muncul?",
    options: [
      {
        id: "baru",
        label: "Baru-baru ini",
        phrase: "masalah mulai muncul baru-baru ini",
      },
      {
        id: "beberapa-hari",
        label: "Beberapa hari",
        phrase: "masalah sudah muncul beberapa hari",
      },
      {
        id: "sudah-lama",
        label: "Sudah lama",
        phrase: "masalah sudah muncul cukup lama",
      },
      {
        id: "tidak-yakin",
        label: "Aku tidak yakin",
        phrase: "aku tidak yakin sejak kapan masalahnya muncul",
      },
    ],
    skipPatterns: [
      /\bsejak\b/,
      /\bsejak kapan\b/,
      /\bmulai muncul\b/,
      /\bbaru muncul\b/,
      /\bkemarin\b/,
      /\bminggu lalu\b/,
      /\bbulan lalu\b/,
    ],
  },
  {
    id: "accident-flood",
    text: "Motormu pernah mengalami kecelakaan atau banjir?",
    options: [
      {
        id: "pernah",
        label: "Pernah",
        phrase: "motor pernah mengalami kecelakaan atau banjir",
        patch: { afterAccidentOrFlood: true },
      },
      {
        id: "tidak",
        label: "Tidak pernah",
        phrase: "motor belum pernah mengalami kecelakaan atau banjir",
        patch: { afterAccidentOrFlood: false },
      },
      {
        id: "tidak-tahu",
        label: "Aku tidak tahu",
        phrase: "aku tidak tahu apakah motor pernah kecelakaan atau banjir",
        patch: { afterAccidentOrFlood: "tidak_tahu" },
      },
    ],
    skipPatterns: [
      /\bkecelakaan\b/,
      /\btabrakan\b/,
      /\bbanjir\b/,
      /\bterendam\b/,
      /\bkecemplung\b/,
    ],
    fields: ["afterAccidentOrFlood"],
  },
];

export const STORY_CHAT_FALLBACK_QUESTIONS: StoryChatQuestion[] = [
  {
    id: "warmup-disappear",
    text: "Apakah keluhan hilang setelah mesin dipakai beberapa menit?",
    options: [
      {
        id: "hilang",
        label: "Hilang",
        phrase: "keluhan hilang setelah mesin dipakai beberapa menit",
        patch: { disappearsAfterWarmup: true },
      },
      {
        id: "tidak-hilang",
        label: "Tidak hilang",
        phrase: "keluhan tidak hilang setelah mesin dipakai beberapa menit",
        patch: { disappearsAfterWarmup: false },
      },
      {
        id: "tidak-tahu",
        label: "Aku belum tahu",
        phrase: "aku belum tahu apakah keluhan hilang setelah mesin dipakai beberapa menit",
        patch: { disappearsAfterWarmup: "tidak_tahu" },
      },
    ],
    skipPatterns: [
      /\b(hilang|membaik|normal lagi)\b.{0,24}\b(setelah|kalau|saat|ketika)\b.{0,16}\b(mesin|dipakai|panas|beberapa menit)\b/,
      /\b(setelah|kalau|saat|ketika)\b.{0,24}\b(hilang|membaik|normal lagi)\b/,
    ],
    fallback: true,
    fields: ["disappearsAfterWarmup"],
  },
  {
    id: "parts-replaced",
    text: "Apakah komponen (bagian motor) yang terkait sudah pernah diganti?",
    options: [
      {
        id: "sudah",
        label: "Sudah pernah",
        phrase: "komponen terkait sudah pernah diganti",
        patch: { replacedPartsBefore: true },
      },
      {
        id: "belum",
        label: "Belum pernah",
        phrase: "komponen terkait belum pernah diganti",
        patch: { replacedPartsBefore: false },
      },
      {
        id: "tidak-tahu",
        label: "Aku tidak tahu",
        phrase: "aku tidak tahu apakah komponen terkait sudah pernah diganti",
        patch: { replacedPartsBefore: "tidak_tahu" },
      },
    ],
    skipPatterns: [
      /\bsudah (pernah )?ganti\b/,
      /\bbelum (pernah )?ganti\b/,
      /\btidak pernah ganti\b/,
      /\bbaru ganti\b/,
    ],
    fallback: true,
    fields: ["replacedPartsBefore"],
  },
  {
    id: "getting-worse",
    text: "Menurutmu, keluhan ini makin parah?",
    options: [
      {
        id: "makin-parah",
        label: "Makin parah",
        phrase: "keluhan makin parah",
      },
      {
        id: "tidak-berubah",
        label: "Tidak berubah",
        phrase: "keluhan tidak berubah",
      },
      {
        id: "tidak-yakin",
        label: "Aku tidak yakin",
        phrase: "aku tidak yakin apakah keluhan makin parah",
      },
    ],
    skipPatterns: [
      /\bmakin parah\b/,
      /\bsemakin parah\b/,
      /\btidak berubah\b/,
      /\btetap sama\b/,
    ],
    fallback: true,
  },
];

const STORY_CHAT_QUESTION_BY_ID = new Map<string, StoryChatQuestion>(
  [...STORY_CHAT_QUESTIONS, ...STORY_CHAT_FALLBACK_QUESTIONS].map((question) => [
    question.id,
    question,
  ]),
);

export function getStoryChatQuestion(id: string): StoryChatQuestion | undefined {
  return STORY_CHAT_QUESTION_BY_ID.get(id);
}
