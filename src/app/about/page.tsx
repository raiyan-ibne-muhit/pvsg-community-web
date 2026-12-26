import type { Metadata } from "next";
import Link from "next/link";
import { communityConfig } from "@/config/community";
import { DiscordIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About & Rules",
  description: `Learn how ${communityConfig.name} runs match nights and read our community rules.`,
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="liquid-surface rounded-3xl p-7 sm:p-10">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          Community Guide
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          About &amp; Rules
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {communityConfig.overview}
        </p>
        <p className="mt-4 text-sm text-text">
          Weekly schedule: <span className="font-semibold text-teal">{communityConfig.scheduleSummary}</span>{" "}
          <span className="text-muted">({communityConfig.timezoneLabel})</span>
        </p>
      </header>

      <section aria-labelledby="how-match-nights-heading" className="space-y-5">
        <h2
          id="how-match-nights-heading"
          className="font-display text-2xl font-semibold tracking-tight text-text"
        >
          How Match Nights Work
        </h2>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {communityConfig.matchNightSteps.map((step, index) => (
            <li key={step.title} className="liquid-surface rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <span className="tabular-nums liquid-chip liquid-chip-teal h-9 w-9 shrink-0 justify-center rounded-xl text-sm font-bold">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="community-rules-heading" className="space-y-5">
        <h2
          id="community-rules-heading"
          className="font-display text-2xl font-semibold tracking-tight text-text"
        >
          Community Rules
        </h2>

        <div className="liquid-surface overflow-hidden rounded-3xl">
          <ol className="divide-y divide-text/10">
            {communityConfig.rules.map((rule, index) => (
              <li key={rule.title} className="liquid-row flex items-start gap-4 p-6">
                <span className="tabular-nums liquid-chip h-8 w-8 shrink-0 justify-center rounded-lg text-xs font-semibold text-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-text sm:text-lg">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{rule.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="liquid-slate flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-text sm:text-2xl">
            Ready to queue for the next round?
          </h2>
          <p className="mt-1.5 text-sm text-text/85">
            Hop into Discord to check in early and get notified when weekend rounds open.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={communityConfig.discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn liquid-btn-primary rounded-full px-5 py-2.5 text-sm"
          >
            <DiscordIcon className="h-4 w-4" />
            Join the Discord
          </a>
          <Link
            href="/events"
            className="liquid-btn liquid-btn-secondary rounded-full px-5 py-2.5 text-sm"
          >
            Browse Events
          </Link>
        </div>
      </section>
    </div>
  );
}
