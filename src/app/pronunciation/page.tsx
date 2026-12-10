"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { compareWords, similarityScore, speakGerman } from "@/lib/speech";
import SpeakButton from "@/components/SpeakButton";
import { getAllDecksWithCards } from "@/lib/data/flashcards";
import {
  savePronunciationAttempt,
  getRecentPronunciationAttempts,
  uploadPronunciationAudio,
} from "@/lib/data/pronunciation";
import type { PronunciationAttempt } from "@/lib/types/database";
import PageHeader from "@/components/PageHeader";
import AudioPlayer from "@/components/AudioPlayer";
import { IconCheck, IconMic, IconRepeat, IconVolume } from "@/components/icons";

interface Analysis {
  good: string[];
  improve: { word: string; tip: string }[];
}

interface Practice {
  text: string;
  translation: string;
}

function AttemptRow({
  phrase,
  score,
  onSelect,
}: {
  phrase: string;
  score: number;
  onSelect: (phrase: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(phrase)}
      title="Practicar esta frase otra vez"
      className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-stone-800/60"
    >
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          score > 0.75 ? "bg-emerald-400" : "bg-amber-500"
        }`}
      />
      <span className="min-w-0 flex-1 truncate text-sm">{phrase}</span>
      <span className="font-mono text-xs text-stone-400">{Math.round(score * 100)}%</span>
    </button>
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

  const { supported, listening, transcript, error, start, stop } =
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
    getAllDecksWithCards().then(({ cards }) => {
      const fromCards = cards
        .filter((c) => c.example_sentence)
        .map((c) => ({
          text: c.example_sentence!,
          translation: c.example_translation ?? "",
        }));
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

  const pickRandom = useCallback(() => {
    if (pool.length === 0) return;
    setCurrent(pool[Math.floor(Math.random() * pool.length)]);
    setAudioBlob(null);
    setAudioUrl(null);
    resetResult();
  }, [pool]);

  function repeatPhrase(phrase: string) {
    const fromPool = pool.find((p) => p.text === phrase);
    setCurrent(fromPool ?? { text: phrase, translation: "" });
    setAudioBlob(null);
    setAudioUrl(null);
    resetResult();
  }

  async function startRecording() {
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
    const feedback = fetch("/api/generate", {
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
    .map((h) => ({ id: h.id, phrase: h.phrase, score: similarityScore(h.phrase, h.transcript ?? "") }));
  const average = scored.length ? scored.reduce((n, h) => n + h.score, 0) / scored.length : null;
  // Frases cuyo último intento sigue por debajo del 75 %, las peores primero.
  const latestByPhrase = new Map<string, (typeof scored)[number]>();
  for (const h of scored) if (!latestByPhrase.has(h.phrase)) latestByPhrase.set(h.phrase, h);
  const toReview = [...latestByPhrase.values()]
    .filter((h) => h.score <= 0.75)
    .sort((x, y) => x.score - y.score)
    .slice(0, 5);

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
      <PageHeader
        eyebrow="Voz"
        title="Pronunciación"
        subtitle="Escucha, grábate y compara. Practica en voz alta como si hablaras con alguien de verdad."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {!current ? (
          <p className="text-stone-500">Cargando frases de práctica...</p>
        ) : (
          <section className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/50">
            <div className="flex items-center justify-between border-b border-stone-800 px-6 py-3">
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

            <div className="space-y-4 px-6 py-8 text-center sm:px-10">
              <p className="font-display text-3xl leading-tight font-bold sm:text-4xl">
                {current.text}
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
            </div>

            <div className="flex flex-col items-center gap-3 border-t border-stone-800 bg-stone-950/40 px-6 py-8">
              <button
                onClick={recording ? stopRecording : startRecording}
                aria-label={recording ? "Parar grabación" : "Grabar"}
                className={`flex h-20 w-20 items-center justify-center rounded-full transition active:scale-95 ${
                  recording
                    ? "pulse-ring bg-rose-600 text-white"
                    : "bg-amber-500 text-stone-950 hover:bg-amber-400"
                }`}
              >
                {recording ? (
                  <span className="h-6 w-6 rounded-sm bg-white" />
                ) : (
                  <IconMic size={32} />
                )}
              </button>
              <p className="text-sm text-stone-400">
                {recording
                  ? listening
                    ? "Escuchando... se detiene sola al terminar la frase."
                    : "Grabando... toca para parar."
                  : "Toca para grabarte"}
              </p>
              {!supported && (
                <p className="max-w-sm text-center text-xs text-amber-400">
                  Tu navegador no soporta reconocimiento de voz (funciona mejor en Chrome).
                  Puedes seguir grabando y comparando de oído.
                </p>
              )}
              {error && <p className="text-xs text-rose-400">Error: {error}</p>}
            </div>

            {hasResult && (transcript || audioUrl) && (
              <div className="space-y-5 border-t border-stone-800 p-6">
                {audioUrl && (
                  <AudioPlayer
                    key={audioUrl}
                    src={audioUrl}
                    blob={audioBlob}
                    durationHint={audioSeconds}
                  />
                )}

                {transcript && (
                  <div className="flex items-start gap-5 rounded-xl bg-stone-950 p-4">
                    {score !== null && (
                      <div className="shrink-0 text-center">
                        <p
                          className={`font-display text-4xl leading-none font-bold ${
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
                                : "bg-rose-500/10 text-rose-300 underline decoration-rose-400/60 decoration-wavy underline-offset-4"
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
          <div className="grid grid-cols-2 gap-3">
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

          {toReview.length > 0 && (
            <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/40 to-amber-950/5 p-4">
              <h2 className="mb-2 font-mono text-[11px] tracking-[0.2em] text-amber-300/80 uppercase">
                Para repasar
              </h2>
              <div className="space-y-0.5">
                {toReview.map((h) => (
                  <AttemptRow key={h.id} phrase={h.phrase} score={h.score} onSelect={repeatPhrase} />
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
            <h2 className="mb-2 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
              Últimos intentos
            </h2>
            {scored.length === 0 ? (
              <p className="text-sm text-stone-500">
                Aún no hay intentos. Graba tu primera frase y aparecerá aquí.
              </p>
            ) : (
              <div className="space-y-0.5">
                {scored.slice(0, 5).map((h) => (
                  <AttemptRow key={h.id} phrase={h.phrase} score={h.score} onSelect={repeatPhrase} />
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
