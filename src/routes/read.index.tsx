import { createFileRoute, Link } from "@tanstack/react-router";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProgress } from "@/lib/progress-store";
import { SURAHS } from "@/lib/quran/surahs";

export const Route = createFileRoute("/read/")({ component: ReadPage });

function ReadPage() {
  const hydrated = useHydrated();
  const lastSurahId = useProgress((s) => s.lastSurahId);
  const logs = useProgress((s) => s.reciteLogs);

  return (
    <div>
      <p className="text-sm font-medium tracking-wide text-muted">Musḥaf court</p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">Lire</h1>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
        Écoute ʿAfasy, répète, enregistre-toi. Un verset net vaut mieux que trois versets précipités.
      </p>

      <ul className="mt-6 space-y-2">
        {SURAHS.map((s) => {
          const practiced = hydrated && logs.some((l) => l.surahId === s.id);
          const last = hydrated && lastSurahId === s.id;
          return (
            <li key={s.id}>
              <Link
                to="/read/$surahId"
                params={{ surahId: s.id }}
                className="flex min-h-16 items-center gap-4 rounded-2xl bg-surface px-4 py-3 shadow-[var(--shadow-border)] transition-shadow duration-[var(--motion-quick)] hover:shadow-[var(--shadow-border-hover)]"
              >
                <span className="w-8 text-center font-display text-sm tabular-nums text-subtle">
                  {s.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{s.nameFr}</span>
                  <span className="block text-xs text-muted">
                    {s.meaning} · {s.ayahs.length} versets
                    {practiced ? " · pratiquée" : ""}
                    {last ? " · récente" : ""}
                  </span>
                </span>
                <span className="font-arabic text-xl text-fg" dir="rtl" lang="ar">
                  {s.nameAr}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
