import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { community } from "@/config/community";
import { getUpcomingEvents } from "@/data/events";
import { getStandingsByGame } from "@/data/standings";

export const metadata: Metadata = {
  title: "Games",
  description: `Explore dedicated match hubs for ${community.games.map((g) => g.name).join(", ")}.`,
};

export default function GamesDirectoryPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-[65ch]">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
          Game Hubs
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Main Games
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Open a dedicated hub to inspect that game&apos;s match nights, lobby
          rules, upcoming RSVPs, past scores, and current split standings.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {community.games.map((game) => {
          const upcomingCount = getUpcomingEvents(game.slug).length;
          const playerCount = getStandingsByGame(game.slug).length;

          return (
            <article
              key={game.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-teal-border"
            >
              <Link
                href={`/games/${game.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border"
              >
                <Image
                  src={game.coverImage}
                  alt={game.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/20 to-transparent"
                />
                <span className="absolute bottom-3 left-4 rounded border border-border-strong bg-bg/85 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-teal uppercase">
                  {game.shortName} · {game.teamSize}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-xs text-muted">{game.genre}</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-text">
                    <Link
                      href={`/games/${game.slug}`}
                      className="transition-colors group-hover:text-teal"
                    >
                      {game.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {game.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>Match night</span>
                    <span className="font-mono text-text tabular-nums">
                      {game.matchNight}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>Upcoming / Ranked</span>
                    <span className="font-mono text-text tabular-nums">
                      {upcomingCount} events · {playerCount} players
                    </span>
                  </div>
                  <Link
                    href={`/games/${game.slug}`}
                    className="mt-1 inline-flex h-10 items-center justify-center rounded-md bg-slate px-4 text-sm font-medium text-text transition-colors hover:bg-slate-hover"
                  >
                    Open {game.shortName} hub →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
