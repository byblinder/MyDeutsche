"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { authFetch } from "@/lib/authFetch";

export type VoiceStatus = "idle" | "recording" | "transcribing";

export interface VoiceResult {
  blob: Blob;
  /** What was understood, in German; empty if nothing was understood. */
  text: string;
  seconds: number;
}

/** Recordings stop on their own after this long, unless the caller sets another limit. */
const MAX_SECONDS = 20;
/** Shorter than this is an accidental tap, not speech. */
const MIN_MS = 500;

function micErrorMessage(err: unknown): string {
  const name = err instanceof DOMException ? err.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") {
    return "No hay permiso para usar el micrófono. Actívalo en los ajustes del navegador y vuelve a intentarlo.";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "No se encontró ningún micrófono.";
  }
  if (name === "NotReadableError" || name === "AbortError") {
    return "El micrófono está ocupado por otra app. Ciérrala y vuelve a intentarlo.";
  }
  return "No se pudo usar el micrófono.";
}

function extensionFor(mime: string) {
  if (mime.includes("mp4") || mime.includes("aac")) return "mp4";
  if (mime.includes("ogg")) return "ogg";
  return "webm";
}

async function transcribe(blob: Blob): Promise<string> {
  const form = new FormData();
  form.append("audio", blob, `audio.${extensionFor(blob.type)}`);
  const res = await authFetch("/api/transcribe", { method: "POST", body: form });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? "No se pudo entender el audio.");
  return typeof body.text === "string" ? body.text : "";
}

/**
 * Records from the microphone and transcribes on the server. One path for
 * every browser: the Web Speech API is not reliable on iOS Safari (works once
 * per tab, breaks after audio playback, competes with MediaRecorder).
 */
export function useVoiceRecorder(onDone: (result: VoiceResult) => void, maxSeconds = MAX_SECONDS) {
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelledRef = useRef(false);
  const onDoneRef = useRef(onDone);
  const busyRef = useRef(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  const releaseMic = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(
    () => () => {
      cancelledRef.current = true;
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      releaseMic();
    },
    [releaseMic]
  );

  const stop = useCallback(() => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }, []);

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    stop();
  }, [stop]);

  const start = useCallback(async () => {
    if (busyRef.current) return;
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Este navegador no permite grabar audio.");
      return;
    }
    busyRef.current = true;
    setError(null);
    cancelledRef.current = false;

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      busyRef.current = false;
      setError(micErrorMessage(err));
      return;
    }

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream);
    } catch {
      stream.getTracks().forEach((t) => t.stop());
      busyRef.current = false;
      setError("Este navegador no permite grabar audio.");
      return;
    }

    const chunks: Blob[] = [];
    const startedAt = Date.now();
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = async () => {
      releaseMic();
      const ms = Date.now() - startedAt;
      const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || "audio/webm" });
      if (cancelledRef.current) {
        busyRef.current = false;
        setStatus("idle");
        return;
      }
      if (ms < MIN_MS || blob.size === 0) {
        busyRef.current = false;
        setStatus("idle");
        setError("Grabación demasiado corta. Mantén la grabación mientras hablas y toca de nuevo para parar.");
        return;
      }
      setStatus("transcribing");
      let text = "";
      try {
        text = await transcribe(blob);
        if (!text) setError("No se entendió nada. Habla un poco más cerca del micrófono.");
      } catch (err) {
        setError(err instanceof Error ? err.message : "No se pudo entender el audio.");
      }
      busyRef.current = false;
      setStatus("idle");
      if (!cancelledRef.current) onDoneRef.current({ blob, text, seconds: ms / 1000 });
    };

    streamRef.current = stream;
    recorderRef.current = recorder;
    recorder.start();
    setStatus("recording");
    timerRef.current = setTimeout(() => {
      if (recorder.state === "recording") recorder.stop();
    }, maxSeconds * 1000);
  }, [releaseMic, maxSeconds]);

  return { status, error, start, stop, cancel, maxSeconds };
}
