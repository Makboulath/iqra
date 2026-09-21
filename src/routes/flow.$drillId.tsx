import { createFileRoute, Link } from "@tanstack/react-router";
import { DrillPlayer } from "@/components/flow/drill-player";
import { getDrill } from "@/lib/quran/fluency";

export const Route = createFileRoute("/flow/$drillId")({
  component: DrillPage,
});

function DrillPage() {
  const { drillId } = Route.useParams();
  const drill = getDrill(drillId);
  if (!drill) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl">Cette séance n’existe pas.</p>
        <Link to="/flow" className="mt-3 inline-block text-sm text-accent">
          Retour à la fluidité
        </Link>
      </div>
    );
  }
  return <DrillPlayer drill={drill} />;
}
