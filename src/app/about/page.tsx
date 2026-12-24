import type { Metadata } from "next";
import Link from "next/link";
import { community } from "@/config/community";
import { DiscordIcon } from "@/components/DiscordIcon";

export const metadata: Metadata = {
  title: "About & Rules",
  description: `How match nights work and the community rules for ${community.name}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-14 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Community overview */}
      <section className="grid grid-cols-1 gap-8 border-b border-border pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
            About
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            About {community.name}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
            {community.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={community.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-teal px-5 text-sm font-semibold text-bg transition-colors hover:bg-teal-hover"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Join the Discord</span>
            </a>
            <Link
              href="/events"
              className="inline-flex h-11 items-center rounded-md bg-slate px-5 text-sm font-medium text-text transition-colors hover:bg-slate-hover"
            >
              Browse Events
            </Link>
          </div>
        </div>

        <aside className="rounded-xl border border-slate-border bg-slate-soft p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-text">
            Quick Facts
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2.5">
              <dt className="text-muted">Active Split</dt>
              <dd className="font-mono text-text">{community.seasonLabel}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2.5">
              <dt className="text-muted">Schedule Timezone</dt>
              <dd className="font-mono text-text">{community.timezoneLabel}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2.5">
              <dt className="text-muted">Weekly Cadence</dt>
              <dd className="font-mono text-right text-text tabular-nums">
                {community.games.length} nights / week
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">Main Titles</dt>
              <dd className="text-right font-medium text-text">
                {community.games.map((g) => g.shortName).join(" · ")}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* How match nights work */}
      <section aria-labelledby="how-it-works-heading" className="flex flex-col gap-6">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
            Match Flow
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-1 font-display text-2xl font-semibold text-text sm:text-[28px]"
          >
            How Match Nights Work
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {community.matchNightSteps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-xl border border-border bg-surface p-5"
            >
              <span className="font-mono text-sm font-semibold text-teal tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Numbered Community Rules */}
      <section aria-labelledby="rules-heading" className="flex flex-col gap-6">
        <div className="max-w-[65ch]">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
            Code of Conduct
          </p>
          <h2
            id="rules-heading"
            className="mt-1 font-display text-2xl font-semibold text-text sm:text-[28px]"
          >
            Community Rules
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Every player participating in scheduled lobbies or ranked split
            nights agrees to the eight rules below.
          </p>
        </div>

        <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
          {community.rules.map((rule) => (
            <li
              key={rule.number}
              className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-baseline sm:gap-6 sm:px-7"
            >
              <span className="w-10 shrink-0 font-mono text-sm font-semibold text-teal tabular-nums">
                {rule.number}
              </span>
              <div className="max-w-[70ch]">
                <h3 className="font-display text-lg font-semibold text-text">
                  {rule.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {rule.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
