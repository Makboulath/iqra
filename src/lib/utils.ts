import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDay(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(key: string, n: number): string {
  const dt = parseDay(key);
  dt.setDate(dt.getDate() + n);
  return todayKey(dt);
}

export function isYesterday(prev: string, now = todayKey()): boolean {
  return addDays(prev, 1) === now;
}

export function pad3(n: number): string {
  return String(n).padStart(3, "0");
}
