import { useState } from "react";
import { Button } from "@/components/ui/button";
import { speakArabic } from "@/lib/quran/audio";
import type { SightWord } from "@/lib/quran/fluency";
import { Volume2 } from "lucide-react";

export function SightDrill({ words }: { words: SightWord[] }) {
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const word = words[i]!;
  const last = i === words.length - 1;

  const next = () => {
    if (last) return;
    setI((n) => n + 1);
    setRevealed(false);
  };

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium tracking-wide text-subtle">
        Mot {i + 1} / {words.length}
      </p>
      <p className="mt-6 font-arabic text-6xl leading-none text-accent" lang="ar" dir="rtl">
        {word.ar}
      </p>
      {revealed ? (
        <div className="mt-5">
          <p className="text-lg font-medium">{word.fr}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{word.tip}</p>
        </div>
      ) : (
        <p className="mt-5 text-sm text-muted">Dis-le à voix haute, d’un seul geste. Puis révèle.</p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          size="icon"
          variant="secondary"
          aria-label="Écouter"
          onClick={() => speakArabic(word.ar, 0.85)}
        >
          <Volume2 className="size-4" />
        </Button>
        {!revealed ? (
          <Button className="flex-1" onClick={() => setRevealed(true)}>
            Révéler
          </Button>
        ) : last ? (
          <p className="flex-1 self-center text-sm text-muted">Ces mots, tu ne les déchiffres plus.</p>
        ) : (
          <Button className="flex-1" onClick={next}>
            Suivant
          </Button>
        )}
      </div>
    </section>
  );
}
