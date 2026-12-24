import Link from "next/link";
import { community } from "@/config/community";
import { BrandMark } from "./BrandMark";
import { DiscordIcon } from "./DiscordIcon";

const FOOTER_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/games", label: "Games" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About & Rules" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-bg">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-start gap-3">
          <BrandMark className="mt-0.5 h-7 w-7 shrink-0" />
          <div>
            <p className="font-display text-sm font-semibold text-text">
              {community.name}
            </p>
            <p className="mt-0.5 text-xs text-muted">
              {community.scheduleSummary} · All times in {community.timezoneLabel}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-teal"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={community.discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-teal transition-opacity hover:opacity-85"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Discord</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
