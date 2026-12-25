import Link from "next/link";
import { communityConfig } from "@/config/community";
import { BrandMark } from "./BrandMark";
import { DiscordIcon, PlatformIcon, SupportIcon } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="liquid-footer-shell mt-16">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Part 1: Go to */}
          <section
            aria-labelledby="footer-goto-heading"
            className="liquid-footer-panel flex flex-col rounded-2xl p-6"
          >
            <h2
              id="footer-goto-heading"
              className="font-display text-sm font-semibold tracking-wider text-teal uppercase"
            >
              Go to
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {communityConfig.footer.goTo.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="liquid-btn liquid-btn-ghost w-full justify-start rounded-xl px-3.5 py-2 text-sm text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Part 2: Platforms */}
          <section
            aria-labelledby="footer-platforms-heading"
            className="liquid-footer-panel flex flex-col rounded-2xl p-6"
          >
            <h2
              id="footer-platforms-heading"
              className="font-display text-sm font-semibold tracking-wider text-teal uppercase"
            >
              Platforms
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {communityConfig.footer.platforms.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn liquid-btn-ghost w-full justify-start rounded-xl px-3.5 py-2 text-sm text-text"
                    title={platform.isPlaceholder ? `${platform.label} (placeholder link)` : platform.handle}
                  >
                    <PlatformIcon id={platform.id} className="h-4 w-4 shrink-0 text-teal" />
                    <span className="truncate">{platform.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Part 3: Support */}
          <section
            aria-labelledby="footer-support-heading"
            className="liquid-footer-panel flex flex-col rounded-2xl p-6"
          >
            <h2
              id="footer-support-heading"
              className="font-display text-sm font-semibold tracking-wider text-teal uppercase"
            >
              Support
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {communityConfig.footer.support.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.href}
                    className="liquid-btn liquid-btn-ghost w-full justify-start rounded-xl px-3.5 py-2.5 text-left text-sm text-text"
                  >
                    <SupportIcon id={contact.id} className="h-4 w-4 shrink-0 text-teal" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-muted">{contact.label}</span>
                      <span className="tabular-nums block truncate text-sm text-text">
                        {contact.display}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={communityConfig.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn liquid-btn-primary mt-4 w-full rounded-xl px-4 py-2.5 text-sm"
            >
              <DiscordIcon className="h-4 w-4" />
              Join the Discord
            </a>
          </section>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-text/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <p className="text-sm text-muted">
              <span className="font-medium text-text">{communityConfig.name}</span> ·{" "}
              {communityConfig.scheduleSummary}
            </p>
          </div>
          <p className="text-xs text-muted">
            © 2026 {communityConfig.name}. All times shown in {communityConfig.timezoneLabel}.
          </p>
        </div>
      </div>
    </footer>
  );
}
