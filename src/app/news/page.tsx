import type { Metadata } from "next";
import { community } from "@/config/community";
import { getSortedNews } from "@/data/news";
import { formatShortDate } from "@/lib/date";

export const metadata: Metadata = {
  title: "News",
  description: `Chronological moderator announcements and match night updates from ${community.name}.`,
};

export default function NewsPage() {
  const posts = getSortedNews();

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-10 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-[65ch]">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
          Announcements
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          News &amp; Updates
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Official schedule changes, rule revisions, standings updates, and
          event recaps posted by community moderators.
        </p>
      </header>

      <div className="divide-y divide-border rounded-xl border border-border bg-surface">
        {posts.map((post) => (
          <article key={post.id} className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className="rounded border border-teal-border bg-teal-soft px-2 py-0.5 font-mono font-medium tracking-wider text-teal uppercase">
                {post.category}
              </span>
              <time
                dateTime={post.publishedAtIso}
                className="font-mono text-muted tabular-nums"
              >
                {formatShortDate(post.publishedAtIso)}
              </time>
              <span className="text-border-strong">·</span>
              <span className="text-muted">
                <span className="font-medium text-text">{post.author}</span> ·{" "}
                {post.role}
              </span>
            </div>

            <h2 className="mt-3 max-w-[40ch] font-display text-2xl font-semibold tracking-tight text-text">
              {post.title}
            </h2>

            <div className="mt-4 max-w-[68ch] space-y-3 text-[15px] leading-relaxed text-muted">
              {post.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
