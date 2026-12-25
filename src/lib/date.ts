import { communityConfig } from "@/config/community";

export function formatEventDate(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: communityConfig.timezoneIana,
  }).format(date);
}

export function formatEventTime(isoString: string): string {
  const date = new Date(isoString);
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: communityConfig.timezoneIana,
  }).format(date);
  return `${time} BST`;
}

export function formatShortDate(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: communityConfig.timezoneIana,
  }).format(date);
}
