import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { AyahPlayer } from "@/components/read/ayah-player";
import { useProgress } from "@/lib/progress-store";
import { getSurah } from "@/lib/quran/surahs";

export const Route = createFileRoute("/read/$surahId")({
  component: SurahPage,
});

function SurahPage() {
  const { surahId } = Route.useParams();
  const surah = getSurah(surahId);
  const logRecite = useProgress((s) => s.logRecite);

  if (!surah) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl">Sourate introuvable.</p>
        <Link to="/read" className="mt-3 inline-block text-sm text-accent">
          Retour
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/read"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-fg"
      >
        <ChevronLeft className="size-4" />
        Toutes les sourates
      </Link>
      <p className="font-arabic text-3xl text-accent" dir="rtl" lang="ar">
        {surah.nameAr}
      </p>
      <h1 className="mt-1 font-display text-3xl tracking-tight">{surah.nameFr}</h1>
      <p className="mt-1 text-sm text-muted">
        {surah.meaning} · {surah.ayahs.length} versets · ʿAfasy
      </p>

      <div className="mt-6 space-y-3">
        {surah.ayahs.map((ayah) => (
          <AyahPlayer
            key={ayah.n}
            surahNumber={surah.number}
            ayah={ayah}
            onRated={(rating) => logRecite(surah.id, ayah.n, rating)}
          />
        ))}
      </div>
    </div>
  );
}
