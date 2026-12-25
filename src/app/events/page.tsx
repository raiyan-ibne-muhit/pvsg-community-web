import type { Metadata } from "next";
import { communityConfig } from "@/config/community";
import { communityEvents } from "@/data/events";
import { EventsBrowser } from "@/components/EventsBrowser";

export const metadata: Metadata = {
  title: "Events",
  description: `Browse upcoming and past ${communityConfig.name} match nights for Minecraft, Roblox, and Among Us.`,
};

export default function EventsPage() {
  return (
    <div className="space-y-8">
      <header className="liquid-surface rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          All times in {communityConfig.timezoneLabel}
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Community Events
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Switch between upcoming match nights and past recaps, filter by game, and reserve your
          spot. RSVPs save locally in this browser for the public build before Discord check-in.
        </p>
      </header>

      <EventsBrowser events={communityEvents} />
    </div>
  );
}
