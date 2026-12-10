"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { similarityScore } from "@/lib/speech";
import SpeakButton from "@/components/SpeakButton";
import { getAllDecksWithCards } from "@/lib/data/flashcards";
import {
  savePronunciationAttempt,
  getRecentPronunciationAttempts,
  uploadPronunciationAudio,
  getPronunciationAudioUrl,
} from "@/lib/data/pronunciation";
import type { PronunciationAttempt } from "@/lib/types/database";
import PageHeader from "@/components/PageHeader";
import { IconMic, IconRepeat, IconSparkles, IconVolume } from "@/components/icons";

interface Practice {
  text: string;
  translation: string;
}

function HistoryItem({
  attempt,
  onRepeat,
}: {
  attempt: PronunciationAttempt;
  onRepeat: (phrase: string) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  async function handlePlay() {
    if (!attempt.audio_path) return;
    setPlaying(true);
    try {
      const url = audioUrl ?? (await getPronunciationAudioUrl(attempt.audio_path));
      setAudioUrl(url);
      new Audio(url).play();
    } finally {
      setPlaying(false);
    }
  }

  const state =
    attempt.is_match === null ? "none" : attempt.is_match ? "ok" : "review";
  return (
    <div className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-stone-800/60">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          state === "ok"
            ? "bg-emerald-400"
            : state === "review"
              ? "bg-amber-500"
              : "bg-stone-600"
        }`}
        title={state === "ok" ? "Bien" : state === "review" ? "Revisar" : "Sin nota"}
      />
      <span className="min-w-0 flex-1 truncate text-sm">{attempt.phrase}</span>
      <div className="flex shrink-0 items-center gap-1">
        {attempt.audio_path && (
          <button
            onClick={handlePlay}
            disabled={playing}
            aria-label="Escuchar grabación"
            className="rounded-full p-1.5 text-stone-400 transition hover:bg-stone-700 hover:text-amber-300 disabled:opacity-50"
          >
            <IconVolume size={15} />
          </button>
        )}
        <button
          onClick={() => onRepeat(attempt.phrase)}
          aria-label="Repetir esta frase"
          className="rounded-full p-1.5 text-stone-400 transition hover:bg-stone-700 hover:text-amber-300"
        >
          <IconRepeat size={15} />
        </button>
      </div>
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
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<PronunciationAttempt[]>([]);
  const [tips, setTips] = useState<string[] | null>(null);
  const [loadingTips, setLoadingTips] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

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
    loadHistory();
  }, [loadHistory]);

  const pickRandom = useCallback(() => {
    if (pool.length === 0) return;
    setCurrent(pool[Math.floor(Math.random() * pool.length)]);
    setAudioBlob(null);
    setAudioUrl(null);
    setTips(null);
  }, [pool]);

  function repeatPhrase(phrase: string) {
    const fromPool = pool.find((p) => p.text === phrase);
    setCurrent(fromPool ?? { text: phrase, translation: "" });
    setAudioBlob(null);
    setAudioUrl(null);
    setTips(null);
  }

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setAudioUrl(null);
      setTips(null);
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

  const score = current && transcript ? similarityScore(current.text, transcript) : null;

  async function handleSaveAttempt() {
    if (!user || !current) return;
    setSaving(true);
    try {
      let audioPath: string | null = null;
      if (audioBlob) audioPath = await uploadPronunciationAudio(user.id, audioBlob);
      await savePronunciationAttempt(
        user.id,
        current.text,
        transcript || null,
        score !== null ? score > 0.75 : null,
        audioPath
      );
      loadHistory();
    } finally {
      setSaving(false);
    }
  }

  async function handleGetTips() {
    if (!current) return;
    setLoadingTips(true);
    setTips(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "pronunciation-feedback",
          phrase: current.text,
          transcript,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No se pudo generar el consejo.");
      setTips(body.tips ?? []);
    } catch (err) {
      setTips([err instanceof Error ? err.message : "Error desconocido."]);
    } finally {
      setLoadingTips(false);
    }
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow="Voz"
        title="Pronunciación"
        subtitle="Escucha, grábate y compara. Practica en voz alta como si hablaras con alguien de verdad."
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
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

            {(transcript || audioUrl || tips) && (
              <div className="space-y-4 border-t border-stone-800 p-6">
                {transcript && (
                  <div className="flex items-center gap-5 rounded-xl bg-stone-950 p-4">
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
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                        Se reconoció
                      </p>
                      <p className="text-sm">{transcript}</p>
                      {score !== null && (
                        <p
                          className={`mt-1 text-sm font-semibold ${
                            score > 0.75 ? "text-emerald-400" : "text-amber-400"
                          }`}
                        >
                          {score > 0.75 ? "¡Bien dicho!" : "Casi: escucha al nativo y repite"}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {audioUrl && <audio controls src={audioUrl} className="w-full" />}

                {(transcript || audioUrl) && (
                  <div className="flex flex-wrap gap-2">
                    {user && (
                      <button
                        onClick={handleSaveAttempt}
                        disabled={saving}
                        className="flex-1 rounded-xl bg-amber-500 py-2.5 text-sm font-bold tracking-wide text-stone-950 uppercase hover:bg-amber-400 disabled:opacity-50"
                      >
                        {saving ? "Guardando..." : "Guardar intento"}
                      </button>
                    )}
                    <button
                      onClick={handleGetTips}
                      disabled={loadingTips}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-bold tracking-wide uppercase hover:bg-violet-500 disabled:opacity-50"
                    >
                      <IconSparkles size={14} />
                      {loadingTips ? "Pensando..." : "Consejo de la IA"}
                    </button>
                  </div>
                )}

                {tips && tips.length > 0 && (
                  <div className="rounded-xl border border-violet-800/40 bg-violet-950/20 p-4">
                    <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-violet-300 uppercase">
                      Cómo mejorar
                    </p>
                    <ul className="list-disc space-y-1 pl-4 text-sm text-stone-300">
                      {tips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
            <h2 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
              Intentos recientes
            </h2>
            {history.length === 0 ? (
              <p className="text-sm text-stone-500">
                Aún no hay intentos. Guarda el primero y aparecerá aquí.
              </p>
            ) : (
              <div className="space-y-1">
                {history.map((h) => (
                  <HistoryItem key={h.id} attempt={h} onRepeat={repeatPhrase} />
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
