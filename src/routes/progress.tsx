import { createFileRoute, Link } from "@tanstack/react-router";
import { addDays, todayKey, cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProgress } from "@/lib/progress-store";
import { DRILLS, drillsByLane, formatDuration } from "@/lib/quran/fluency";
import { LESSONS } from "@/lib/quran/lessons";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/progress")({ component: ProgressPage });

function ProgressPage() {
  const hydrated = useHydrated();
  const streak = useProgress((s) => s.streak);
  const bestStreak = useProgress((s) => s.bestStreak);
  const completed = useProgress((s) => s.completedLessons);
  const completedDrills = useProgress((s) => s.completedDrills);
  const totalMinutes = useProgress((s) => s.totalMinutes);
  const history = useProgress((s) => s.history);
  const reciteLogs = useProgress((s) => s.reciteLogs);
  const paceRecords = useProgress((s) => s.paceRecords);
  const resetAll = useProgress((s) => s.resetAll);
  const startedAt = useProgress((s) => s.startedAt);
  const track = useProgress((s) => s.preferredTrack);
  const preferTrack = useProgress((s) => s.preferTrack);

  const days = buildDays(startedAt && hydrated ? startedAt : todayKey(), 28);
  const byDate = new Map(history.map((h) => [h.date, h]));
  const goodRecites = reciteLogs.filter((r) => r.rating === "good").length;
  const fatihaBest = paceRecords.fatiha;
  const ikhlasBest = paceRecords.ikhlas;
  const fluencyFirst = hydrated && track === "fluency";
  const easeDone = hydrated ? drillsByLane("ease").filter((d) => completedDrills.includes(d.id)).length : 0;
  const speedDone = hydrated ? drillsByLane("speed").filter((d) => completedDrills.includes(d.id)).length : 0;

  return (
    <div>
      <p className="text-sm font-medium tracking-wide text-muted">Journal</p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">Progrès</h1>
      <p className="mt-2 max-w-prose text-sm text-muted">
        {fluencyFirst
          ? "La facilité se construit. Dix minutes, tous les jours, à voix haute."
          : "La régularité fait le qāriʾ. Dix minutes, tous les jours, à voix haute."}
      </p>

      <section className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Série" value={hydrated ? String(streak) : "—"} hint="jours" />
        <Stat label="Record" value={hydrated ? String(bestStreak) : "—"} hint="jours" />
        {fluencyFirst ? (
          <>
            <Stat
              label="Facilité"
              value={hydrated ? String(easeDone) : "—"}
              hint={`/${drillsByLane("ease").length}`}
            />
            <Stat
              label="Vitesse"
              value={hydrated ? String(speedDone) : "—"}
              hint={`/${drillsByLane("speed").length}`}
            />
          </>
        ) : (
          <>
            <Stat
              label="Leçons"
              value={hydrated ? `${completed.length}` : "—"}
              hint={`/${LESSONS.length}`}
            />
            <Stat
              label="Minutes"
              value={hydrated ? String(totalMinutes) : "—"}
              hint="de pratique"
            />
          </>
        )}
      </section>

      <section className="mt-8 grid grid-cols-2 gap-2">
        <Stat
          label="Fluidité"
          value={hydrated ? `${completedDrills.length}` : "—"}
          hint={`/${DRILLS.length} séances`}
        />
        <Stat
          label="Al-Fātiḥa"
          value={hydrated && fatihaBest !== undefined ? formatDuration(fatihaBest) : "—"}
          hint="meilleur ḥadr"
        />
      </section>
      {hydrated && ikhlasBest !== undefined && (
        <p className="mt-3 text-xs text-subtle">Al-Ikhlāṣ · {formatDuration(ikhlasBest)}</p>
      )}
      {fluencyFirst && (
        <p className="mt-3 text-xs text-subtle">
          Déchiffrage · {hydrated ? completed.length : 0}/{LESSONS.length} leçons · {hydrated ? totalMinutes : 0}{" "}
          min
        </p>
      )}

      <section className="mt-8">
        <h2 className="font-display text-xl tracking-tight">{fluencyFirst ? "Les jours" : "28 jours"}</h2>
        <p className="mt-1 text-sm text-muted">Chaque case est un jour depuis le début du parcours.</p>
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
            <span key={`${d}-${i}`} className="text-center text-xs tracking-wide text-subtle">
              {d}
            </span>
          ))}
          {days.map((key) => {
            const log = byDate.get(key);
            const intensity = !hydrated || !log ? 0 : log.lessonIds.length ? 2 : log.minutes > 0 ? 1 : 0;
            const isToday = key === todayKey();
            return (
              <div
                key={key}
                title={key}
                className={cn(
                  "aspect-square rounded-md",
                  intensity === 0 && "bg-border/70",
                  intensity === 1 && "bg-accent-soft",
                  intensity === 2 && "bg-accent",
                  isToday && "ring-2 ring-fg/30 ring-offset-1 ring-offset-bg",
                )}
              />
            );
          })}
        </div>
        <p className="mt-3 text-xs text-subtle">
          {hydrated ? `${goodRecites} versets notés nets` : "Chargement…"}
        </p>
      </section>

      <section className="mt-10 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <h2 className="font-display text-lg tracking-tight">Quelle piste afficher d’abord</h2>
        <p className="mt-1 text-sm text-muted">
          Ça ne supprime rien. Les 28 jours et la fluidité restent sur cet appareil.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant={fluencyFirst ? "default" : "outline"}
            onClick={() => preferTrack("fluency")}
          >
            Je sais déjà lire
          </Button>
          <Button
            variant={!fluencyFirst ? "default" : "outline"}
            onClick={() => preferTrack("beginner")}
          >
            Je débute
          </Button>
        </div>
      </section>

      <section className="mt-6 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <h2 className="font-display text-lg tracking-tight">Réinitialiser</h2>
        <p className="mt-1 text-sm text-muted">
          Efface la série, les leçons, la fluidité et les notes de récitation sur cet appareil.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" onClick={resetAll}>
            Recommencer à zéro
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/flow">Ouvrir la fluidité</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl bg-surface px-3 py-3 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium tracking-wide text-subtle">{label}</p>
      <p className="mt-1 font-display text-2xl tabular-nums tracking-tight">{value}</p>
      <p className="text-xs text-subtle">{hint}</p>
    </div>
  );
}

function buildDays(start: string, count: number): string[] {
  const startDate = new Date(start + "T12:00:00");
  const weekday = (startDate.getDay() + 6) % 7;
  const pad = weekday;
  const origin = addDays(start, -pad);
  return Array.from({ length: pad + count }, (_, i) => addDays(origin, i));
}
