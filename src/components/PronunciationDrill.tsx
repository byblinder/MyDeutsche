"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { compareWords, similarityScore, speakGerman } from "@/lib/speech";
import { useVoiceRecorder, type VoiceResult } from "@/lib/useVoiceRecorder";
import { haptic } from "@/lib/feedback";
import SpeakButton from "@/components/SpeakButton";
import BottomBar from "@/components/BottomBar";
import { IconMic } from "@/components/icons";

export interface DrillPhrase {
  text: string;
  translation: string | null;
}

/** Match needed to count a phrase as well said, as in the pronunciation section. */
const GOOD_SCORE = 0.75;

/**
 * Listen-and-repeat for a lesson: hear the phrase, record yourself, see which
 * words were understood. Every phrase can be skipped; nothing here is graded.
 */
export default function PronunciationDrill({ phrases, onDone }: { phrases: DrillPhrase[]; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [heard, setHeard] = useState<{ index: number; text: string } | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  // The phrase a recording belongs to, in case the learner moves on while it is transcribed.
  const recordingFor = useRef(0);

  const onRecorded = useCallback((r: VoiceResult) => {
    if (r.text) setHeard({ index: recordingFor.current, text: r.text });
  }, []);
  const voice = useVoiceRecorder(onRecorded);
  const recording = voice.status === "recording";
  const transcribing = voice.status === "transcribing";

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [recording]);

  const phrase = phrases[index];
  const last = index === phrases.length - 1;
  const result = heard?.index === index ? heard.text : null;
  const score = result ? similarityScore(phrase.text, result) : null;
  const checks = result ? compareWords(phrase.text, result) : null;
  const good = score !== null && score > GOOD_SCORE;
  const missed = checks?.some((c) => !c.ok) ?? false;
  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));

  useEffect(() => {
    if (score !== null) haptic(good ? "ok" : "tap");
  }, [score, good]);

  function toggleRecording() {
    if (recording) {
      voice.stop();
      return;
    }
    recordingFor.current = index;
    setHeard(null);
    setStartedAt(Date.now());
    setNow(Date.now());
    void voice.start();
  }

  function next() {
    voice.cancel();
    if (last) onDone();
    else setIndex(index + 1);
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-center text-sm text-stone-400">Escucha la frase y repítela en voz alta.</p>
        <div className="flex gap-1.5" aria-label={`Frase ${index + 1} de ${phrases.length}`}>
          {phrases.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i < index ? "bg-sky-500" : i === index ? "bg-sky-400" : "bg-stone-800"
              }`}
            />
          ))}
        </div>
      </div>

      <section className="overflow-hidden rounded-3xl border border-stone-800 bg-stone-900/50">
        <div className="space-y-3 px-5 pt-6 pb-5 text-center">
          <p lang="de" className="font-display text-2xl leading-snug font-bold">
            {phrase.text.split(/\s+/).map((word, i) => {
              const ok = checks?.[i]?.ok;
              return (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <button
                    onClick={() => speakGerman(word.replace(/[.,!?¡¿"«»]/g, ""))}
                    title="Escuchar esta palabra"
                    className={`inline-block rounded-lg px-0.5 transition ${
                      ok === undefined
                        ? "active:bg-sky-500/15"
                        : ok
                          ? "text-emerald-300"
                          : "text-rose-300 underline decoration-rose-400 decoration-2 underline-offset-4"
                    }`}
                  >
                    {word}
                  </button>
                </Fragment>
              );
            })}
          </p>
          {phrase.translation && <p className="text-sm text-stone-500 italic">{phrase.translation}</p>}
          <div className="flex justify-center pt-1">
            <SpeakButton
              key={phrase.text}
              getText={() => phrase.text}
              label="1 · Escuchar"
              iconSize={16}
              stopPropagation={false}
              className="flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-5 py-2.5 text-sm font-semibold text-sky-200 transition active:scale-95 disabled:opacity-50"
            />
          </div>
        </div>

        <div
          className={`flex flex-col items-center gap-4 border-t border-stone-800 px-5 py-7 transition-colors ${
            recording ? "bg-rose-500/5" : ""
          }`}
        >
          <div className="relative">
            {recording ? (
              <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/30" />
            ) : (
              <span className="absolute -inset-2.5 rounded-full border border-amber-500/25" />
            )}
            <button
              onClick={toggleRecording}
              disabled={transcribing}
              aria-label={recording ? "Parar la grabación" : "Grabarme diciendo la frase"}
              className={`relative flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition active:scale-95 disabled:opacity-50 ${
                recording ? "bg-rose-600 text-white shadow-rose-900/50" : "bg-amber-500 text-stone-950 shadow-amber-900/40"
              }`}
            >
              {recording ? <span className="h-7 w-7 rounded-md bg-white" /> : <IconMic size={34} />}
            </button>
          </div>
          <div className="min-h-[2.75rem] text-center" aria-live="polite">
            {recording ? (
              <>
                <p className="font-mono text-rose-300">
                  <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                  0:{String(elapsed).padStart(2, "0")}
                </p>
                <p className="text-sm text-stone-300">Habla ahora. Toca para parar.</p>
              </>
            ) : transcribing ? (
              <p className="animate-pulse pt-2 font-semibold text-stone-300">Escuchándote…</p>
            ) : (
              <>
                <p className="font-semibold text-stone-200">{result ? "Toca para intentarlo otra vez" : "2 · Toca y repite"}</p>
                <p className="text-xs text-stone-500">Di la frase entera y vuelve a tocar para parar.</p>
              </>
            )}
          </div>
          {voice.error && !recording && (
            <p role="alert" className="max-w-xs text-center text-sm text-rose-400">
              {voice.error}
            </p>
          )}
        </div>

        {result && score !== null && (
          <div
            className={`animate-fade-in flex items-center gap-4 border-t px-5 py-4 ${
              good ? "border-emerald-900/60 bg-emerald-950/30" : "border-amber-900/50 bg-amber-950/20"
            }`}
          >
            <p className={`font-display text-3xl font-bold ${good ? "text-emerald-400" : "text-amber-400"}`}>
              {Math.round(score * 100)}%
            </p>
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-stone-100">{good ? "¡Bien dicho!" : "Casi."}</p>
              <p className="text-stone-400">
                {!good
                  ? "Las palabras en rojo no se entendieron: tócalas para oírlas y repite."
                  : missed
                    ? "Se te entiende. Toca la palabra en rojo para oírla y afínala."
                    : "Se te entiende perfectamente."}
              </p>
              <p className="mt-1 truncate text-xs text-stone-500">
                Se entendió: <span lang="de">«{result}»</span>
              </p>
            </div>
          </div>
        )}
      </section>

      <button onClick={onDone} className="w-full py-2 text-sm text-stone-500 active:text-stone-300">
        Saltar práctica de voz
      </button>

      <BottomBar className="z-50 border-t border-stone-800 bg-stone-950 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-2xl">
          <button
            onClick={next}
            className={`w-full rounded-2xl py-3.5 text-base font-bold transition active:scale-[0.98] disabled:opacity-40 ${
              result ? "bg-amber-500 text-stone-950" : "border border-stone-700 text-stone-300"
            }`}
          >
            {result ? (last ? "Continuar" : "Siguiente frase") : last ? "Saltar y continuar" : "Saltar esta frase"}
          </button>
        </div>
      </BottomBar>
    </div>
  );
}
