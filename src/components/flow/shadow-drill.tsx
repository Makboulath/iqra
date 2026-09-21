import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ayahAudioFallback, ayahAudioUrl } from "@/lib/quran/audio";
import { getSurah, splitWords } from "@/lib/quran/surahs";
import { cn } from "@/lib/utils";

export function ShadowDrill({ surahId, speed }: { surahId: string; speed: number }) {
  const surah = getSurah(surahId);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [ayahI, setAyahI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [wordIndex, setWordIndex] = useState(-1);
  const playingRef = useRef(false);

  const ayah = surah?.ayahs[ayahI];
  const words = ayah ? splitWords(ayah.ar) : [];

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (!surah || !ayah) return;
    const audio = new Audio(ayahAudioUrl(surah.number, ayah.n));
    audio.playbackRate = speed;
    audio.preload = "auto";
    audioRef.current = audio;
    let usedFallback = false;

    const onTime = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      const p = audio.currentTime / audio.duration;
      const i = Math.min(words.length - 1, Math.floor(p * words.length));
      setWordIndex(i);
    };
    const onEnd = () => {
      if (ayahI < surah.ayahs.length - 1 && playingRef.current) {
        setAyahI((n) => n + 1);
        setWordIndex(-1);
      } else {
        setPlaying(false);
        setWordIndex(words.length - 1);
      }
    };
    const onErr = () => {
      if (usedFallback) return;
      usedFallback = true;
      audio.src = ayahAudioFallback(ayah.global);
      audio.playbackRate = speed;
      audio.load();
      if (playingRef.current) audio.play().catch(() => setPlaying(false));
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onErr);

    if (playingRef.current) {
      audio.play().catch(() => setPlaying(false));
    }

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onErr);
      audioRef.current = null;
    };
  }, [surah, ayah, ayahI, speed, words.length]);

  if (!surah || !ayah) return null;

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

  const restart = async () => {
    setWordIndex(-1);
    setPlaying(true);
    if (ayahI === 0) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        try {
          await audio.play();
        } catch {
          setPlaying(false);
        }
      }
      return;
    }
    setAyahI(0);
  };

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium tracking-wide text-subtle">
        Ombre · {speed.toString().replace(".", ",")}× · verset {ayah.n} / {surah.ayahs.length}
      </p>
      <p className="ar-verse mt-4 text-3xl text-fg" lang="ar">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className={cn(wordIndex === i ? "text-accent" : "text-fg")}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={toggle} className="min-w-28">
          {playing ? <Pause className="size-3.5" /> : <Play className="ml-0.5 size-3.5" />}
          {playing ? "Pause" : "Suivre"}
        </Button>
        <Button variant="secondary" onClick={restart}>
          Depuis le début
        </Button>
      </div>
      <p className="mt-4 text-sm text-muted">
        Ta voix par-dessus la sienne. L’œil déjà sur le mot d’après.
      </p>
    </section>
  );
}
