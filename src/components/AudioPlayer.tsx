"use client";

import { useEffect, useRef, useState } from "react";
import { IconPlay, IconStop } from "@/components/icons";

const BARS = 48;
const SPEEDS = [1, 0.75, 0.5];

function fallbackPeaks(seed: string) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: BARS }, () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return 0.25 + (h % 75) / 100;
  });
}

/** Barras de volumen reales sacadas del propio audio grabado. */
async function computePeaks(blob: Blob): Promise<number[]> {
  const ctx = new AudioContext();
  try {
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
    const data = buf.getChannelData(0);
    const step = Math.max(1, Math.floor(data.length / BARS));
    const peaks = Array.from({ length: BARS }, (_, i) => {
      let sum = 0;
      for (let k = i * step; k < Math.min(data.length, (i + 1) * step); k++) {
        sum += data[k] * data[k];
      }
      return Math.sqrt(sum / step);
    });
    const max = Math.max(...peaks, 0.0001);
    return peaks.map((p) => Math.max(0.12, p / max));
  } finally {
    ctx.close();
  }
}

function fmt(sec: number) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Reproductor propio: forma de onda real, barra clicable para saltar,
 * tiempo y velocidad (1x / 0.75x / 0.5x) para oírse con calma. */
export default function AudioPlayer({
  src,
  blob,
  durationHint,
  label = "Tu voz",
}: {
  src: string;
  blob?: Blob | null;
  /** Segundos; los webm grabados en el navegador no declaran su duración. */
  durationHint?: number;
  label?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [peaks, setPeaks] = useState<number[]>(() => fallbackPeaks(src));
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(durationHint ?? 0);
  const [speedIdx, setSpeedIdx] = useState(0);

  useEffect(() => {
    if (!blob) return;
    let active = true;
    computePeaks(blob)
      .then((p) => active && setPeaks(p))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [blob]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.playbackRate = SPEEDS[speedIdx];
      audio.play().catch(() => setPlaying(false));
    }
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audio.currentTime = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) * duration;
    setTime(audio.currentTime);
  }

  function cycleSpeed() {
    const next = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(next);
    if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next];
  }

  const progress = duration ? Math.min(1, time / duration) : 0;

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-stone-800 bg-stone-950 p-3 pr-4">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
      />
      <button
        onClick={toggle}
        aria-label={playing ? "Pausar" : "Reproducir"}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-stone-950 transition hover:bg-amber-400 active:scale-95"
      >
        {playing ? <IconStop size={16} /> : <IconPlay size={16} />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
            {label}
          </span>
          <span className="font-mono text-[11px] text-stone-400">
            {fmt(time)} / {fmt(duration)}
          </span>
        </div>
        <div
          onClick={seek}
          role="slider"
          aria-label="Posición"
          aria-valuenow={Math.round(progress * 100)}
          className="flex h-9 cursor-pointer items-center gap-[2px]"
        >
          {peaks.map((p, i) => (
            <span
              key={i}
              className={`flex-1 rounded-full transition-colors ${
                i / BARS < progress ? "bg-amber-400" : "bg-stone-700"
              }`}
              style={{ height: `${p * 100}%` }}
            />
          ))}
        </div>
      </div>
      <button
        onClick={cycleSpeed}
        aria-label="Cambiar velocidad"
        className="w-12 shrink-0 rounded-full border border-stone-700 py-1 text-xs font-semibold text-stone-300 transition hover:border-amber-500 hover:text-amber-300"
      >
        {SPEEDS[speedIdx]}x
      </button>
    </div>
  );
}
