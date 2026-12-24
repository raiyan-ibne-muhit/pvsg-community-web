import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { community, getGameBySlug } from "@/config/community";
import { getPastEvents, getUpcomingEvents } from "@/data/events";
import { getStandingsByGame } from "@/data/standings";
import { DiscordIcon } from "@/components/DiscordIcon";
import { GameEventsSection } from "@/components/GameEventsSection";
import { LeaderboardTable } from "@/components/LeaderboardTable";

export function generateStaticParams() {
  return community.games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    return { title: "Game Not Found" };
  }
  return {
    title: game.name,
    description: `${game.name} schedule, results, lobby rules, and current standings for ${community.name}.`,
  };
}

export default async function GameHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const upcomingEvents = getUpcomingEvents(game.slug);
  const pastEvents = getPastEvents(game.slug);
  const standingsRows = getStandingsByGame(game.slug);

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-12 px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-5">
        <Link
          href="/games"
          className="w-fit font-mono text-xs text-muted transition-colors hover:text-teal"
        >
          ← All games
        </Link>

        <section className="relative overflow-hidden rounded-xl border border-border-strong bg-surface">
          <div className="relative min-h-[260px] w-full sm:min-h-[280px]">
            <Image
              src={game.coverImage}
              alt={game.coverAlt}
              fill
              priority
              sizes="(max-width: 1180px) 100vw, 1180px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-bg via-bg/88 to-bg/45"
            />
            <div className="relative flex flex-col justify-between gap-8 p-6 sm:p-8 lg:flex-row lg:items-end">
              <div className="max-w-[56ch]">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
                  {game.genre} · {game.teamSize} · {game.serverRegion}
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-5xl">
                  {game.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {game.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={community.discordInviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-teal px-4 text-sm font-semibold text-bg transition-colors hover:bg-teal-hover"
                  >
                    <DiscordIcon className="h-4 w-4" />
                    <span>Join Discord lobby</span>
                  </a>
                  <span className="rounded-md border border-border-strong bg-surface/90 px-3.5 py-2 font-mono text-xs text-text tabular-nums">
                    {game.matchNight}
                  </span>
                </div>
              </div>

              <div className="w-full rounded-lg border border-border-strong bg-surface/92 p-4 backdrop-blur-sm lg:w-[320px]">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-teal uppercase">
                  Lobby Format
                </p>
                <p className="mt-1 text-sm font-medium text-text">
                  {game.format}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-border pt-3 text-xs leading-relaxed text-muted">
                  {game.hubRules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Strictly this game's events */}
      <GameEventsSection
        gameName={game.name}
        upcomingEvents={upcomingEvents}
        pastEvents={pastEvents}
      />

      {/* Strictly this game's standings */}
      <section aria-labelledby="game-standings-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-teal uppercase">
              {community.seasonLabel}
            </p>
            <h2
              id="game-standings-heading"
              className="mt-1 font-display text-2xl font-semibold text-text"
            >
              {game.name} Standings
            </h2>
          </div>
          <Link
            href="/leaderboard"
            className="text-sm font-medium text-teal transition-opacity hover:opacity-80"
          >
            Full leaderboard →
          </Link>
        </div>

        <LeaderboardTable
          rows={standingsRows}
          lockedGame={game.slug}
          caption={`${game.name} standings for ${community.seasonLabel}`}
        />
      </section>
    </div>
  );
}
