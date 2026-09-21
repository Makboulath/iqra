import { cn } from "@/lib/utils";

export function StarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("text-accent", className)}
      fill="none"
    >
      <path
        d="M32 4 L35.2 26.4 L58 32 L35.2 37.6 L32 60 L28.8 37.6 L6 32 L28.8 26.4 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="4.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
