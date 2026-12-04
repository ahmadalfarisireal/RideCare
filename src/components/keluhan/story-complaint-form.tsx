"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  buildAnswer,
  buildSafetyText,
  buildStorySessionInput,
  shouldThrottleSubmit,
} from "@/lib/story-chat/answers";
import { appendAiDangerPhrases } from "@/lib/story-chat/danger-phrases";
import { requestChatTurn } from "@/lib/story-chat/request-chat";
import { requestStoryAnalysis, validateStoryText } from "@/lib/story-chat/request-analysis";
import { selectCompanionQuestions } from "@/lib/story-chat/selection";
import type { StoryChatAnswer, StoryChatOption, StoryChatPhase, StoryChatQuestion } from "@/lib/story-chat/types";
import { fitAnalysisText } from "@/lib/story-chat/fit-text";
import { clearComplaintInput, saveComplaintInput } from "@/lib/storage/complaint-session";
import { detectSafetyWarnings, type StoryAnalysisResult, type StorySafetyWarning } from "@/lib/story-engine";
import type { ChatTurn } from "@/lib/story-engine/ai/chat-prompt";
import { CHAT_MAX_MESSAGES, STORY_INPUT_MAX } from "@/lib/story-engine/limits";
import type { StorySafetyCode } from "@/lib/story-engine/types";
import { ChatBubble, ChatSafetyBubble, ChatSystemMessage, ChatTypingIndicator } from "./chat-bubble";
import { StoryResult } from "./story-result";

type Message =
  | { id: number; kind: "bot" | "user" | "system"; text: string }
  | { id: number; kind: "safety"; warnings: StorySafetyWarning[] }
  | { id: number; kind: "result"; result: StoryAnalysisResult };

type NewMessage = Message extends infer M ? (M extends Message ? Omit<M, "id"> : never) : never;

const OPENING =
  "Halo! Ceritakan keluhan motormu dengan kata-katamu sendiri. Nanti aku tanya beberapa hal supaya lebih jelas.";

const AI_UNAVAILABLE_NOTICE = "Obrolan AI sedang tidak tersedia, jadi aku lanjut dengan pertanyaan biasa.";

const DANGER_NOTE = "Ada tanda yang bisa berkaitan dengan keselamatan. Sebaiknya konsultasikan ke bengkel sebelum motor dipakai lagi.";

/** Id pertanyaan untuk jawaban bebas pada obrolan AI. Tidak ada di daftar pertanyaan tetap. */
const AI_QUESTION_ID = "ai-chat";

const ACTION_CLASS =
  "inline-flex min-h-11 items-center justify-center rounded-[2px] border-2 border-ink bg-surface px-3 text-sm font-medium text-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function StoryComplaintForm() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [phase, setPhase] = useState<StoryChatPhase>("story");
  const [queue, setQueue] = useState<StoryChatQuestion[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [aiMode, setAiMode] = useState(false);
  const [thinking, setThinking] = useState(false);

  const stories = useRef<string[]>([]);
  const answers = useRef<StoryChatAnswer[]>([]);
  const warned = useRef(new Set<string>());
  const nextId = useRef(0);
  const run = useRef(0);
  const lastSubmitAt = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);

  // Obrolan AI: riwayat yang dikirim ke server, jumlah pertanyaan AI, dan tanda bahaya dari AI.
  const turns = useRef<ChatTurn[]>([]);
  const aiAsked = useRef(0);
  const aiDanger = useRef(new Set<StorySafetyCode>());
  const aiEnabled = useRef(true);

  const current = phase === "questions" ? queue[0] : undefined;

  useEffect(() => {
    if (messages.length === 0) return;
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, phase]);

  function push(...items: NewMessage[]) {
    for (const item of items) {
      if (item.kind === "user" || item.kind === "bot") {
        turns.current.push({ role: item.kind, text: item.text });
      }
    }
    const withIds = items.map((item) => ({ ...item, id: ++nextId.current }) as Message);
    setMessages((previous) => [...previous, ...withIds]);
  }

  function safetyText(): string {
    return appendAiDangerPhrases(buildSafetyText(stories.current.join(". "), answers.current), aiDanger.current);
  }

  /** Mengembalikan true bila ada tanda keselamatan di seluruh isi percakapan. */
  function checkSafety(): boolean {
    const { warnings } = detectSafetyWarnings(safetyText());
    const fresh = warnings.filter((warning) => !warned.current.has(warning.code));
    fresh.forEach((warning) => warned.current.add(warning.code));
    if (fresh.length > 0) push({ kind: "safety", warnings: fresh });
    return warnings.length > 0;
  }

  async function analyze() {
    const myRun = ++run.current;
    setQueue([]);
    setThinking(false);
    setPhase("analyzing");

    const story = stories.current.join(". ");
    saveComplaintInput(buildStorySessionInput({ story, answers: answers.current }));

    const response = await requestStoryAnalysis({
      text: fitAnalysisText(stories.current, answers.current),
      safetyText: safetyText(),
    });
    if (myRun !== run.current) return;

    if (response.status !== "ok") {
      push({ kind: "system", text: response.message });
    } else {
      const { notice, ...result } = response.result;
      if (notice) push({ kind: "system", text: notice });
      push({ kind: "result", result });
      const followUp = result.hasConfidentMatch ? undefined : result.clarifyingQuestions[0];
      push({
        kind: "bot",
        text: followUp
          ? followUp.question
          : "Ada yang mau ditambahkan? Tulis saja, nanti dugaannya aku perbarui.",
      });
    }
    setPhase("result");
  }

  /** Obrolan AI gagal: lanjut dengan pertanyaan tetap yang lama, chat tidak macet. */
  function fallbackToFixed() {
    aiEnabled.current = false;
    setAiMode(false);
    push({ kind: "system", text: AI_UNAVAILABLE_NOTICE });
    advance(selectCompanionQuestions({ story: stories.current.join(". "), answers: answers.current }));
  }

  /** Meminta tanggapan dan pertanyaan berikutnya dari AI berdasarkan seluruh percakapan. */
  async function askAi() {
    const myRun = ++run.current;
    setAiMode(true);
    setQueue([]);
    setPhase("questions");
    setThinking(true);

    const request = { turns: turns.current.slice(-CHAT_MAX_MESSAGES), askedCount: aiAsked.current };
    let response = await requestChatTurn(request);
    if (myRun !== run.current) return;

    // Jawaban AI yang bebas kadang ditolak validasi. Coba sekali lagi sebelum pindah ke pertanyaan tetap.
    if (response.status === "fallback" && response.reason === "rejected") {
      response = await requestChatTurn(request);
      if (myRun !== run.current) return;
    }
    setThinking(false);

    if (response.status !== "ok") {
      fallbackToFixed();
      return;
    }

    const { turn, safetyStop } = response;

    // AI hanya bisa menambah peringatan. Peringatan tetap berasal dari mesin aturan.
    if (turn.dangerCodes.length > 0 || safetyStop) {
      turn.dangerCodes.forEach((code) => aiDanger.current.add(code));
      if (!checkSafety()) push({ kind: "system", text: DANGER_NOTE });
      void analyze();
      return;
    }

    const message = [turn.reply, turn.question].filter(Boolean).join(" ");
    if (message) push({ kind: "bot", text: message });

    if (turn.done || !turn.question) {
      void analyze();
      return;
    }
    aiAsked.current += 1;
  }

  function advance(rest: StoryChatQuestion[]) {
    if (checkSafety()) {
      void analyze();
      return;
    }
    if (rest.length === 0) {
      if (aiEnabled.current) void askAi();
      else void analyze();
      return;
    }
    setQueue(rest);
    setPhase("questions");
    push({ kind: "bot", text: rest[0].text });
  }

  function answerWith(input: StoryChatOption | string) {
    if (!current) return;
    const answer = buildAnswer(current, input);
    answers.current = [...answers.current, answer];
    push({ kind: "user", text: answer.label });
    advance(queue.slice(1));
  }

  function answerAi(value: string) {
    const answer = buildAnswer(AI_QUESTION_ID, value);
    answers.current = [...answers.current, answer];
    push({ kind: "user", text: value });
    advance([]);
  }

  function showResultNow() {
    run.current += 1;
    setThinking(false);
    checkSafety();
    void analyze();
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value || phase === "analyzing" || thinking) return;

    if (phase === "story") {
      const validation = validateStoryText(value);
      if (validation.status !== "ok") {
        setError(validation.message);
        return;
      }
    }

    const now = event.timeStamp;
    if (shouldThrottleSubmit(phase === "questions" ? "typed-answer" : "story", lastSubmitAt.current, now)) {
      setError("Tunggu sebentar sebelum mengirim lagi.");
      return;
    }
    lastSubmitAt.current = now;
    setError(null);
    setText("");

    if (phase === "questions") {
      if (aiMode) answerAi(value);
      else answerWith(value);
      return;
    }

    stories.current = [...stories.current, value];
    push({ kind: "user", text: value });

    if (phase === "story") {
      // Hanya jenis motor yang tetap ditanyakan dengan pilihan. Sisanya ditanyakan AI.
      const motorQuestion = selectCompanionQuestions({ story: value }).find((question) => question.id === "motor-type");
      advance(motorQuestion ? [motorQuestion] : []);
    } else {
      checkSafety();
      void analyze();
    }
  }

  function reset() {
    run.current += 1;
    stories.current = [];
    answers.current = [];
    warned.current.clear();
    turns.current = [];
    aiAsked.current = 0;
    aiDanger.current.clear();
    aiEnabled.current = true;
    clearComplaintInput();
    setMessages([]);
    setQueue([]);
    setPhase("story");
    setAiMode(false);
    setThinking(false);
    setText("");
    setError(null);
  }

  const busy = phase === "analyzing" || thinking;

  return (
    <div className="space-y-3">
      <div role="log" aria-live="polite" aria-busy={busy} className="space-y-3">
        <ChatBubble from="bot">
          <p>{OPENING}</p>
        </ChatBubble>
        {messages.map((message) => {
          if (message.kind === "safety") return <ChatSafetyBubble key={message.id} warnings={message.warnings} />;
          if (message.kind === "result") return <StoryResult key={message.id} result={message.result} />;
          if (message.kind === "system") return <ChatSystemMessage key={message.id}>{message.text}</ChatSystemMessage>;
          return (
            <ChatBubble key={message.id} from={message.kind}>
              <p>{message.text}</p>
            </ChatBubble>
          );
        })}
        {busy ? <ChatTypingIndicator /> : null}
      </div>

      {current ? (
        <div className="flex flex-wrap gap-2">
          {current.options.map((option) => (
            <button key={option.id} type="button" className={ACTION_CLASS} onClick={() => answerWith(option)}>
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      {aiMode && phase === "questions" ? (
        <div className="flex flex-wrap gap-2">
          <button type="button" className={ACTION_CLASS} onClick={showResultNow}>
            Lihat hasil sekarang
          </button>
        </div>
      ) : null}

      {phase === "result" ? (
        <div className="flex flex-wrap gap-2">
          <Link href="/pesan-mekanik" className={ACTION_CLASS}>
            Buat pesan untuk mekanik
          </Link>
          <Link href="/checklist" className={ACTION_CLASS}>
            Lihat checklist anti getok harga
          </Link>
          <button type="button" className={ACTION_CLASS} onClick={reset}>
            Mulai keluhan baru
          </button>
        </div>
      ) : null}

      <div ref={endRef} />

      <form
        onSubmit={onSubmit}
        className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] space-y-2 border-t-2 border-ink bg-surface py-2 sm:bottom-0"
      >
        {error ? (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        ) : null}
        <div className="flex items-end gap-2">
          <label htmlFor="story-complaint" className="sr-only">
            Tulis pesan untuk RideCare
          </label>
          <textarea
            id="story-complaint"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            rows={2}
            maxLength={STORY_INPUT_MAX}
            placeholder={phase === "story" ? "Contoh: motor saya brebet pas digas" : "Tulis balasanmu"}
            className="min-w-0 flex-1 rounded-[2px] border-2 border-ink bg-background px-3 py-2 text-base text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-11 items-center border-2 border-ink bg-accent px-4 font-display text-sm font-bold uppercase text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
          >
            Kirim
          </button>
        </div>
        <p className="text-xs leading-relaxed text-muted">
          {text.length}/{STORY_INPUT_MAX}. Pesanmu bisa dikirim ke layanan AI pihak ketiga.
        </p>
      </form>
    </div>
  );
}
