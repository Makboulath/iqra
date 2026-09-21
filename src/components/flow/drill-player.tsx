import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { ChunkReader } from "@/components/flow/chunk-reader";
import { PaceDrill } from "@/components/flow/pace-drill";
import { ShadowDrill } from "@/components/flow/shadow-drill";
import { SightDrill } from "@/components/flow/sight-drill";
import { WaqfDrill } from "@/components/flow/waqf-drill";
import { AyahPlayer } from "@/components/read/ayah-player";
import { Button } from "@/components/ui/button";
import type { FluencyDrill } from "@/lib/quran/fluency";
import { nextDrill } from "@/lib/quran/fluency";
import { getSurah } from "@/lib/quran/surahs";
import { useProgress } from "@/lib/progress-store";

export function DrillPlayer({ drill }: { drill: FluencyDrill }) {
  const navigate = useNavigate();
  const completeDrill = useProgress((s) => s.completeDrill);
  const already = useProgress((s) => s.completedDrills.includes(drill.id));
  const [done, setDone] = useState(already);
  const nxt = nextDrill(drill.id);
  const surah = drill.surahId ? getSurah(drill.surahId) : undefined;
  const laneLabel = drill.lane === "ease" ? "Facilité" : "Vitesse";

  const finish = () => {
    completeDrill(drill.id, drill.durationMin);
    setDone(true);
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <Link
          to="/flow"
          className="inline-flex size-10 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg"
          aria-label="Retour à la fluidité"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wide text-subtle">
            {laneLabel} · séance {drill.day}
          </p>
          <h1 className="truncate font-display text-xl tracking-tight">{drill.title}</h1>
        </div>
        <span className="text-xs tabular-nums text-muted">{drill.durationMin} min</span>
      </div>

      <section className="rounded-2xl bg-paper px-5 py-6 shadow-[var(--shadow-border)]">
        <h2 className="font-display text-2xl tracking-tight">{drill.subtitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-fg/85">{drill.body}</p>
        <ul className="mt-4 space-y-2">
          {drill.bullets.map((b) => (
            <li key={b} className="rounded-xl bg-surface px-3 py-2.5 text-sm leading-relaxed text-fg/90">
              {b}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-4">
        {drill.kind === "sight" && drill.words && <SightDrill words={drill.words} />}
        {drill.kind === "chunks" && drill.surahId && drill.chunks && (
          <ChunkReader surahId={drill.surahId} chunks={drill.chunks} />
        )}
        {drill.kind === "pace" && drill.surahId && drill.targetSec && (
          <PaceDrill surahId={drill.surahId} targetSec={drill.targetSec} />
        )}
        {drill.kind === "shadow" && drill.surahId && (
          <ShadowDrill surahId={drill.surahId} speed={drill.speed ?? 1} />
        )}
        {drill.kind === "waqf" && drill.waqf && <WaqfDrill passes={drill.waqf} />}
        {drill.kind === "technique" && surah && (
          <div className="space-y-3">
            {surah.ayahs.map((ayah) => (
              <AyahPlayer key={ayah.n} surahNumber={surah.number} ayah={ayah} compact />
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        {done ? (
          nxt ? (
            <Button
              className="w-full"
              onClick={() => navigate({ to: "/flow/$drillId", params: { drillId: nxt.id } })}
            >
              Séance suivante
            </Button>
          ) : (
            <Button className="w-full" asChild>
              <Link to="/read">Aller lire</Link>
            </Button>
          )
        ) : (
          <Button className="w-full" onClick={finish}>
            <Check className="size-4" />
            Marquer comme faite
          </Button>
        )}
      </div>
    </div>
  );
}
