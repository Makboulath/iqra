import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { LetterCard } from "@/components/learn/letter-card";
import { LETTERS } from "@/lib/quran/letters";
import { speakArabic } from "@/lib/quran/audio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alphabet")({ component: AlphabetPage });

function AlphabetPage() {
  const [active, setActive] = useState(LETTERS[0]!.id);
  const letter = LETTERS.find((l) => l.id === active) ?? LETTERS[0]!;

  return (
    <div>
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-fg"
      >
        <ChevronLeft className="size-4" />
        Aujourd’hui
      </Link>
      <h1 className="font-display text-3xl tracking-tight">Les 28 lettres</h1>
      <p className="mt-2 max-w-prose text-sm text-muted">
        Touche une lettre pour l’entendre, voir ses formes, et retenir son point d’articulation.
      </p>

      <div className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2" dir="rtl">
        {LETTERS.map((l) => {
          const on = l.id === active;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setActive(l.id);
                speakArabic(l.nameAr);
              }}
              className={cn(
                "flex aspect-square items-center justify-center rounded-xl font-arabic text-xl transition-colors duration-[var(--motion-quick)] sm:text-2xl",
                on ? "bg-accent text-accent-fg" : "bg-surface text-fg shadow-[var(--shadow-border)]",
              )}
              aria-label={l.nameFr}
            >
              {l.isolated}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <LetterCard letter={letter} large />
      </div>
    </div>
  );
}
