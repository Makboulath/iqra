import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ayahAudioFallback, ayahAudioUrl } from "@/lib/quran/audio";
import type { Ayah } from "@/lib/quran/surahs";
import { splitWords } from "@/lib/quran/surahs";
import { cn } from "@/lib/utils";
import { VoiceRecorder } from "./voice-recorder";

type Props = {
  surahNumber: number;
  ayah: Ayah;
  onRated?: (rating: "good" | "retry") => void;
  compact?: boolean;
};

export function AyahPlayer({ surahNumber, ayah, onRated, compact }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(-1);
  const [speed, setSpeed] = useState<0.75 | 1>(1);
  const words = splitWords(ayah.ar);

  useEffect(() => {
    const audio = new Audio(ayahAudioUrl(surahNumber, ayah.n));
    audio.preload = "metadata";
    audioRef.current = audio;
    let usedFallback = false;

    const onTime = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      const p = audio.currentTime / audio.duration;
      setProgress(p);
      const i = Math.min(words.length - 1, Math.floor(p * words.length));
      setWordIndex(i);
    };
    const onEnd = () => {
      setPlaying(false);
      setProgress(1);
      setWordIndex(words.length - 1);
    };
    const onErr = () => {
      if (usedFallback) return;
      usedFallback = true;
      audio.src = ayahAudioFallback(ayah.global);
      audio.load();
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onErr);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onErr);
      audioRef.current = null;
    };
  }, [surahNumber, ayah.n, ayah.global, words.length]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const replay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setProgress(0);
    setWordIndex(0);
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <article className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] sm:p-5">
      <p className="mb-1 text-xs font-medium tracking-wide text-subtle">Verset {ayah.n}</p>
      <p className="ar-verse text-3xl text-fg sm:text-4xl" lang="ar">
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className={cn(
              "transition-colors duration-[var(--motion-quick)]",
              wordIndex === i ? "text-accent" : "text-fg",
            )}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      {!compact && (
        <>
          <p className="mt-3 text-sm italic text-muted">{ayah.tr}</p>
          <p className="mt-1 text-sm text-fg/80">{ayah.fr}</p>
        </>
      )}

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-border">
        <div
          className="h-full bg-accent transition-[width] duration-[var(--motion-micro)] ease-linear"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button onClick={toggle} size="sm" className="min-w-24">
          {playing ? <Pause className="size-3.5" /> : <Play className="ml-0.5 size-3.5" />}
          {playing ? "Pause" : "Écouter"}
        </Button>
        <Button onClick={replay} size="icon-sm" variant="secondary" aria-label="Rejouer">
          <RotateCcw className="size-3.5" />
        </Button>
        <div className="ml-auto flex rounded-lg bg-paper p-0.5 shadow-[var(--shadow-border)]">
          {([0.75, 1] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={cn(
                "h-8 rounded-md px-2.5 text-xs font-medium tabular-nums",
                speed === s ? "bg-surface text-fg" : "text-muted",
              )}
            >
              {s === 1 ? "1×" : "0,75×"}
            </button>
          ))}
        </div>
      </div>

      <VoiceRecorder />

      {onRated && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={() => onRated("retry")}>
            À revoir
          </Button>
          <Button onClick={() => onRated("good")}>C’est net</Button>
        </div>
      )}
    </article>
  );
}
