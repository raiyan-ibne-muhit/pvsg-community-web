import { community } from "@/config/community";

/**
 * Explicit locale + timezone formatting keeps SSR and client renders byte-identical
 * and avoids React hydration mismatches across regions.
 */
export function formatEventDateTime(iso: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: community.defaultTimezone,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${formatter.format(new Date(iso))} ${community.timezoneShort}`;
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: community.defaultTimezone,
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDateTile(iso: string): { weekday: string; day: string; month: string; time: string } {
  const date = new Date(iso);
  const tz = community.defaultTimezone;
  return {
    weekday: new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short" }).format(date).toUpperCase(),
    day: new Intl.DateTimeFormat("en-US", { timeZone: tz, day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "short" }).format(date).toUpperCase(),
    time: new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date),
  };
}

export interface CountdownParts {
  state: "upcoming" | "live" | "completed";
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

export function computeCountdown(
  startTimeIso: string,
  durationMinutes: number,
  nowMs: number,
): CountdownParts {
  const startMs = Date.parse(startTimeIso);
  const endMs = startMs + durationMinutes * 60_000;
  const diffMs = startMs - nowMs;

  if (diffMs <= 0) {
    if (nowMs < endMs) {
      return { state: "live", days: "00", hours: "00", minutes: "00", seconds: "00" };
    }
    return { state: "completed", days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    state: "upcoming",
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
  };
}
