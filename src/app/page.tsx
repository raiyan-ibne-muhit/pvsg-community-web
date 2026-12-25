import Image from "next/image";
import Link from "next/link";
import { communityConfig, getGameName } from "@/config/community";
import { communityEvents } from "@/data/events";
import { communityFeeds } from "@/data/feeds";
import { formatEventDate, formatEventTime, formatShortDate } from "@/lib/date";
import { ArrowRightIcon, DiscordIcon } from "@/components/Icons";

export default function HomePage() {
  const nextEvent = [...communityEvents]
    .filter((event) => event.status === "upcoming")
    .sort((a, b) => new Date(a.startsAtIso).getTime() - new Date(b.startsAtIso).getTime())[0];

  const latestNews = [...communityFeeds]
    .sort((a, b) => new Date(b.publishedAtIso).getTime() - new Date(a.publishedAtIso).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero: 5-second clarity for first-time visitors */}
      <section aria-labelledby="hero-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="liquid-surface flex flex-col justify-between rounded-3xl p-7 sm:p-10 lg:col-span-8">
          <div>
            <p className="liquid-chip liquid-chip-teal px-3.5 py-1 text-xs font-medium tracking-wide">
              Minecraft · Roblox · Among Us
            </p>
            <h1
              id="hero-heading"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl"
            >
              {communityConfig.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {communityConfig.tagline} We run hosted sessions every{" "}
              <span className="font-medium text-text">{communityConfig.scheduleSummary}</span> with
              clear RSVPs, dedicated game hubs, and fair standings.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={communityConfig.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn liquid-btn-primary rounded-full px-6 py-3 text-sm sm:text-base"
            >
              <DiscordIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              Join the Discord
            </a>
            <Link
              href="/events"
              className="liquid-btn liquid-btn-secondary rounded-full px-6 py-3 text-sm sm:text-base"
            >
              View Events
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <aside
          aria-labelledby="next-session-heading"
          className="liquid-slate flex flex-col justify-between rounded-3xl p-7 lg:col-span-4"
        >
          {nextEvent ? (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2
                    id="next-session-heading"
                    className="font-display text-xs font-semibold tracking-wider text-teal uppercase"
                  >
                    Next Match Night
                  </h2>
                  <span className="liquid-chip px-2.5 py-0.5 text-xs font-medium">
                    {getGameName(nextEvent.game)}
                  </span>
                </div>
                <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-text">
                  {nextEvent.title}
                </p>
                <p className="tabular-nums mt-2 text-sm text-muted">
                  {formatEventDate(nextEvent.startsAtIso)}
                  <br />
                  {formatEventTime(nextEvent.startsAtIso)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-text/90">{nextEvent.format}</p>
                <p className="tabular-nums mt-3 text-xs text-muted">
                  <strong className="text-text">{nextEvent.baseRsvpCount}</strong> /{" "}
                  {nextEvent.capacity} seats claimed · Host: {nextEvent.host}
                </p>
              </div>
              <Link
                href="/events"
                className="liquid-btn liquid-btn-secondary mt-6 w-full rounded-full px-4 py-2.5 text-sm"
              >
                RSVP on Events
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <div>
              <h2
                id="next-session-heading"
                className="font-display text-xs font-semibold tracking-wider text-teal uppercase"
              >
                Schedule
              </h2>
              <p className="mt-3 text-sm text-muted">{communityConfig.scheduleSummary}</p>
            </div>
          )}
        </aside>
      </section>

      {/* Main Games overview */}
      <section aria-labelledby="games-overview-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="games-overview-heading"
              className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl"
            >
              Our Main Games
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Jump into a dedicated hub for schedules, past results, and current standings.
            </p>
          </div>
          <Link
            href="/games"
            className="liquid-btn liquid-btn-ghost rounded-full px-4 py-2 text-sm text-text"
          >
            All Game Hubs
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {communityConfig.games.map((game) => (
            <article
              key={game.slug}
              className="liquid-surface group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-text/10">
                <Image
                  src={game.imageSrc}
                  alt={game.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/25 to-transparent"
                  aria-hidden="true"
                />
                <span className="liquid-chip absolute bottom-3 left-3 px-3 py-1 text-xs font-medium">
                  {game.matchDay}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-text">{game.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{game.tagline}</p>
                </div>
                <Link
                  href={`/games/${game.slug}`}
                  className="liquid-btn liquid-btn-secondary mt-5 w-full rounded-full px-4 py-2 text-sm"
                >
                  Open {game.name} Hub
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Latest News: Recent moderator announcements */}
      <section aria-labelledby="latest-news-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="latest-news-heading"
              className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl"
            >
              Latest News
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Recent moderator announcements, schedule updates, and match recaps.
            </p>
          </div>
          <Link
            href="/feeds"
            className="liquid-btn liquid-btn-ghost rounded-full px-4 py-2 text-sm text-text"
          >
            View All Feeds
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {latestNews.map((post) => (
            <article
              key={post.id}
              className="liquid-surface flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="liquid-chip liquid-chip-teal px-2.5 py-0.5 font-medium">
                    {post.category}
                  </span>
                  <time dateTime={post.publishedAtIso} className="tabular-nums text-muted">
                    {formatShortDate(post.publishedAtIso)}
                  </time>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-text">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{post.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-text/10 pt-3.5 text-xs text-muted">
                <span>
                  {post.author} · <span className="text-text">{post.role}</span>
                </span>
                <Link
                  href="/feeds"
                  className="font-medium text-teal underline-offset-4 hover:underline"
                >
                  Read
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
