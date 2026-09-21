import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useHydrated } from "@/hooks/use-hydrated";
import { currentLessonId, useProgress } from "@/lib/progress-store";
import { currentDrillId, drillsByLane, DRILLS } from "@/lib/quran/fluency";
import { LESSONS, WEEKS } from "@/lib/quran/lessons";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/path")({ component: PathPage });

function PathPage() {
  const hydrated = useHydrated();
  const completed = useProgress((s) => s.completedLessons);
  const completedDrills = useProgress((s) => s.completedDrills);
  const track = useProgress((s) => s.preferredTrack);
  const current = hydrated ? currentLessonId(completed) : LESSONS[0]!.id;
  const drillId = hydrated ? currentDrillId(completedDrills) : drillsByLane("ease")[0]!.id;
  const drill = DRILLS.find((d) => d.id === drillId)!;
  const fluencyFirst = hydrated && track === "fluency";

  const beginnerWeeks = (
    <div className="space-y-10">
      {WEEKS.map((week) => {
        const items = LESSONS.filter((l) => l.week === week.n);
        const doneCount = items.filter((l) => completed.includes(l.id)).length;
        return (
          <section key={week.n}>
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wide text-subtle">Semaine {week.n}</p>
                <h2 className="font-display text-xl tracking-tight">{week.title}</h2>
                <p className="text-sm text-muted">{week.blurb}</p>
              </div>
              <span className="text-xs tabular-nums text-subtle">
                {hydrated ? `${doneCount}/${items.length}` : `0/${items.length}`}
              </span>
            </div>
            <ol className="space-y-2">
              {items.map((lesson) => {
                const done = hydrated && completed.includes(lesson.id);
                const isCurrent = hydrated && lesson.id === current && !done;
                return (
                  <li key={lesson.id}>
                    <Link
                      to="/learn/$lessonId"
                      params={{ lessonId: lesson.id }}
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
                        {done ? <Check className="size-4" /> : lesson.day}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{lesson.title}</span>
                        <span
                          className={cn(
                            "block truncate text-xs",
                            isCurrent ? "text-accent-fg/70" : "text-muted",
                          )}
                        >
                          {lesson.durationMin} min · {lesson.subtitle}
                        </span>
                      </span>
                      {isCurrent && <Badge className="bg-accent-fg/15 text-accent-fg">En cours</Badge>}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );

  const fluencyTeaser = (
    <Link
      to="/flow/$drillId"
      params={{ drillId: drill.id }}
      className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-4 shadow-[var(--shadow-border)]"
    >
      <Gauge className="size-5 shrink-0 text-accent" />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium tracking-wide text-subtle">Piste Fluidité</span>
        <span className="block font-medium">
          {hydrated && completedDrills.length >= DRILLS.length
            ? "Séances achevées"
            : drill.title}
        </span>
        <span className="block text-xs text-muted">
          {hydrated ? `${completedDrills.length}/${DRILLS.length} séances` : `0/${DRILLS.length} séances`}
          {" · facile, puis rapide"}
        </span>
      </span>
      <span className="text-sm text-accent">Ouvrir</span>
    </Link>
  );

  return (
    <div>
      <p className="text-sm font-medium tracking-wide text-muted">Deux pistes</p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">Le parcours</h1>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
        {fluencyFirst
          ? "Ta piste : facilité, puis vitesse. En dessous, les 28 jours de déchiffrage — inchangés, pour tes amies."
          : "Quatre semaines de décodage, deux semaines de tilāwa. Une leçon par jour, dans l’ordre. La piste Fluidité est à part, pour qui sait déjà lire."}
      </p>

      {fluencyFirst ? (
        <>
          <div className="mt-6">{fluencyTeaser}</div>
          <h2 className="mt-10 font-display text-xl tracking-tight">Pour qui débute</h2>
          <p className="mt-1 mb-6 text-sm text-muted">
            Vingt-huit jours, de l’alif jusqu’à Al-Fātiḥa. Rien n’a été retiré.
          </p>
          {beginnerWeeks}
        </>
      ) : (
        <>
          <div className="mt-6">{fluencyTeaser}</div>
          <div className="mt-8">{beginnerWeeks}</div>
        </>
      )}
    </div>
  );
}
