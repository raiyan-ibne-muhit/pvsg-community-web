import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { communityConfig } from "@/config/community";
import { communityEvents } from "@/data/events";
import { communityStandings } from "@/data/standings";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Games",
  description: `Explore dedicated hubs for Minecraft, Roblox, and Among Us in ${communityConfig.name}.`,
};

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <header className="liquid-surface rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          3 Active Hubs
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Game Directory
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Each main game has its own dedicated hub containing only that game&apos;s upcoming and
          past events alongside current standings.
        </p>
      </header>

      <section aria-label="Main game hubs" className="grid grid-cols-1 gap-6">
        {communityConfig.games.map((game) => {
          const upcomingCount = communityEvents.filter(
            (event) => event.game === game.slug && event.status === "upcoming"
          ).length;
          const pastCount = communityEvents.filter(
            (event) => event.game === game.slug && event.status === "past"
          ).length;
          const playerCount = communityStandings.filter((entry) => entry.game === game.slug).length;

          return (
            <article
              key={game.slug}
              className="liquid-surface group grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-text/10 lg:col-span-5 lg:aspect-auto lg:min-h-[260px] lg:border-r lg:border-b-0">
                <Image
                  src={game.imageSrc}
                  alt={game.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="liquid-chip absolute bottom-4 left-4 px-3 py-1 text-xs font-medium">
                  {game.matchDay}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {game.modes.map((mode) => (
                      <span key={mode} className="liquid-chip px-3 py-1 text-xs text-muted">
                        {mode}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
                    {game.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {game.description}
                  </p>
                  <p className="mt-3 text-xs text-muted">
                    Session format: <span className="text-text">{game.sessionFormat}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-text/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="tabular-nums flex flex-wrap gap-4 text-xs text-muted">
                    <span>
                      <strong className="text-text">{upcomingCount}</strong> upcoming
                    </span>
                    <span>
                      <strong className="text-text">{pastCount}</strong> past
                    </span>
                    <span>
                      <strong className="text-text">{playerCount}</strong> ranked players
                    </span>
                  </div>

                  <Link
                    href={`/games/${game.slug}`}
                    className="liquid-btn liquid-btn-primary rounded-full px-5 py-2.5 text-sm whitespace-nowrap"
                  >
                    Enter {game.name} Hub
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
