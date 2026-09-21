import type { ReactNode } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { speakArabic } from "@/lib/quran/audio";
import type { Letter } from "@/lib/quran/letters";
import { cn } from "@/lib/utils";

export function LetterCard({ letter, large }: { letter: Letter; large?: boolean }) {
  return (
    <article className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-subtle">{letter.nameFr}</p>
          <p className="font-arabic text-lg text-muted" dir="rtl">
            {letter.nameAr}
          </p>
        </div>
        <Button
          size="icon-sm"
          variant="secondary"
          aria-label={`Écouter ${letter.nameFr}`}
          onClick={() => speakArabic(letter.nameAr)}
        >
          <Volume2 className="size-3.5" />
        </Button>
      </div>
      <p
        className={cn(
          "mt-2 font-arabic text-accent",
          large ? "text-6xl leading-none" : "text-5xl leading-none",
        )}
        lang="ar"
      >
        {letter.isolated}
      </p>
      <p className="mt-3 text-sm text-muted">{letter.phonetic}</p>
      <div className="mt-4 grid grid-cols-4 gap-1.5" dir="rtl">
        {(
          [
            ["isolée", letter.isolated],
            ["init.", letter.initial],
            ["méd.", letter.medial],
            ["fin.", letter.final],
          ] as const
        ).map(([label, glyph]) => (
          <div key={label} className="rounded-lg bg-paper px-1 py-2 text-center">
            <p className="font-arabic text-2xl text-fg" lang="ar">
              {glyph}
            </p>
            <p className="mt-1 text-xs tracking-wide text-subtle">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-fg/80">{letter.tip}</p>
      <p className="mt-2 text-xs text-muted">{letter.makhraj}</p>
      <p className="mt-3 font-arabic text-xl text-fg" dir="rtl" lang="ar">
        {letter.exampleAr}
      </p>
      <p className="text-xs text-muted">
        {letter.exampleTranslit} — {letter.exampleFr}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {letter.heavy && <Tag>Lourde</Tag>}
        {letter.qalqalah && <Tag>Qalqalah</Tag>}
        {letter.sun ? <Tag>Solaire</Tag> : <Tag>Lunaire</Tag>}
        {!letter.connects && <Tag>Sans liaison</Tag>}
      </div>
    </article>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
      {children}
    </span>
  );
}
