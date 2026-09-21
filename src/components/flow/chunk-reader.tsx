import { AyahPlayer } from "@/components/read/ayah-player";
import type { PhraseChunk } from "@/lib/quran/fluency";
import { getSurah } from "@/lib/quran/surahs";

export function ChunkReader({
  surahId,
  chunks,
}: {
  surahId: string;
  chunks: PhraseChunk[][];
}) {
  const surah = getSurah(surahId);
  if (!surah) return null;
  return (
    <div className="space-y-3">
      {chunks.map((groups, i) => {
        const ayah = surah.ayahs[i];
        return (
          <article key={i} className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
            <p className="mb-3 text-xs font-medium tracking-wide text-subtle">Verset {i + 1}</p>
            <div className="flex flex-wrap justify-end gap-2" dir="rtl">
              {groups.map((g) => (
                <span
                  key={g.ar}
                  className="rounded-xl bg-paper px-3 py-2 font-arabic text-2xl leading-relaxed text-fg"
                  lang="ar"
                >
                  {g.ar}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">{groups.map((g) => g.hint).join(" · ")}</p>
            {ayah && <div className="mt-3"><AyahPlayer surahNumber={surah.number} ayah={ayah} compact /></div>}
          </article>
        );
      })}
    </div>
  );
}
