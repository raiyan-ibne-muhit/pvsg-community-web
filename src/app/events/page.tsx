import type { Metadata } from "next";
import { community } from "@/config/community";
import { getPastEvents, getUpcomingEvents } from "@/data/events";
import { EventsBrowser } from "@/components/EventsBrowser";

export const metadata: Metadata = {
  title: "Events",
  description: `Upcoming matches, past results, game filters, and interactive RSVPs for ${community.name}.`,
};

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-[65ch]">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
          Schedule · {community.timezoneLabel}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Events &amp; Match Nights
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Filter upcoming lobbies and past results by game. RSVP ahead of
          check-in so hosts can balance teams before launch.
        </p>
      </header>

      <EventsBrowser
        upcomingEvents={upcomingEvents}
        pastEvents={pastEvents}
      />
    </div>
  );
}
