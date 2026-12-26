"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { communityConfig } from "@/config/community";
import type { DiscordAuthMeResponse, DiscordSessionUser } from "@/lib/discord-types";
import { BrandMark } from "./BrandMark";
import { DiscordIcon } from "./Icons";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [discordUser, setDiscordUser] = useState<DiscordSessionUser | null>(null);

  useEffect(() => {
    let active = true;
    const loadSession = () => {
      fetch("/api/auth/me", { cache: "no-store" })
        .then(async (res) => {
          if (!res.ok) return null;
          return (await res.json()) as DiscordAuthMeResponse;
        })
        .then((data) => {
          if (active) setDiscordUser(data?.user ?? null);
        })
        .catch(() => {
          if (active) setDiscordUser(null);
        });
    };

    loadSession();
    window.addEventListener("pvsg-auth-change", loadSession);
    return () => {
      active = false;
      window.removeEventListener("pvsg-auth-change", loadSession);
    };
  }, []);

  return (
    <header className="liquid-nav sticky top-0 z-40">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="liquid-btn liquid-btn-ghost rounded-2xl border-0 px-2.5 py-1.5 text-text hover:text-text"
          aria-label={`${communityConfig.name} home`}
        >
          <BrandMark />
          <span className="font-display text-base font-semibold tracking-tight text-text sm:text-lg">
            {communityConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 lg:flex">
          {communityConfig.primaryNav.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`liquid-btn rounded-full px-3.5 py-2 text-sm whitespace-nowrap ${
                  active ? "liquid-btn-active" : "liquid-btn-ghost"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {discordUser ? (
            <Link
              href="/login"
              className="liquid-btn liquid-btn-active hidden rounded-full py-1.5 pr-4 pl-2 text-sm whitespace-nowrap sm:inline-flex"
            >
              <Image
                src={discordUser.avatarUrl}
                alt={`${discordUser.username} avatar`}
                width={24}
                height={24}
                unoptimized
                className="h-6 w-6 rounded-full object-cover"
              />
              @{discordUser.username}
            </Link>
          ) : (
            <a
              href="/api/auth/discord"
              className="liquid-btn liquid-btn-primary hidden rounded-full px-4 py-2 text-sm whitespace-nowrap sm:inline-flex"
            >
              <DiscordIcon className="h-4 w-4" />
              Sign in with Discord
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="liquid-btn liquid-btn-secondary rounded-xl p-2.5 lg:hidden"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-text/15 px-4 pt-3 pb-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="liquid-surface mx-auto flex max-w-6xl flex-col gap-2 rounded-2xl p-3">
            {communityConfig.primaryNav.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`liquid-btn w-full justify-start rounded-xl px-4 py-2.5 text-sm ${
                    active ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {discordUser ? (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="liquid-btn liquid-btn-active mt-1 w-full rounded-xl px-4 py-2.5 text-sm"
              >
                <Image
                  src={discordUser.avatarUrl}
                  alt={`${discordUser.username} avatar`}
                  width={22}
                  height={22}
                  unoptimized
                  className="h-5 w-5 rounded-full object-cover"
                />
                @{discordUser.username}
              </Link>
            ) : (
              <a
                href="/api/auth/discord"
                className="liquid-btn liquid-btn-primary mt-1 w-full rounded-xl px-4 py-3 text-sm"
              >
                <DiscordIcon className="h-4 w-4" />
                Sign in with Discord
              </a>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
