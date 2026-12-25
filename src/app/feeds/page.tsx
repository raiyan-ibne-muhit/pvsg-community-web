import type { Metadata } from "next";
import Link from "next/link";
import { communityConfig, getGameName } from "@/config/community";
import { communityFeeds } from "@/data/feeds";
import { formatEventDate, formatEventTime } from "@/lib/date";

export const metadata: Metadata = {
  title: "Feeds",
  description: `Chronological moderator announcements, schedules, and recaps from ${communityConfig.name}.`,
};

export default function FeedsPage() {
  const posts = [...communityFeeds].sort(
    (a, b) => new Date(b.publishedAtIso).getTime() - new Date(a.publishedAtIso).getTime()
  );

  return (
    <div className="space-y-8">
      <header className="liquid-surface rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          Moderator Updates
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Community Feeds
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Chronological announcements from PvsG moderators covering tournament check-ins, scoring
          adjustments, match night recaps, and schedule reminders.
        </p>
      </header>

      <div className="space-y-5">
        {posts.map((post) => (
          <article key={post.id} className="liquid-surface rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
                  {post.category}
                </span>
                {post.relatedGame ? (
                  <Link
                    href={`/games/${post.relatedGame}`}
                    className="liquid-btn liquid-btn-ghost rounded-full px-3 py-1 text-xs text-text"
                  >
                    {getGameName(post.relatedGame)}
                  </Link>
                ) : null}
              </div>

              <time
                dateTime={post.publishedAtIso}
                className="tabular-nums text-xs font-medium text-muted"
              >
                {formatEventDate(post.publishedAtIso)} · {formatEventTime(post.publishedAtIso)}
              </time>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text">
              {post.title}
            </h2>

            <p className="mt-2 text-xs text-muted">
              Posted by <span className="font-semibold text-text">{post.author}</span> ·{" "}
              <span>{post.role}</span>
            </p>

            <div className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-text/90 sm:text-base">
              <p className="font-medium text-text">{post.summary}</p>
              {post.body.map((paragraph, idx) => (
                <p key={idx} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
