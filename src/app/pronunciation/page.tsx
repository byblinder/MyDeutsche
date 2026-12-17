"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { authFetch } from "@/lib/authFetch";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { compareWords, similarityScore, speakGerman } from "@/lib/speech";
import SpeakButton from "@/components/SpeakButton";
import { getPracticeSentences } from "@/lib/data/flashcards";
import {
  savePronunciationAttempt,
  getRecentPronunciationAttempts,
  uploadPronunciationAudio,
  getPronunciationAudioUrl,
} from "@/lib/data/pronunciation";
import type { PronunciationAttempt } from "@/lib/types/database";
import SectionHeader from "@/components/SectionHeader";
import AudioPlayer from "@/components/AudioPlayer";
import { IconCheck, IconMic, IconPlay, IconRepeat, IconStop, IconVolume } from "@/components/icons";

interface Analysis {
  good: string[];
  improve: { word: string; tip: string }[];
}

interface Practice {
  text: string;
  translation: string;
}

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString("es", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function HistoryRow({
  phrase,
  heard,
  score,
  createdAt,
  audioPath,
  onSelect,
}: {
  phrase: string;
  heard: string;
  score: number;
  createdAt: string;
  audioPath: string | null;
  onSelect: (phrase: string) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  async function toggle() {
    if (!audioPath) return;
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    try {
      if (!audioRef.current) {
        const audio = new Audio(await getPronunciationAudioUrl(audioPath));
        audio.onended = () => setPlaying(false);
        audio.onpause = () => setPlaying(false);
        audioRef.current = audio;
      }
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  const missed = compareWords(phrase, heard).filter((w) => !w.ok);

  return (
    <div className="flex items-start gap-2 rounded-xl px-1 py-2 transition hover:bg-stone-800/60">
      {audioPath ? (
        <button
          onClick={toggle}
          aria-label={playing ? "Parar mi grabación" : "Escuchar mi grabación"}
          title={playing ? "Parar" : "Escuchar mi grabación"}
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-300 transition hover:bg-amber-500/25"
        >
          {playing ? <IconStop size={12} /> : <IconPlay size={12} />}
        </button>
      ) : (
        <span className="h-8 w-8 shrink-0" />
      )}
      <button
        onClick={() => onSelect(phrase)}
        title="Practicar esta frase otra vez"
        className="min-w-0 flex-1 space-y-1 text-left"
      >
        <span className="flex items-baseline justify-between gap-2">
          <span className="min-w-0 truncate text-sm">{phrase}</span>
          <span
            className={`shrink-0 font-mono text-xs ${score > 0.75 ? "text-emerald-400" : "text-amber-400"}`}
          >
            {Math.round(score * 100)}%
          </span>
        </span>
        <span className="block truncate text-xs text-stone-500">
          Se reconoció: <span className="text-stone-400">{heard}</span>
        </span>
        <span className="flex flex-wrap items-center gap-1">
          {missed.slice(0, 4).map((w, i) => (
            <span key={i} className="rounded bg-rose-500/10 px-1.5 py-px text-[11px] text-rose-300">
              {w.word}
            </span>
          ))}
          {missed.length > 4 && (
            <span className="text-[11px] text-stone-500">+{missed.length - 4}</span>
          )}
          <span className="ml-auto font-mono text-[10px] text-stone-600">{formatWhen(createdAt)}</span>
        </span>
      </button>
    </div>
  );
}

function PronunciationContent() {
  const { user } = useAuth();
  const [pool, setPool] = useState<Practice[]>([]);
  const [current, setCurrent] = useState<Practice | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [attemptPhrase, setAttemptPhrase] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [audioSeconds, setAudioSeconds] = useState(0);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [history, setHistory] = useState<PronunciationAttempt[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef(0);
  const transcriptRef = useRef("");
  const processRef = useRef<(blob: Blob) => void>(() => {});

  const { supported, transcript, error, start, stop } =
    useSpeechRecognition({
      // El reconocimiento detecta por sí solo el silencio al final de la
      // frase y termina; en ese momento cerramos también la grabación de
      // audio, tanto si fue automático como si el usuario tocó "Parar".
      onEnd: () => {
        mediaRecorderRef.current?.stop();
        setRecording(false);
      },
    });

  const loadHistory = useCallback(() => {
    if (user) getRecentPronunciationAttempts(user.id).then(setHistory);
  }, [user]);

  useEffect(() => {
    getPracticeSentences().then((fromCards) => {
      setPool(fromCards);
      setCurrent(fromCards[Math.floor(Math.random() * fromCards.length)] ?? null);
    });
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  function resetResult() {
    setAnalysis(null);
    setAnalysisError(null);
    setSaveState("idle");
  }

  function pickRandom() {
    // Never repeat the phrase on screen.
    const others = pool.filter((p) => p.text !== current?.text);
    if (others.length === 0) return;
    setCurrent(others[Math.floor(Math.random() * others.length)]);
    setAudioBlob(null);
    setAudioUrl(null);
    resetResult();
  }

  function repeatPhrase(phrase: string) {
    setCurrent(pool.find((p) => p.text === phrase) ?? { text: phrase, translation: "" });
    setAudioBlob(null);
    setAudioUrl(null);
    resetResult();
  }

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => setElapsed((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  async function startRecording() {
    setElapsed(0);
    setAttemptPhrase(current?.text ?? null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setAudioSeconds((Date.now() - startedAtRef.current) / 1000);
        stream.getTracks().forEach((t) => t.stop());
        processRef.current(blob);
      };
      recorder.start();
      startedAtRef.current = Date.now();
      mediaRecorderRef.current = recorder;
      setAudioUrl(null);
      resetResult();
      setRecording(true);
      start();
    } catch {
      setRecording(false);
    }
  }

  function stopRecording() {
    if (supported) {
      stop();
    } else {
      mediaRecorderRef.current?.stop();
      setRecording(false);
    }
  }

  // El resultado solo vale para la frase con la que se grabó.
  const hasResult = !!current && attemptPhrase === current.text;
  const score = hasResult && transcript ? similarityScore(current.text, transcript) : null;

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  /** Al terminar de grabar: guarda el intento y pide el análisis, sin pasos manuales. */
  async function processAttempt(blob: Blob) {
    const phrase = current?.text;
    const heard = transcriptRef.current.trim();
    if (!phrase || !heard) return;
    const missed = compareWords(phrase, heard)
      .filter((w) => !w.ok)
      .map((w) => w.word);

    setAnalyzing(true);
    setAnalysisError(null);
    const feedback = authFetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "pronunciation-feedback",
        phrase,
        transcript: heard,
        missed,
      }),
    })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.error ?? "No se pudo analizar tu voz.");
        setAnalysis({ good: body.good ?? [], improve: body.improve ?? [] });
      })
      .catch((err) =>
        setAnalysisError(err instanceof Error ? err.message : "Error desconocido."),
      )
      .finally(() => setAnalyzing(false));

    const save = user
      ? (async () => {
          setSaveState("saving");
          try {
            const audioPath = await uploadPronunciationAudio(user.id, blob);
            await savePronunciationAttempt(
              user.id,
              phrase,
              heard,
              similarityScore(phrase, heard) > 0.75,
              audioPath,
            );
            loadHistory();
            setSaveState("saved");
          } catch {
            setSaveState("error");
          }
        })()
      : Promise.resolve();

    await Promise.all([feedback, save]);
  }

  useEffect(() => {
    processRef.current = processAttempt;
  });

  const scored = history
    .filter((h) => h.transcript !== null)
    .map((h) => ({
      id: h.id,
      phrase: h.phrase,
      heard: h.transcript ?? "",
      createdAt: h.created_at,
      audioPath: h.audio_path,
      score: similarityScore(h.phrase, h.transcript ?? ""),
    }));
  const average = scored.length ? scored.reduce((n, h) => n + h.score, 0) / scored.length : null;
  const checks = hasResult && transcript ? compareWords(current.text, transcript) : [];
  const phraseAttempts = current
    ? history
        .filter((h) => h.phrase === current.text && h.transcript !== null)
        .map((h) => ({
          id: h.id,
          score: similarityScore(h.phrase, h.transcript ?? ""),
        }))
        .reverse()
    : [];

  return (
    <div className="animate-fade-in space-y-6">
      <SectionHeader section="pronunciation" />

      <div className="flex items-center justify-between rounded-2xl border border-stone-800 bg-stone-900/50 px-4 py-2.5 lg:hidden">
        <p className="text-sm text-stone-400">
          <span className="font-display mr-1 text-xl font-bold text-stone-100">
            {average === null ? "—" : `${Math.round(average * 100)}%`}
          </span>
          media
        </p>
        <p className="text-sm text-stone-400">
          <span className="font-display mr-1 text-xl font-bold text-stone-100">{scored.length}</span>
          intentos
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {!current ? (
          <p className="text-stone-500">Cargando frases de práctica...</p>
        ) : (
          <section className="min-w-0 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/50">
            <div className="flex items-center justify-between border-b border-stone-800 px-4 py-3 sm:px-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                Frase de práctica
              </p>
              <button
                onClick={pickRandom}
                className="flex items-center gap-1.5 rounded-full border border-stone-700 px-3 py-1 text-xs text-stone-300 transition hover:border-amber-500 hover:text-amber-300"
              >
                <IconRepeat size={13} />
                Otra frase
              </button>
            </div>

            <div className="space-y-3 bg-[radial-gradient(ellipse_at_top,rgb(240_90_45/0.08),transparent_70%)] px-4 py-6 text-center sm:space-y-4 sm:px-10 sm:py-10">
              <p className="font-display text-2xl leading-tight font-bold sm:text-5xl">
                {current.text.split(/\s+/).map((w, i) => (
                  <button
                    key={i}
                    onClick={() => speakGerman(w.replace(/[.,!?¡¿"]/g, ""))}
                    title="Escuchar esta palabra"
                    className="mx-[0.12em] inline-block rounded-lg px-1 transition hover:bg-amber-500/10 hover:text-amber-300"
                  >
                    {w}
                  </button>
                ))}
              </p>
              {current.translation && (
                <p className="text-stone-500 italic">{current.translation}</p>
              )}
              <div className="flex justify-center">
                <SpeakButton
                  getText={() => current.text}
                  label="Escuchar nativo"
                  stopPropagation={false}
                  className="flex items-center gap-2 rounded-full bg-stone-800 px-4 py-2 text-sm font-semibold text-stone-200 transition hover:bg-stone-700 disabled:opacity-50"
                />
              </div>
              <p className="hidden text-xs text-stone-600 sm:block">Toca cualquier palabra para oírla sola.</p>
            </div>

            <div
              className={`relative flex flex-col items-center gap-5 overflow-hidden border-t border-stone-800 px-4 py-8 transition-colors duration-500 sm:gap-6 sm:px-6 sm:py-10 ${
                recording
                  ? "bg-[radial-gradient(ellipse_at_center,rgb(225_29_72/0.14),transparent_70%)]"
                  : "bg-[radial-gradient(ellipse_at_center,rgb(240_90_45/0.10),transparent_70%)]"
              }`}
            >
              <div className="relative">
                {recording ? (
                  <>
                    <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/30" />
                    <span className="absolute -inset-3 animate-pulse rounded-full border border-rose-500/30" />
                  </>
                ) : (
                  <>
                    <span className="absolute -inset-3 rounded-full border border-amber-500/25" />
                    <span className="absolute -inset-6 rounded-full border border-amber-500/10" />
                  </>
                )}
                <button
                  onClick={recording ? stopRecording : startRecording}
                  aria-label={recording ? "Parar grabación" : "Grabar"}
                  className={`relative flex h-20 w-20 items-center justify-center rounded-full shadow-lg sm:h-24 sm:w-24 transition active:scale-95 ${
                    recording
                      ? "bg-rose-600 text-white shadow-rose-900/50"
                      : "bg-amber-500 text-stone-950 shadow-amber-900/40 hover:bg-amber-400"
                  }`}
                >
                  {recording ? (
                    <span className="h-7 w-7 rounded-md bg-white" />
                  ) : (
                    <IconMic size={36} />
                  )}
                </button>
              </div>

              <div className="min-h-[3.25rem] text-center">
                {recording ? (
                  <>
                    <p className="font-mono text-lg text-rose-300">
                      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                      {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}
                    </p>
                    <p className="mx-auto mt-1 max-w-md truncate text-sm text-stone-300">
                      {transcript || "Habla ahora..."}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-stone-200">Toca para grabarte</p>
                    <p className="mt-1 text-xs text-stone-500">
                      Di la frase completa; se detiene sola al terminar.
                    </p>
                  </>
                )}
              </div>
              {!supported && (
                <p className="max-w-sm text-center text-xs text-amber-400">
                  Tu navegador no soporta reconocimiento de voz (funciona mejor en Chrome).
                  Puedes seguir grabando y comparando de oído.
                </p>
              )}
              {error && <p className="text-xs text-rose-400">Error: {error}</p>}
            </div>

            {hasResult && (transcript || audioUrl) && (
              <div className="space-y-4 border-t border-stone-800 p-4 sm:space-y-5 sm:p-6">
                {audioUrl && (
                  <AudioPlayer
                    key={audioUrl}
                    src={audioUrl}
                    blob={audioBlob}
                    durationHint={audioSeconds}
                  />
                )}

                {transcript && (
                  <div className="flex items-start gap-4 rounded-xl bg-stone-950 p-3 sm:gap-5 sm:p-4">
                    {score !== null && (
                      <div className="shrink-0 text-center">
                        <p
                          className={`font-display text-3xl leading-none font-bold sm:text-4xl ${
                            score > 0.75 ? "text-emerald-400" : "text-amber-400"
                          }`}
                        >
                          {Math.round(score * 100)}%
                        </p>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                          coincidencia
                        </p>
                      </div>
                    )}
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {checks.map((c, i) => (
                          <button
                            key={i}
                            onClick={() => speakGerman(c.word)}
                            title="Escuchar esta palabra"
                            className={`rounded-lg px-2 py-0.5 text-sm font-medium transition hover:brightness-125 ${
                              c.ok
                                ? "bg-emerald-500/10 text-emerald-300"
                                : "bg-rose-500/10 text-rose-300 underline decoration-rose-400 decoration-2 underline-offset-4"
                            }`}
                          >
                            {c.word}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-stone-500">
                        Toca una palabra para oírla. Se reconoció: <span className="text-stone-300">{transcript}</span>
                      </p>
                    </div>
                  </div>
                )}

                {analyzing && (
                  <div className="space-y-2" aria-busy="true">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-violet-300 uppercase">
                      Analizando tu voz...
                    </p>
                    <div className="h-14 animate-pulse rounded-xl bg-stone-800/60" />
                  </div>
                )}
                {analysisError && <p className="text-xs text-rose-400">{analysisError}</p>}
                {analysis && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-800/40 bg-emerald-950/20 p-4">
                      <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-emerald-300 uppercase">
                        Lo hiciste bien
                      </p>
                      {analysis.good.length === 0 ? (
                        <p className="text-sm text-stone-500">Aún nada que destacar. ¡Otro intento!</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {analysis.good.map((g, i) => (
                            <button
                              key={i}
                              onClick={() => speakGerman(g)}
                              title="Escuchar esta palabra"
                              className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-sm text-emerald-200 transition hover:bg-emerald-500/25"
                            >
                              <IconCheck size={12} />
                              {g}
                              <IconVolume size={12} className="ml-0.5 opacity-60" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="rounded-xl border border-amber-800/40 bg-amber-950/20 p-4">
                      <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-amber-300 uppercase">
                        A mejorar
                      </p>
                      <ul className="space-y-2">
                        {analysis.improve.map((m, i) => (
                          <li key={i} className="text-sm">
                            <button
                              onClick={() => speakGerman(m.word)}
                              title="Escuchar esta palabra"
                              className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-200 transition hover:bg-amber-500/25"
                            >
                              {m.word}
                              <IconVolume size={12} className="opacity-60" />
                            </button>
                            <span className="text-stone-400"> — {m.tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {phraseAttempts.length > 0 && (
                  <div>
                    <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                      Tus intentos con esta frase
                    </p>
                    <div className="space-y-1.5">
                      {phraseAttempts.map((a, i) => {
                        const prev = i > 0 ? phraseAttempts[i - 1].score : null;
                        const diff = prev === null ? null : Math.round((a.score - prev) * 100);
                        return (
                          <div key={a.id} className="flex items-center gap-3 text-xs">
                            <span className="w-16 shrink-0 text-stone-500">Intento {i + 1}</span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-800">
                              <div
                                className={`h-full rounded-full ${
                                  a.score > 0.75 ? "bg-emerald-400" : "bg-amber-500"
                                }`}
                                style={{ width: `${Math.round(a.score * 100)}%` }}
                              />
                            </div>
                            <span className="w-9 shrink-0 text-right font-mono text-stone-300">
                              {Math.round(a.score * 100)}%
                            </span>
                            <span
                              className={`w-10 shrink-0 font-mono ${
                                diff === null
                                  ? "text-transparent"
                                  : diff >= 0
                                    ? "text-emerald-400"
                                    : "text-rose-400"
                              }`}
                            >
                              {diff === null ? "·" : `${diff >= 0 ? "+" : ""}${diff}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {saveState !== "idle" && (
                  <p
                    className={`text-xs ${saveState === "error" ? "text-rose-400" : "text-stone-500"}`}
                  >
                    {saveState === "saving" && "Guardando intento..."}
                    {saveState === "saved" && "Intento guardado automáticamente."}
                    {saveState === "error" && "No se pudo guardar el intento."}
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        <aside className="space-y-4 lg:sticky lg:top-8">
          <div className="hidden grid-cols-2 gap-3 lg:grid">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
              <p className="font-display text-3xl leading-none font-bold">
                {average === null ? "—" : `${Math.round(average * 100)}%`}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Media reciente
              </p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
              <p className="font-display text-3xl leading-none font-bold">{scored.length}</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                Intentos
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
            <h2 className="mb-2 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
              Historial
            </h2>
            {scored.length === 0 ? (
              <p className="text-sm text-stone-500">
                Aún no hay intentos. Graba tu primera frase.
              </p>
            ) : (
              <div className="space-y-0.5">
                {scored.map((h) => (
                  <HistoryRow
                    key={h.id}
                    phrase={h.phrase}
                    heard={h.heard}
                    score={h.score}
                    createdAt={h.createdAt}
                    audioPath={h.audioPath}
                    onSelect={repeatPhrase}
                  />
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function PronunciationPage() {
  return (
    <RequireAuth>
      <PronunciationContent />
    </RequireAuth>
  );
}
