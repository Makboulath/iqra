import { Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { LetterCard } from "@/components/learn/letter-card";
import { AyahPlayer } from "@/components/read/ayah-player";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LETTER_BY_ID } from "@/lib/quran/letters";
import { getAyah, getSurah } from "@/lib/quran/surahs";
import type { Lesson, LessonStep } from "@/lib/quran/lessons";
import { nextLesson } from "@/lib/quran/lessons";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const navigate = useNavigate();
  const completeLesson = useProgress((s) => s.completeLesson);
  const completed = useProgress((s) => s.completedLessons.includes(lesson.id));
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(completed);
  const total = lesson.steps.length;
  const current = lesson.steps[step]!;
  const pct = Math.round(((step + 1) / total) * 100);

  const finish = () => {
    completeLesson(lesson.id, lesson.durationMin);
    setDone(true);
  };

  const nxt = nextLesson(lesson.id);

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <Link
          to="/path"
          className="inline-flex size-10 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg"
          aria-label="Retour au parcours"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wide text-subtle">Jour {lesson.day}</p>
          <h1 className="truncate font-display text-xl tracking-tight">{lesson.title}</h1>
        </div>
        <span className="tabular-nums text-xs text-muted">
          {step + 1}/{total}
        </span>
      </div>
      <Progress value={pct} className="mb-6" />

      <StepView step={current} lesson={lesson} />

      <div className="mt-6 flex items-center gap-2">
        <Button
          variant="secondary"
          size="icon"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          aria-label="Étape précédente"
        >
          <ChevronLeft className="size-4" />
        </Button>
        {step < total - 1 ? (
          <Button className="flex-1" onClick={() => setStep((s) => s + 1)}>
            Continuer
            <ChevronRight className="size-4" />
          </Button>
        ) : done ? (
          nxt ? (
            <Button className="flex-1" onClick={() => navigate({ to: "/learn/$lessonId", params: { lessonId: nxt.id } })}>
              Jour suivant
            </Button>
          ) : (
            <Button className="flex-1" asChild>
              <Link to="/read">Aller lire</Link>
            </Button>
          )
        ) : (
          <Button className="flex-1" onClick={finish}>
            <Check className="size-4" />
            Terminer la leçon
          </Button>
        )}
      </div>
    </div>
  );
}

function StepView({ step, lesson }: { step: LessonStep; lesson: Lesson }) {
  switch (step.kind) {
    case "intro":
      return (
        <section className="rounded-2xl bg-paper px-5 py-6 shadow-[var(--shadow-border)]">
          <p className="text-xs font-medium tracking-wide text-accent">Jour {lesson.day}</p>
          <h2 className="mt-1 font-display text-2xl tracking-tight">{step.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-fg/85">{step.body}</p>
        </section>
      );
    case "letters":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {step.letterIds.map((id) => {
            const letter = LETTER_BY_ID[id];
            if (!letter) return null;
            return <LetterCard key={id} letter={letter} />;
          })}
        </div>
      );
    case "rule":
      return (
        <section className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
          <h2 className="font-display text-xl tracking-tight">{step.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-fg/85">{step.body}</p>
          <ul className="mt-4 space-y-2">
            {step.bullets.map((b) => (
              <li
                key={b}
                className="rounded-xl bg-paper px-3 py-2.5 text-sm leading-relaxed text-fg/90"
              >
                {b}
              </li>
            ))}
          </ul>
        </section>
      );
    case "example":
      return <ExampleStep step={step} />;
    case "listen":
      return <ListenStep step={step} />;
    case "drill":
      return <DrillStep step={step} />;
    case "recite":
      return <ReciteStep step={step} />;
    case "summary":
      return (
        <section className="rounded-2xl bg-accent px-5 py-6 text-accent-fg">
          <h2 className="font-display text-xl tracking-tight">À retenir</h2>
          <ul className="mt-4 space-y-3">
            {step.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-fg/70" />
                {p}
              </li>
            ))}
          </ul>
        </section>
      );
  }
}

function ExampleStep({
  step,
}: {
  step: Extract<LessonStep, { kind: "example" }>;
}) {
  const ayah = step.surahId && step.ayah ? getAyah(step.surahId, step.ayah) : undefined;
  const surah = step.surahId ? getSurah(step.surahId) : undefined;
  return (
    <div className="space-y-3">
      <section className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <p className="ar-verse text-3xl text-fg" lang="ar">
          {step.arabic}
        </p>
        <p className="mt-3 text-sm italic text-muted">{step.translit}</p>
        <p className="mt-2 text-sm leading-relaxed text-fg/80">{step.note}</p>
      </section>
      {ayah && surah && <AyahPlayer surahNumber={surah.number} ayah={ayah} compact />}
    </div>
  );
}

function ListenStep({ step }: { step: Extract<LessonStep, { kind: "listen" }> }) {
  const surah = getSurah(step.surahId);
  const ayah = getAyah(step.surahId, step.ayah);
  if (!surah || !ayah) return null;
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-fg/85">{step.prompt}</p>
      <AyahPlayer surahNumber={surah.number} ayah={ayah} />
    </div>
  );
}

function ReciteStep({ step }: { step: Extract<LessonStep, { kind: "recite" }> }) {
  const surah = getSurah(step.surahId);
  const logRecite = useProgress((s) => s.logRecite);
  const ayahs = useMemo(() => {
    if (!surah) return [];
    if (step.ayahs?.length) return surah.ayahs.filter((a) => step.ayahs!.includes(a.n));
    return surah.ayahs;
  }, [surah, step.ayahs]);
  if (!surah) return null;
  return (
    <div className="space-y-4">
      <div>
        <p className="font-arabic text-xl text-fg" dir="rtl">
          {surah.nameAr}
        </p>
        <p className="text-sm text-muted">{surah.nameFr}</p>
        <p className="mt-2 text-sm leading-relaxed text-fg/85">{step.prompt}</p>
      </div>
      {ayahs.map((ayah) => (
        <AyahPlayer
          key={ayah.n}
          surahNumber={surah.number}
          ayah={ayah}
          onRated={(rating) => logRecite(surah.id, ayah.n, rating)}
        />
      ))}
    </div>
  );
}

function DrillStep({ step }: { step: Extract<LessonStep, { kind: "drill" }> }) {
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === step.answerId;
  return (
    <section>
      <h2 className="font-display text-xl tracking-tight">{step.prompt}</h2>
      <div className="mt-4 grid gap-2">
        {step.options.map((opt) => {
          const isPicked = picked === opt.id;
          const show = picked !== null;
          const isRight = opt.id === step.answerId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (picked === null) setPicked(opt.id);
              }}
              className={cn(
                "flex min-h-14 items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium shadow-[var(--shadow-border)] transition-colors duration-[var(--motion-quick)]",
                !show && "bg-surface hover:bg-paper",
                show && isRight && "bg-success-soft text-success",
                show && isPicked && !isRight && "bg-danger-soft text-danger",
                show && !isPicked && !isRight && "bg-surface text-muted",
              )}
            >
              <span>{opt.label}</span>
              {opt.ar && (
                <span className="font-arabic text-2xl" lang="ar">
                  {opt.ar}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {picked && (
        <p className="mt-4 rounded-xl bg-paper px-4 py-3 text-sm leading-relaxed text-fg/85">
          {correct ? "Exact. " : "Pas tout à fait. "}
          {step.explain}
        </p>
      )}
    </section>
  );
}
