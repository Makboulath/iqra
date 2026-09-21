import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Flame, Gauge, Grid3x3 } from "lucide-react";
import { StarMark } from "@/components/ornament";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { currentLessonId, practicedToday, useProgress } from "@/lib/progress-store";
import { currentDrillId, DRILLS, formatDuration, todayTip } from "@/lib/quran/fluency";
import { LESSONS } from "@/lib/quran/lessons";
import { SURAHS } from "@/lib/quran/surahs";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hasOnboarded = useProgress((s) => s.hasOnboarded);
  if (!hasOnboarded) return <Onboarding />;
  return <Today />;
}

function Onboarding() {
  const onboard = useProgress((s) => s.onboard);
  return (
    <div className="mx-auto max-w-md py-2">
      <StarMark className="size-10" />
      <p className="mt-6 font-arabic text-3xl text-accent" dir="rtl">
        اقْرَأْ
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">Iqra</h1>
      <p className="mt-4 text-lg leading-relaxed text-fg/85">
        Tu sais déjà lire, mais ce n’est pas encore facile, ni rapide. Deux pistes, sur le même
        appareil.
      </p>

      <button
        type="button"
        onClick={() => onboard("fluency")}
        className="mt-8 w-full rounded-2xl bg-accent p-5 text-left text-accent-fg"
      >
        <p className="text-xs font-medium tracking-wide text-accent-fg/70">Pour toi</p>
        <p className="mt-1 font-display text-2xl tracking-tight">Je sais déjà lire</p>
        <p className="mt-2 text-sm leading-relaxed text-accent-fg/80">
          Techniques pour lire facilement, puis rapidement. L’œil en avance, les mots-outils, le
          souffle, le ḥadr propre.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
          Entraîner la fluidité
          <Gauge className="size-4" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => onboard("beginner")}
        className="mt-3 w-full rounded-2xl bg-surface p-5 text-left shadow-[var(--shadow-border)]"
      >
        <p className="text-xs font-medium tracking-wide text-subtle">Pour débuter, ou pour tes amies</p>
        <p className="mt-1 font-display text-2xl tracking-tight">Je débute</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Vingt-huit jours. De l’alif jusqu’à Al-Fātiḥa. Lettres, voyelles, tajwīd, tilāwa.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">
          Commencer le jour 1
          <ArrowRight className="size-4" />
        </span>
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-subtle">
        Rien n’est enlevé : les deux pistes restent. Récitation : Mishary Rāshid al-ʿAfasy.
      </p>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Sabāḥ al-khayr";
  if (h < 18) return "Bonne séance";
  return "Cette nuit encore";
}

function Today() {
  const completed = useProgress((s) => s.completedLessons);
  const completedDrills = useProgress((s) => s.completedDrills);
  const streak = useProgress((s) => s.streak);
  const history = useProgress((s) => s.history);
  const lastSurahId = useProgress((s) => s.lastSurahId);
  const track = useProgress((s) => s.preferredTrack);
  const paceRecords = useProgress((s) => s.paceRecords);
  const lessonId = currentLessonId(completed);
  const lesson = LESSONS.find((l) => l.id === lessonId)!;
  const drillId = currentDrillId(completedDrills);
  const drill = DRILLS.find((d) => d.id === drillId)!;
  const allDone = completed.length >= LESSONS.length;
  const allDrills = completedDrills.length >= DRILLS.length;
  const fluencyFirst = track === "fluency";
  const pct = Math.round(
    fluencyFirst
      ? (completedDrills.length / DRILLS.length) * 100
      : (completed.length / LESSONS.length) * 100,
  );
  const today = practicedToday(history);
  const lastSurah = SURAHS.find((s) => s.id === lastSurahId) ?? SURAHS[0]!;
  const tip = todayTip();
  const fatihaBest = paceRecords.fatiha;

  const beginnerCard = (
    <article
      className={
        fluencyFirst
          ? "rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]"
          : "rounded-2xl bg-accent p-5 text-accent-fg"
      }
    >
      <p
        className={`text-xs font-medium tracking-wide ${fluencyFirst ? "text-subtle" : "text-accent-fg/70"}`}
      >
        {fluencyFirst
          ? allDone
            ? "Parcours débutant · à partager"
            : "Pour tes amies · déchiffrage"
          : allDone
            ? "Parcours débutant achevé"
            : `Jour ${lesson.day} · ${lesson.durationMin} min`}
      </p>
      <h2 className="mt-1 font-display text-2xl tracking-tight">
        {allDone ? "Le déchiffrage est derrière" : lesson.title}
      </h2>
      <p className={`mt-2 text-sm leading-relaxed ${fluencyFirst ? "text-muted" : "text-accent-fg/80"}`}>
        {allDone
          ? "Le musḥaf court reste ouvert. Ou envoie ce parcours à quelqu’un qui débute."
          : fluencyFirst
            ? "Les 28 jours n’ont pas bougé. Lettres, voyelles, tajwīd, tilāwa."
            : lesson.subtitle}
      </p>
      {allDone ? (
        <Button
          asChild
          className={`mt-5 ${fluencyFirst ? "" : "bg-accent-fg text-accent hover:bg-paper"}`}
          size="lg"
          variant={fluencyFirst ? "secondary" : "default"}
        >
          <Link to="/read">
            Ouvrir le musḥaf
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      ) : (
        <Button
          asChild
          className={`mt-5 ${fluencyFirst ? "" : "bg-accent-fg text-accent hover:bg-paper"}`}
          size="lg"
          variant={fluencyFirst ? "secondary" : "default"}
        >
          <Link to="/learn/$lessonId" params={{ lessonId: lesson.id }}>
            {fluencyFirst ? "Ouvrir le parcours débutant" : today ? "Reprendre la leçon" : "Commencer la leçon"}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      )}
    </article>
  );

  const fluencyCard = (
    <article
      className={
        fluencyFirst
          ? "rounded-2xl bg-accent p-5 text-accent-fg"
          : "rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]"
      }
    >
      <p
        className={`text-xs font-medium tracking-wide ${fluencyFirst ? "text-accent-fg/70" : "text-subtle"}`}
      >
        {allDrills
          ? "Fluidité · piste achevée"
          : `${drill.lane === "ease" ? "Facilité" : "Vitesse"} · ${drill.durationMin} min`}
      </p>
      <h2 className="mt-1 font-display text-2xl tracking-tight">
        {allDrills ? "Lis encore plus net" : drill.title}
      </h2>
      <p className={`mt-2 text-sm leading-relaxed ${fluencyFirst ? "text-accent-fg/80" : "text-muted"}`}>
        {allDrills
          ? "Chronomètre une sourate que tu connais. Le muscle se perd en deux jours."
          : drill.subtitle}
      </p>
      {allDrills ? (
        <Button
          asChild
          className={`mt-5 ${fluencyFirst ? "bg-accent-fg text-accent hover:bg-paper" : ""}`}
          size="lg"
          variant={fluencyFirst ? "default" : "secondary"}
        >
          <Link to="/flow">
            {fluencyFirst ? "Voir la piste" : "Voir la piste"}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      ) : (
        <Button
          asChild
          className={`mt-5 ${fluencyFirst ? "bg-accent-fg text-accent hover:bg-paper" : ""}`}
          size="lg"
          variant={fluencyFirst ? "default" : "secondary"}
        >
          <Link to="/flow/$drillId" params={{ drillId: drill.id }}>
            {fluencyFirst ? "Entraîner aujourd’hui" : "Entraîner la fluidité"}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      )}
    </article>
  );

  return (
    <div>
      <p className="text-sm font-medium tracking-wide text-muted">{greeting()}</p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">Aujourd’hui</h1>
      {fluencyFirst && (
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
          Facile d’abord : moins d’hésitation. Rapide ensuite : le ḥadr, sans mâcher le tajwīd.
        </p>
      )}

      <section className="mt-6 grid grid-cols-3 gap-2">
        <Stat label="Série" value={`${streak} j`} />
        {fluencyFirst ? (
          <>
            <Stat label="Fluidité" value={`${completedDrills.length}/${DRILLS.length}`} />
            <Stat
              label="Fātiḥa"
              value={fatihaBest !== undefined ? formatDuration(fatihaBest) : "—"}
            />
          </>
        ) : (
          <>
            <Stat label="Leçons" value={`${completed.length}/${LESSONS.length}`} />
            <Stat label="Fluidité" value={`${completedDrills.length}/${DRILLS.length}`} />
          </>
        )}
      </section>
      <Progress value={pct} className="mt-4" />

      <div className="mt-6 space-y-3">
        {fluencyFirst ? (
          <>
            {fluencyCard}
            {beginnerCard}
          </>
        ) : (
          <>
            {beginnerCard}
            {fluencyCard}
          </>
        )}
      </div>

      {fluencyFirst && (
        <p className="mt-4 rounded-2xl bg-paper px-4 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]">
          <span className="font-medium">{tip.t}.</span> {tip.d}
        </p>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link
          to="/read/$surahId"
          params={{ surahId: lastSurah.id }}
          className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] transition-shadow duration-[var(--motion-quick)] hover:shadow-[var(--shadow-border-hover)]"
        >
          <BookOpen className="size-4 text-accent" />
          <p className="mt-3 text-xs font-medium tracking-wide text-subtle">Réciter</p>
          <p className="font-display text-lg tracking-tight">{lastSurah.nameFr}</p>
          <p className="font-arabic text-base text-muted" dir="rtl">
            {lastSurah.nameAr}
          </p>
        </Link>
        {fluencyFirst ? (
          <Link
            to="/flow"
            className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] transition-shadow duration-[var(--motion-quick)] hover:shadow-[var(--shadow-border-hover)]"
          >
            <Gauge className="size-4 text-accent" />
            <p className="mt-3 text-xs font-medium tracking-wide text-subtle">Techniques</p>
            <p className="font-display text-lg tracking-tight">Facilité et vitesse</p>
            <p className="text-sm text-muted">Groupes, souffle, ḥadr.</p>
          </Link>
        ) : (
          <Link
            to="/alphabet"
            className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] transition-shadow duration-[var(--motion-quick)] hover:shadow-[var(--shadow-border-hover)]"
          >
            <Grid3x3 className="size-4 text-accent" />
            <p className="mt-3 text-xs font-medium tracking-wide text-subtle">Réviser</p>
            <p className="font-display text-lg tracking-tight">Les 28 lettres</p>
            <p className="text-sm text-muted">Formes, makhraj, écoute.</p>
          </Link>
        )}
      </div>

      {streak > 0 && (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <Flame className="size-4 text-accent" />
          {streak === 1
            ? "Premier jour. Reviens demain, c’est là que ça compte."
            : `${streak} jours d’affilée. Ne casse pas la chaîne.`}
        </p>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface px-3 py-3 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium tracking-wide text-subtle">{label}</p>
      <p className="mt-1 font-display text-xl tabular-nums tracking-tight">{value}</p>
    </div>
  );
}
