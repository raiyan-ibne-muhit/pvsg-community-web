import type { RsvpOverride } from "@/types/community";

const RSVP_STORAGE_KEY = "harborline.rsvps.v1";
const HANDLE_STORAGE_KEY = "harborline.handle.v1";
const SYNC_EVENT = "harborline:rsvp-updated";

export type RsvpMap = Record<string, RsvpOverride>;

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readRsvpMap(): RsvpMap {
  if (!canUseStorage()) return {};
  try {
    const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as RsvpMap;
  } catch {
    return {};
  }
}

export function readSavedHandle(): string {
  if (!canUseStorage()) return "";
  try {
    return window.localStorage.getItem(HANDLE_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function writeSavedHandle(handle: string): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(HANDLE_STORAGE_KEY, handle.trim());
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function sanitizeHandle(input: string): string {
  return input.trim().replace(/\s+/g, "_").slice(0, 24);
}

/**
 * Local persistence seam for Phase 1 & 2 interactive RSVPs.
 * In Phase 3, swap read/toggle calls here to hit authenticated backend persistence.
 */
export function setEventRsvp(eventId: string, handle: string, attending: boolean): RsvpMap {
  const cleanHandle = sanitizeHandle(handle);
  const current = readRsvpMap();
  const next: RsvpMap = {
    ...current,
    [eventId]: { handle: cleanHandle, attending },
  };
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
      if (cleanHandle) {
        window.localStorage.setItem(HANDLE_STORAGE_KEY, cleanHandle);
      }
      window.dispatchEvent(new CustomEvent(SYNC_EVENT));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

export function subscribeRsvpUpdates(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === RSVP_STORAGE_KEY || event.key === HANDLE_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener(SYNC_EVENT, listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(SYNC_EVENT, listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function mergeAttendees(
  seededAttendees: string[],
  override?: RsvpOverride,
): { attendees: string[]; isAttending: boolean } {
  if (!override || !override.handle) {
    return { attendees: seededAttendees, isAttending: false };
  }
  const normalizedTarget = override.handle.toLowerCase();
  const withoutUser = seededAttendees.filter(
    (name) => name.toLowerCase() !== normalizedTarget,
  );
  if (override.attending) {
    return {
      attendees: [override.handle, ...withoutUser],
      isAttending: true,
    };
  }
  return {
    attendees: withoutUser,
    isAttending: false,
  };
}
