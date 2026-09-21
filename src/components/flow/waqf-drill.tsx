import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { AyahPlayer } from "@/components/read/ayah-player";
import { Button } from "@/components/ui/button";
import type { WaqfPass } from "@/lib/quran/fluency";
import { getSurah } from "@/lib/quran/surahs";
import { cn } from "@/lib/utils";

function sameSet(a: number[], b: number[]) {
  if (a.length !== b.length) return false;
  const s = new Set(a);
  return b.every((n) => s.has(n));
}

function PassCard({ pass }: { pass: WaqfPass }) {
  const surah = getSurah(pass.surahId);
  const ayah = surah?.ayahs.find((a) => a.n === pass.ayah);
  const [marks, setMarks] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const perfect = checked && sameSet(marks, pass.good);

  const toggle = (i: number) => {
    if (checked) return;
    setMarks((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]));
  };

  return (
    <article className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium tracking-wide text-subtle">
        {surah?.nameFr} · verset {pass.ayah}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-start gap-1.5" dir="rtl" lang="ar">
        {pass.tokens.map((tok, i) => {
          const isLast = i === pass.tokens.length - 1;
          const marked = marks.includes(i);
          const should = pass.good.includes(i);
          const gapState = !checked
            ? marked
              ? "on"
              : "off"
            : should && marked
              ? "ok"
              : should
                ? "miss"
                : marked
                  ? "extra"
                  : "off";
          return (
            <span key={`${tok}-${i}`} className="flex items-center gap-1.5">
              <span className="font-arabic text-2xl leading-relaxed text-fg">{tok}</span>
              {!isLast && (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  disabled={checked}
                  aria-pressed={marked}
                  aria-label="Poser un souffle après ce mot"
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-medium tabular-nums transition-colors duration-[var(--motion-quick)]",
                    gapState === "off" && "bg-paper text-subtle",
                    gapState === "on" && "bg-accent text-accent-fg",
                    gapState === "ok" && "bg-success text-accent-fg",
                    gapState === "miss" && "bg-accent-soft text-accent",
                    gapState === "extra" && "bg-danger-soft text-danger",
                  )}
                >
                  {gapState === "off" ? "+" : "∣"}
                </button>
              )}
            </span>
          );
        })}
      </div>
      {checked ? (
        <p className={cn("mt-3 text-sm leading-relaxed", perfect ? "text-success" : "text-muted")}>
          {perfect ? "Les arrêts tiennent. " : "Regarde les traits verts : ce sont les coupes utiles. "}
          {pass.note}
        </p>
      ) : (
        <p className="mt-3 text-sm text-muted">Touche + pour poser un souffle entre deux mots.</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {!checked ? (
          <Button size="sm" onClick={() => setChecked(true)} disabled={marks.length === 0}>
            Vérifier
          </Button>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setMarks([]);
              setChecked(false);
            }}
          >
            <RotateCcw className="size-3.5" />
            Réessayer
          </Button>
        )}
        {perfect && <Check className="size-4 self-center text-success" />}
      </div>
      {ayah && surah && (
        <div className="mt-4">
          <AyahPlayer surahNumber={surah.number} ayah={ayah} compact />
        </div>
      )}
    </article>
  );
}

export function WaqfDrill({ passes }: { passes: WaqfPass[] }) {
  return (
    <div className="space-y-3">
      {passes.map((pass) => (
        <PassCard key={`${pass.surahId}-${pass.ayah}`} pass={pass} />
      ))}
    </div>
  );
}
