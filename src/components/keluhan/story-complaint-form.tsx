"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  buildAnswer,
  buildSafetyText,
  buildStorySessionInput,
  shouldThrottleSubmit,
} from "@/lib/story-chat/answers";
import { requestStoryAnalysis, validateStoryText } from "@/lib/story-chat/request-analysis";
import { selectCompanionQuestions } from "@/lib/story-chat/selection";
import type { StoryChatAnswer, StoryChatOption, StoryChatPhase, StoryChatQuestion } from "@/lib/story-chat/types";
import { fitAnalysisText } from "@/lib/story-chat/fit-text";
import { clearComplaintInput, saveComplaintInput } from "@/lib/storage/complaint-session";
import { detectSafetyWarnings, type StoryAnalysisResult, type StorySafetyWarning } from "@/lib/story-engine";
import { STORY_INPUT_MAX } from "@/lib/story-engine/limits";
import { ChatBubble, ChatSafetyBubble, ChatSystemMessage, ChatTypingIndicator } from "./chat-bubble";
import { StoryResult } from "./story-result";

type Message =
  | { id: number; kind: "bot" | "user" | "system"; text: string }
  | { id: number; kind: "safety"; warnings: StorySafetyWarning[] }
  | { id: number; kind: "result"; result: StoryAnalysisResult };

type NewMessage = Message extends infer M ? (M extends Message ? Omit<M, "id"> : never) : never;

const OPENING =
  "Halo! Ceritakan keluhan motormu dengan kata-katamu sendiri. Nanti aku tanya beberapa hal supaya lebih jelas.";

const ACTION_CLASS =
  "inline-flex min-h-11 items-center justify-center rounded-[2px] border-2 border-ink bg-surface px-3 text-sm font-medium text-ink hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function StoryComplaintForm() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [phase, setPhase] = useState<StoryChatPhase>("story");
  const [queue, setQueue] = useState<StoryChatQuestion[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const stories = useRef<string[]>([]);
  const answers = useRef<StoryChatAnswer[]>([]);
  const warned = useRef(new Set<string>());
  const nextId = useRef(0);
  const run = useRef(0);
  const lastSubmitAt = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);

  const current = phase === "questions" ? queue[0] : undefined;

  useEffect(() => {
    if (messages.length === 0) return;
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, phase]);

  function push(...items: NewMessage[]) {
    const withIds = items.map((item) => ({ ...item, id: ++nextId.current }) as Message);
    setMessages((previous) => [...previous, ...withIds]);
  }

  /** Mengembalikan true bila ada tanda keselamatan di seluruh isi percakapan. */
  function checkSafety(): boolean {
    const { warnings } = detectSafetyWarnings(buildSafetyText(stories.current.join(". "), answers.current));
    const fresh = warnings.filter((warning) => !warned.current.has(warning.code));
    fresh.forEach((warning) => warned.current.add(warning.code));
    if (fresh.length > 0) push({ kind: "safety", warnings: fresh });
    return warnings.length > 0;
  }

  async function analyze() {
    const myRun = ++run.current;
    setQueue([]);
    setPhase("analyzing");

    const story = stories.current.join(". ");
    saveComplaintInput(buildStorySessionInput({ story, answers: answers.current }));

    const response = await requestStoryAnalysis({
      text: fitAnalysisText(stories.current, answers.current),
      safetyText: buildSafetyText(story, answers.current),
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

  function advance(rest: StoryChatQuestion[]) {
    if (checkSafety() || rest.length === 0) {
      void analyze();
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

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value || phase === "analyzing") return;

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
      answerWith(value);
      return;
    }

    stories.current = [...stories.current, value];
    push({ kind: "user", text: value });

    if (phase === "story") {
      advance(selectCompanionQuestions({ story: value }));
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
    clearComplaintInput();
    setMessages([]);
    setQueue([]);
    setPhase("story");
    setText("");
    setError(null);
  }

  return (
    <div className="space-y-3">
      <div role="log" aria-live="polite" aria-busy={phase === "analyzing"} className="space-y-3">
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
        {phase === "analyzing" ? <ChatTypingIndicator /> : null}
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
            disabled={phase === "analyzing"}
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
