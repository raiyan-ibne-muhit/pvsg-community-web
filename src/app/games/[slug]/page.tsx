import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { communityConfig, getGameBySlug } from "@/config/community";
import { communityEvents } from "@/data/events";
import { communityStandings } from "@/data/standings";
import { GameHubEvents } from "@/components/GameHubEvents";
import { TierboardTable } from "@/components/TierboardTable";
import { DiscordIcon } from "@/components/Icons";

interface GameHubPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return communityConfig.games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: GameHubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    return { title: "Game Not Found" };
  }
  return {
    title: `${game.name} Hub`,
    description: `${game.name} events and current standings for ${communityConfig.name}.`,
  };
}

export default async function GameHubPage({ params }: GameHubPageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const gameEvents = communityEvents.filter((event) => event.game === game.slug);
  const gameStandings = communityStandings.filter((entry) => entry.game === game.slug);

  return (
    <div className="space-y-12">
      <div>
        <Link
          href="/games"
          className="liquid-btn liquid-btn-ghost mb-4 rounded-full px-3.5 py-1.5 text-xs text-text"
        >
          ← Back to Games
        </Link>

        <section className="liquid-surface relative overflow-hidden rounded-3xl">
          <div className="relative h-56 w-full sm:h-72">
            <Image
              src={game.imageSrc}
              alt={game.imageAlt}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/20"
              aria-hidden="true"
            />
            <div className="absolute right-6 bottom-6 left-6 sm:right-8 sm:bottom-8 sm:left-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
                  {game.matchDay}
                </span>
                {game.modes.map((mode) => (
                  <span key={mode} className="liquid-chip px-3 py-1 text-xs text-text">
                    {mode}
                  </span>
                ))}
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-5xl">
                {game.name} Hub
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-text/15 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-sm leading-relaxed text-muted sm:text-base">{game.description}</p>
              <p className="mt-2 text-xs text-muted">
                Format: <span className="text-text">{game.sessionFormat}</span>
              </p>
            </div>
            <a
              href={communityConfig.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn liquid-btn-primary shrink-0 rounded-full px-5 py-2.5 text-sm"
            >
              <DiscordIcon className="h-4 w-4" />
              Join {game.name} Lobby
            </a>
          </div>
        </section>
      </div>

      <section aria-label={`${game.name} events`}>
        <GameHubEvents gameName={game.name} events={gameEvents} />
      </section>

      <section aria-labelledby="hub-standings-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="hub-standings-heading"
              className="font-display text-2xl font-semibold tracking-tight text-text"
            >
              Current {game.name} Standings
            </h2>
            <p className="mt-1 text-sm text-muted">
              Showing only ranked {game.name} players. Click column headers to sort.
            </p>
          </div>
          <Link
            href="/tierboard"
            className="liquid-btn liquid-btn-ghost rounded-full px-4 py-2 text-xs text-text"
          >
            Full Tier Board →
          </Link>
        </div>

        <TierboardTable
          entries={gameStandings}
          lockedGame={game.slug}
          caption={`${game.name} division standings`}
        />
      </section>
    </div>
  );
}
