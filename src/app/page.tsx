import Link from "next/link";
import { community, getGameBySlug } from "@/config/community";
import { getUpcomingEvents } from "@/data/events";
import { getSortedNews } from "@/data/news";
import { formatShortDate } from "@/lib/date";
import { DiscordIcon } from "@/components/DiscordIcon";
import { NextEventPanel } from "@/components/NextEventPanel";
import { UpcomingEventSummaryRow } from "@/components/UpcomingEventSummaryRow";

export default function HomePage() {
  const upcoming = getUpcomingEvents();
  const nextEvent = upcoming[0];
  const nextEventGame = nextEvent ? getGameBySlug(nextEvent.gameSlug) : undefined;
  const followingEvents = upcoming.slice(1, 5);
  const latestNews = getSortedNews().slice(0, 3);

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-16 px-5 py-10 sm:px-6 sm:py-14 lg:gap-20 lg:px-8">
      {/* Primary focal section: 5-second clarity + Next Event Panel */}
      <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-3">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
              {community.seasonLabel} · {community.timezoneLabel}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-text sm:text-[44px]">
              {community.name}
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted sm:text-[17px]">
              {community.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={community.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-teal px-5 text-sm font-semibold text-bg transition-colors hover:bg-teal-hover"
            >
              <DiscordIcon className="h-4 w-4 shrink-0" />
              <span>Join the Discord</span>
            </a>
            <Link
              href="/events"
              className="inline-flex h-11 items-center justify-center rounded-md bg-slate px-5 text-sm font-medium text-text transition-colors hover:bg-slate-hover"
            >
              View Schedule
            </Link>
          </div>

          <div className="mt-2 border-t border-border pt-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
              Weekly match nights
            </p>
            <ul className="mt-3 divide-y divide-border">
              {community.games.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/games/${game.slug}`}
                    className="group flex items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:text-teal"
                  >
                    <span className="flex items-center gap-2.5 font-medium text-text group-hover:text-teal">
                      <span className="font-mono text-[11px] text-teal">
                        {game.shortName}
                      </span>
                      <span>{game.name}</span>
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {game.matchNight}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {nextEvent && nextEventGame ? (
            <NextEventPanel event={nextEvent} game={nextEventGame} />
          ) : (
            <section className="rounded-xl border border-border bg-surface p-8">
              <h2 className="font-display text-xl font-semibold text-text">
                No upcoming events scheduled
              </h2>
              <p className="mt-2 text-sm text-muted">
                Check Discord announcements for the next lobby posting.
              </p>
            </section>
          )}
        </div>
      </section>

      {/* Upcoming Events */}
      <section aria-labelledby="upcoming-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-teal uppercase">
              Schedule
            </p>
            <h2
              id="upcoming-heading"
              className="mt-1 font-display text-2xl font-semibold text-text sm:text-[28px]"
            >
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/events"
            className="text-sm font-medium text-teal transition-opacity hover:opacity-80"
          >
            All events & filters →
          </Link>
        </div>

        <ul className="overflow-hidden rounded-xl border border-border bg-surface">
          {followingEvents.map((event) => (
            <UpcomingEventSummaryRow key={event.id} event={event} />
          ))}
        </ul>
      </section>

      {/* Latest News */}
      <section aria-labelledby="news-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-teal uppercase">
              Announcements
            </p>
            <h2
              id="news-heading"
              className="mt-1 font-display text-2xl font-semibold text-text sm:text-[28px]"
            >
              Latest News
            </h2>
          </div>
          <Link
            href="/news"
            className="text-sm font-medium text-teal transition-opacity hover:opacity-80"
          >
            Read all announcements →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {latestNews.map((post) => (
            <article
              key={post.id}
              className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium tracking-wider text-teal uppercase">
                    {post.category}
                  </span>
                  <time
                    dateTime={post.publishedAtIso}
                    className="font-mono text-muted tabular-nums"
                  >
                    {formatShortDate(post.publishedAtIso)}
                  </time>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-text">
                  <Link
                    href="/news"
                    className="transition-colors hover:text-teal"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </div>
              <p className="mt-5 border-t border-border pt-3 text-xs text-muted">
                <span className="font-medium text-text">{post.author}</span> ·{" "}
                {post.role}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
