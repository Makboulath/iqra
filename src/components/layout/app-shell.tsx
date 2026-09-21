import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, CalendarRange, Gauge, House, ListOrdered } from "lucide-react";
import { StarMark } from "@/components/ornament";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

const NAV_BEGINNER = [
  { to: "/", label: "Aujourd’hui", short: "Jour", icon: House },
  { to: "/path", label: "Parcours", short: "Cours", icon: ListOrdered },
  { to: "/flow", label: "Fluidité", short: "Flux", icon: Gauge },
  { to: "/read", label: "Lire", short: "Lire", icon: BookOpen },
  { to: "/progress", label: "Progrès", short: "Suivi", icon: CalendarRange },
] as const;

const NAV_FLUENCY = [
  { to: "/", label: "Aujourd’hui", short: "Jour", icon: House },
  { to: "/flow", label: "Fluidité", short: "Flux", icon: Gauge },
  { to: "/read", label: "Lire", short: "Lire", icon: BookOpen },
  { to: "/path", label: "Parcours", short: "Cours", icon: ListOrdered },
  { to: "/progress", label: "Progrès", short: "Suivi", icon: CalendarRange },
] as const;

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hasOnboarded = useProgress((s) => s.hasOnboarded);
  const track = useProgress((s) => s.preferredTrack);
  const NAV = track === "fluency" ? NAV_FLUENCY : NAV_BEGINNER;

  if (!hasOnboarded) {
    return (
      <div className="min-h-dvh bg-bg text-fg">
        <main className="mx-auto w-full max-w-lg px-5 pb-16 pt-10">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-border bg-surface/80 px-4 py-6 backdrop-blur-sm lg:flex">
        <Link to="/" className="mb-10 flex items-center gap-2.5 px-2">
          <StarMark className="size-6" />
          <span className="font-display text-xl tracking-tight">Iqra</span>
        </Link>
        <nav className="flex flex-1 flex-col gap-1">
          {NAV.map((item) => {
            const active = isActive(pathname, item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-[var(--motion-quick)]",
                  active ? "bg-accent-soft text-accent" : "text-muted hover:bg-paper hover:text-fg",
                )}
              >
                <Icon className="size-4" strokeWidth={1.75} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="px-3 font-arabic text-sm text-subtle" dir="rtl">
          اقْرَأْ
        </p>
      </aside>

      <div className="lg:pl-56">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-bg/85 px-4 backdrop-blur-sm lg:hidden">
          <Link to="/" className="flex items-center gap-2">
            <StarMark className="size-5" />
            <span className="font-display text-lg tracking-tight">Iqra</span>
          </Link>
          <span className="font-arabic text-base text-muted" dir="rtl">
            اقْرَأْ
          </span>
        </header>
        <main className="mx-auto w-full max-w-3xl px-4 pb-28 pt-6 lg:pb-16 lg:pt-10">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden">
        <ul className="grid grid-cols-5">
          {NAV.map((item) => {
            const active = isActive(pathname, item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium tracking-wide",
                    active ? "text-accent" : "text-subtle",
                  )}
                >
                  <Icon className="size-5" strokeWidth={active ? 2 : 1.6} />
                  {item.short}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
