const STORAGE_KEY = "pvsg-community-rsvps-v1";
const EVENT_NAME = "pvsg-rsvp-change";

export function readRsvpIds(): string[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function toggleRsvpId(eventId: string): string[] {
  if (typeof window === "undefined") {
    return [];
  }
  const current = new Set(readRsvpIds());
  if (current.has(eventId)) {
    current.delete(eventId);
  } else {
    current.add(eventId);
  }
  const next = Array.from(current);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully.
  }
  return next;
}

export function subscribeRsvpChange(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(EVENT_NAME, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(EVENT_NAME, onStoreChange);
  };
}
