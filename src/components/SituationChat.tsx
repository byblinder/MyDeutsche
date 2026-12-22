"use client";

import { useEffect, useRef, useState } from "react";
import { authFetch } from "@/lib/authFetch";
import { useT } from "@/components/LanguageProvider";
import { speakGerman, similarityScore } from "@/lib/speech";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import {
  IconChat,
  IconClose,
  IconMic,
  IconPlay,
  IconRepeat,
  IconSend,
  IconStop,
} from "@/components/icons";
import type { Article, Situation } from "@/lib/types/database";

interface Correction {
  has_issues: boolean;
  corrected: string | null;
  explanation: string | null;
}

interface VocabItem {
  word: string;
  article: Article;
  translation: string;
}

interface Msg {
  id: string;
  role: "ai" | "user";
  kind: "text" | "voice";
  speaker: string;
  text_de: string;
  text_es?: string;
  correction?: Correction;
  vocab?: VocabItem[];
  audioUrl?: string;
}

const articleClass: Record<string, string> = {
  der: "article-der",
  die: "article-die",
  das: "article-das",
};

/** Probabilidad de que una respuesta de la IA llegue como nota de voz. */
const VOICE_REPLY_CHANCE = 0.55;

function estimateSeconds(text: string) {
  return Math.max(2, Math.round(text.split(/\s+/).length * 0.45));
}

function formatDuration(sec: number) {
  return `0:${String(sec).padStart(2, "0")}`;
}

/** Alturas de barra estables derivadas del id, para que cada nota tenga
 * su propia "forma de onda" sin guardar nada. */
function waveform(id: string, bars = 28) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: bars }, () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return 20 + (h % 80);
  });
}

function PracticeLine({ text }: { text: string }) {
  const [attempted, setAttempted] = useState(false);
  const { supported, listening, transcript, start, stop } =
    useSpeechRecognition();
  if (!supported) return null;
  const score =
    attempted && transcript ? similarityScore(text, transcript) : null;

  return (
    <div className="mt-2">
      <button
        onClick={() => {
          if (listening) {
            stop();
          } else {
            setAttempted(true);
            start();
          }
        }}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
          listening
            ? "animate-pulse border-rose-500 text-rose-300"
            : "border-stone-600 text-stone-400 hover:border-amber-500 hover:text-amber-300"
        }`}
      >
        <IconMic size={12} />
        {listening ? "Escuchando..." : "Practicar pronunciación"}
      </button>
      {attempted && transcript && (
        <p className="mt-1.5 text-xs text-stone-500">
          Se oyó: <span className="text-stone-300">{transcript}</span>
          {score !== null && (
            <span
              className={`ml-1.5 font-semibold ${
                score > 0.75 ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {Math.round(score * 100)}%
            </span>
          )}
        </p>
      )}
    </div>
  );
}

function VocabChips({ vocab }: { vocab?: VocabItem[] }) {
  if (!vocab || vocab.length === 0) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {vocab.map((v, i) => (
        <span
          key={i}
          className="rounded-full border border-stone-600 px-2.5 py-1 text-xs text-stone-300"
        >
          {v.article && (
            <span className={`${articleClass[v.article]} mr-1`}>
              {v.article}
            </span>
          )}
          {v.word} · {v.translation}
        </span>
      ))}
    </div>
  );
}

function VoiceNote({ msg }: { msg: Msg }) {
  const mine = msg.role === "user";
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const seconds = estimateSeconds(msg.text_de);
  const bars = waveform(msg.id);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      audioRef.current?.pause();
    },
    [],
  );

  function play() {
    if (playing) return;
    setPlaying(true);
    if (msg.audioUrl) {
      const audio = new Audio(msg.audioUrl);
      audioRef.current = audio;
      audio.onended = () => setPlaying(false);
      audio.onerror = () => setPlaying(false);
      audio.play().catch(() => setPlaying(false));
      return;
    }
    speakGerman(msg.text_de).then((res) => {
      if (!res.ok) {
        setPlaying(false);
        return;
      }
      timerRef.current = setTimeout(() => setPlaying(false), seconds * 1000);
    });
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <button
          onClick={play}
          aria-label="Reproducir nota de voz"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
            mine ? "bg-stone-950 text-amber-400" : "bg-amber-500 text-stone-950"
          }`}
        >
          {playing ? <IconStop size={14} /> : <IconPlay size={14} />}
        </button>
        <div className="flex h-8 flex-1 items-center gap-[2px]" aria-hidden>
          {bars.map((h, i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full ${
                mine ? "bg-stone-950/70" : "bg-stone-500"
              } ${playing ? "animate-pulse" : ""}`}
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * 70}ms` }}
            />
          ))}
        </div>
        <span
          className={`font-mono text-xs ${mine ? "text-stone-950/70" : "text-stone-400"}`}
        >
          {formatDuration(seconds)}
        </span>
      </div>
      <button
        onClick={() => setShowText((v) => !v)}
        className={`mt-2 py-1 text-sm underline-offset-2 hover:underline ${
          mine ? "text-stone-950/70" : "text-stone-400"
        }`}
      >
        {showText ? "Ocultar texto" : "Ver texto"}
      </button>
      {showText && (
        <div className="mt-1.5">
          <p className="text-[17px] leading-snug font-medium sm:text-base">{msg.text_de}</p>
          {msg.text_es && (
            <p
              className={`mt-0.5 text-[15px] leading-snug italic sm:text-sm ${mine ? "text-stone-950/70" : "text-stone-400"}`}
            >
              {msg.text_es}
            </p>
          )}
          {!mine && <PracticeLine text={msg.text_de} />}
          <VocabChips vocab={msg.vocab} />
        </div>
      )}
    </div>
  );
}

function TextBubbleBody({ msg }: { msg: Msg }) {
  const mine = msg.role === "user";
  return (
    <div>
      <p className="text-[17px] leading-snug font-medium sm:text-base">{msg.text_de}</p>
      {msg.text_es && (
        <p
          className={`mt-0.5 text-[15px] leading-snug italic sm:text-sm ${mine ? "text-stone-950/70" : "text-stone-400"}`}
        >
          {msg.text_es}
        </p>
      )}
      {!mine && (
        <div className="flex items-center gap-2">
          <ListenButton text={msg.text_de} />
          <PracticeLine text={msg.text_de} />
        </div>
      )}
      <VocabChips vocab={msg.vocab} />
    </div>
  );
}

function ListenButton({ text }: { text: string }) {
  return (
    <button
      onClick={() => speakGerman(text)}
      className="mt-2 flex items-center gap-1.5 rounded-full border border-stone-600 px-3 py-1.5 text-xs text-stone-400 transition hover:border-amber-500 hover:text-amber-300"
    >
      <IconPlay size={10} />
      Escuchar
    </button>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const mine = msg.role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[94%] sm:max-w-[75%] ${mine ? "items-end" : ""}`}>
        {!mine && (
          <p className="mb-1 ml-1 font-mono text-xs tracking-[0.2em] text-amber-400 uppercase">
            {msg.speaker}
          </p>
        )}
        <div
          className={`rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 ${
            mine
              ? "rounded-tr-sm bg-amber-500 text-stone-950"
              : "rounded-tl-sm bg-stone-800 text-stone-100"
          } ${msg.kind === "voice" ? "min-w-[16rem]" : ""}`}
        >
          {msg.kind === "voice" ? (
            <VoiceNote msg={msg} />
          ) : (
            <TextBubbleBody msg={msg} />
          )}
        </div>
        {mine && msg.correction?.has_issues && (
          <div className="mt-1.5 rounded-xl border border-rose-800/40 bg-rose-950/20 p-2.5">
            <p className="font-mono text-xs tracking-[0.2em] text-rose-300 uppercase">
              Corrección
            </p>
            <p className="text-base text-emerald-300 sm:text-sm">
              {msg.correction.corrected}
            </p>
            {msg.correction.explanation && (
              <p className="mt-0.5 text-sm text-stone-400 sm:text-xs">
                {msg.correction.explanation}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SituationChat({ situation }: { situation: Situation }) {
  const { locale } = useT();
  const opener = situation.dialogue[0];
  const initialMessage = (): Msg => ({
    id: "opener",
    role: "ai",
    kind: "text",
    speaker: opener.speaker,
    text_de: opener.text_de,
    text_es: opener.text_es,
  });
  const initialSuggestions = () => opener.options?.map((o) => o.text_de) ?? [];

  const [messages, setMessages] = useState<Msg[]>(() => [initialMessage()]);
  const [suggested, setSuggested] = useState<string[]>(initialSuggestions);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const cancelledRef = useRef(false);
  const transcriptRef = useRef("");
  const sendRef = useRef<(text: string, audioUrl?: string) => void>(() => {});

  const { supported, listening, transcript, start, stop } =
    useSpeechRecognition({
      onEnd: () => {
        if (recorderRef.current?.state === "recording")
          recorderRef.current.stop();
      },
    });

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  async function send(rawText: string, audioUrl?: string) {
    const text = rawText.trim();
    if (!text || pending) return;
    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      role: "user",
      kind: audioUrl ? "voice" : "text",
      speaker: "Tú",
      text_de: text,
      audioUrl,
    };
    const history = [...messages].map((m) => ({
      speaker: m.role === "user" ? "Du" : m.speaker,
      text_de: m.text_de,
    }));
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setError(null);
    setSuggested([]);
    setPending(true);
    try {
      const res = await authFetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "situation-reply",
          situationTitle: situation.title,
          situationContext: situation.description,
          history,
          userMessage: text,
          locale,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(body.error ?? "No se pudo continuar la conversación.");

      const reply: Msg = {
        id: `a-${Date.now()}`,
        role: "ai",
        kind: Math.random() < VOICE_REPLY_CHANCE ? "voice" : "text",
        speaker: body.reply?.speaker ?? "—",
        text_de: body.reply?.text_de ?? "",
        text_es: body.reply?.text_es,
        vocab: body.vocab,
      };
      setMessages((m) => [
        ...m.map((x) =>
          x.id === userMsg.id ? { ...x, correction: body.correction } : x,
        ),
        reply,
      ]);
      setSuggested(body.options ?? []);
    } catch (err) {
      setMessages((m) => m.filter((x) => x.id !== userMsg.id));
      setInput(audioUrl ? "" : text);
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    sendRef.current = send;
  });

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      cancelledRef.current = false;
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setRecording(false);
        const text = transcriptRef.current.trim();
        if (cancelledRef.current) return;
        if (!text) {
          setError("No se entendió el audio. Inténtalo de nuevo.");
          return;
        }
        const url = URL.createObjectURL(
          new Blob(chunksRef.current, { type: "audio/webm" }),
        );
        sendRef.current(text, url);
      };
      recorder.start();
      recorderRef.current = recorder;
      setError(null);
      setRecording(true);
      start();
    } catch {
      setRecording(false);
      setError("No se pudo acceder al micrófono.");
    }
  }

  function finishRecording() {
    stop();
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  function cancelRecording() {
    cancelledRef.current = true;
    finishRecording();
  }

  function restart() {
    setMessages([initialMessage()]);
    setSuggested(initialSuggestions());
    setInput("");
    setError(null);
  }

  return (
    <section className="-mx-4 flex h-[calc(100dvh-15rem)] min-h-[360px] flex-col overflow-hidden border-y border-stone-800 bg-stone-900/40 sm:mx-0 sm:h-[72dvh] sm:min-h-[480px] sm:rounded-2xl sm:border lg:h-[calc(100dvh-15rem)]">
      <header className="flex items-center gap-3 border-b border-stone-800 px-4 py-2.5 sm:px-5 sm:py-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
          <IconChat size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display truncate text-base leading-tight font-bold sm:text-lg">
            {situation.title}
          </h2>
          <p className="truncate text-xs text-stone-500">
            {situation.description}
          </p>
        </div>
        <button
          onClick={restart}
          aria-label="Reiniciar conversación"
          title="Reiniciar conversación"
          className="rounded-full border border-stone-700 p-2 text-stone-400 transition hover:border-amber-500 hover:text-amber-300"
        >
          <IconRepeat size={15} />
        </button>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5"
      >
        {messages.map((m) => (
          <Bubble key={m.id} msg={m} />
        ))}
        {pending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-stone-800 px-4 py-3.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-stone-400"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2 border-t border-stone-800 p-2.5 sm:p-3">
        {suggested.length > 0 && !recording && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {suggested.map((opt, i) => (
              <button
                key={i}
                onClick={() => send(opt)}
                disabled={pending}
                className="shrink-0 rounded-full border border-stone-700 px-3.5 py-2 text-sm text-stone-300 transition hover:border-amber-500/60 hover:text-amber-300 disabled:opacity-50"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
        {error && <p className="px-1 text-xs text-rose-400">{error}</p>}

        {recording ? (
          <div className="flex items-center gap-3 rounded-2xl bg-stone-950 px-3 py-2">
            <button
              onClick={cancelRecording}
              aria-label="Cancelar grabación"
              className="rounded-full p-2 text-stone-400 transition hover:bg-stone-800 hover:text-rose-300"
            >
              <IconClose size={16} />
            </button>
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" />
            <p className="min-w-0 flex-1 truncate text-sm text-stone-400">
              {transcript || (listening ? "Habla ahora..." : "Grabando...")}
            </p>
            <button
              onClick={finishRecording}
              aria-label="Enviar nota de voz"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-stone-950 transition hover:bg-amber-400"
            >
              <IconSend size={16} />
            </button>
          </div>
        ) : (
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Escribe en alemán..."
              rows={1}
              className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-stone-700 bg-stone-950 px-4 py-2.5 text-base outline-none focus:border-amber-500"
            />
            {input.trim() || !supported ? (
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || pending}
                aria-label="Enviar"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-stone-950 transition hover:bg-amber-400 disabled:opacity-40"
              >
                <IconSend size={16} />
              </button>
            ) : (
              <button
                onClick={startRecording}
                disabled={pending}
                aria-label="Grabar nota de voz"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-stone-950 transition hover:bg-amber-400 disabled:opacity-40"
              >
                <IconMic size={18} />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
