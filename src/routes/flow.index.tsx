import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useHydrated } from "@/hooks/use-hydrated";
import {
  currentDrillId,
  drillsByLane,
  DRILLS,
  formatDuration,
  type FluencyDrill,
  type FluencyLane,
} from "@/lib/quran/fluency";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flow/")({ component: FlowPage });

function FlowPage() {
  const hydrated = useHydrated();
  const completed = useProgress((s) => s.completedDrills);
  const records = useProgress((s) => s.paceRecords);
  const current = hydrated ? currentDrillId(completed) : drillsByLane("ease")[0]!.id;
  const doneCount = hydrated ? completed.length : 0;
  const easeDone = hydrated ? drillsByLane("ease").filter((d) => completed.includes(d.id)).length : 0;
  const speedDone = hydrated ? drillsByLane("speed").filter((d) => completed.includes(d.id)).length : 0;

  return (
    <div>
      <p className="text-sm font-medium tracking-wide text-muted">Pour qui sait déjà lire</p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">Fluidité</h1>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
        Facile d’abord : voir les mots, poser le souffle, relier. Rapide ensuite : le ḥadr, sans
        mâcher le tajwīd. Le parcours débutant n’a pas bougé — il reste pour tes amies.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-paper px-3 py-2.5">
          <p className="text-xs font-medium tracking-wide text-subtle">Facilité</p>
          <p className="mt-0.5 font-display text-lg tabular-nums">
            {easeDone}/{drillsByLane("ease").length}
          </p>
        </div>
        <div className="rounded-xl bg-paper px-3 py-2.5">
          <p className="text-xs font-medium tracking-wide text-subtle">Vitesse</p>
          <p className="mt-0.5 font-display text-lg tabular-nums">
            {speedDone}/{drillsByLane("speed").length}
            {hydrated && records.fatiha !== undefined && (
              <span className="ms-2 text-sm font-sans text-muted">
                Fātiḥa {formatDuration(records.fatiha)}
              </span>
            )}
          </p>
        </div>
      </div>
      <p className="mt-2 text-xs text-subtle">
        {doneCount}/{DRILLS.length} séances
      </p>

      <Lane
        title="Facilité"
        blurb="Moins d’hésitation. Les formes, les groupes, le souffle."
        drills={drillsByLane("ease")}
        completed={hydrated ? completed : []}
        current={current}
        hydrated={hydrated}
        lane="ease"
      />
      <Lane
        title="Vitesse"
        blurb="Le ḥadr propre. Chronomètre et ombre du qāriʾ."
        drills={drillsByLane("speed")}
        completed={hydrated ? completed : []}
        current={current}
        hydrated={hydrated}
        lane="speed"
      />
    </div>
  );
}

function Lane({
  title,
  blurb,
  drills,
  completed,
  current,
  hydrated,
  lane,
}: {
  title: string;
  blurb: string;
  drills: FluencyDrill[];
  completed: string[];
  current: string;
  hydrated: boolean;
  lane: FluencyLane;
}) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted">{blurb}</p>
      <ol className="mt-4 space-y-2">
        {drills.map((drill) => {
          const done = hydrated && completed.includes(drill.id);
          const isCurrent = hydrated && drill.id === current && !done;
          return (
            <li key={drill.id}>
              <Link
                to="/flow/$drillId"
                params={{ drillId: drill.id }}
                className={cn(
                  "flex min-h-16 items-center gap-3 rounded-2xl px-3 py-3 shadow-[var(--shadow-border)] transition-colors duration-[var(--motion-quick)]",
                  isCurrent ? "bg-accent text-accent-fg" : "bg-surface hover:bg-paper",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-medium tabular-nums",
                    done && "bg-success-soft text-success",
                    isCurrent && "bg-accent-fg/15 text-accent-fg",
                    !done && !isCurrent && "bg-paper text-muted",
                  )}
                >
                  {done ? <Check className="size-4" /> : drill.day}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{drill.title}</span>
                  <span
                    className={cn(
                      "block truncate text-xs",
                      isCurrent ? "text-accent-fg/70" : "text-muted",
                    )}
                  >
                    {drill.durationMin} min · {drill.subtitle}
                  </span>
                </span>
                {isCurrent && <Badge className="bg-accent-fg/15 text-accent-fg">En cours</Badge>}
              </Link>
            </li>
          );
        })}
      </ol>
      <span className="sr-only">{lane}</span>
    </section>
  );
}
