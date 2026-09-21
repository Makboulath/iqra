import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ayahAudioUrl } from "@/lib/quran/audio";
import { formatDuration } from "@/lib/quran/fluency";
import { getSurah } from "@/lib/quran/surahs";
import { useProgress } from "@/lib/progress-store";

type Phase = "idle" | "running" | "done";

export function PaceDrill({ surahId, targetSec }: { surahId: string; targetSec: number }) {
  const surah = getSurah(surahId);
  const savePace = useProgress((s) => s.savePace);
  const best = useProgress((s) => s.paceRecords[surahId]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const started = useRef(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const tick = () => {
    setElapsed((Date.now() - started.current) / 1000);
    raf.current = requestAnimationFrame(tick);
  };

  const start = () => {
    started.current = Date.now();
    setElapsed(0);
    setPhase("running");
    raf.current = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(raf.current);
    const sec = (Date.now() - started.current) / 1000;
    setElapsed(sec);
    setPhase("done");
    savePace(surahId, sec);
  };

  const playModel = async () => {
    if (!surah) return;
    for (const ayah of surah.ayahs) {
      await playOnce(ayahAudioUrl(surah.number, ayah.n));
    }
  };

  if (!surah) return null;
  const delta = elapsed - targetSec;
  const clean = phase === "done" && elapsed <= targetSec + 4;

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-arabic text-xl text-fg" dir="rtl">
            {surah.nameAr}
          </p>
          <p className="text-sm text-muted">
            Cible {targetSec} s · {best !== undefined ? `record ${formatDuration(best)}` : "pas encore de record"}
          </p>
        </div>
        <p className="font-display text-3xl tabular-nums tracking-tight">
          {phase === "idle" ? "0 s" : formatDuration(elapsed)}
        </p>
      </div>

      <div className="mt-5 space-y-4 rounded-xl bg-paper px-4 py-5">
        {surah.ayahs.map((a) => (
          <p key={a.n} className="ar-verse text-2xl text-fg sm:text-3xl" lang="ar">
            {a.ar}
          </p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {phase !== "running" ? (
          <Button className="flex-1" onClick={start}>
            {phase === "done" ? "Recommencer" : "C’est parti"}
          </Button>
        ) : (
          <Button className="flex-1" onClick={stop}>
            J’ai fini
          </Button>
        )}
        <Button variant="secondary" onClick={playModel}>
          Modèle
        </Button>
      </div>

      {phase === "done" && (
        <p className="mt-4 text-sm leading-relaxed text-fg/85">
          {clean
            ? `Propre. ${formatDuration(elapsed)}, dans la cible. Le tajwīd tenait-il jusqu’au bout ?`
            : delta > 0
              ? `${formatDuration(elapsed)}. ${Math.round(delta)} s au-dessus de la cible — retire encore les silences entre les mots, pas les madd.`
              : `${formatDuration(elapsed)}. Plus rapide que la cible : vérifie qalqalah, ghunna, emphatiques avant de t’en féliciter.`}
        </p>
      )}
    </section>
  );
}

function playOnce(src: string): Promise<void> {
  return new Promise((resolve) => {
    const audio = new Audio(src);
    const done = () => {
      audio.removeEventListener("ended", done);
      audio.removeEventListener("error", done);
      resolve();
    };
    audio.addEventListener("ended", done);
    audio.addEventListener("error", done);
    audio.play().catch(done);
  });
}
