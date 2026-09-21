import { createFileRoute, Link } from "@tanstack/react-router";
import { LessonPlayer } from "@/components/learn/lesson-player";
import { getLesson } from "@/lib/quran/lessons";

export const Route = createFileRoute("/learn/$lessonId")({
  component: LessonPage,
});

function LessonPage() {
  const { lessonId } = Route.useParams();
  const lesson = getLesson(lessonId);
  if (!lesson) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl">Cette leçon n’existe pas.</p>
        <Link to="/path" className="mt-3 inline-block text-sm text-accent">
          Retour au parcours
        </Link>
      </div>
    );
  }
  return <LessonPlayer lesson={lesson} />;
}
