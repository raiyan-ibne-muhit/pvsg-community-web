"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { communityConfig } from "@/config/community";
import type { DiscordAuthMeResponse, DiscordSessionUser } from "@/lib/discord-types";
import { DiscordServerCard } from "./DiscordServerCard";
import { CheckIcon, DiscordIcon } from "./Icons";

const AUTH_EVENT_NAME = "pvsg-auth-change";

const ERROR_MESSAGES: Record<string, string> = {
  not_configured:
    "Discord OAuth2 credentials are not set on Netlify yet. Add DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET in your Netlify environment variables, and add your callback URL under Discord Developer Portal → OAuth2 → Redirects.",
  access_denied: "Discord authorization was canceled before completing sign-in.",
  invalid_state: "Authorization check expired or did not match. Please try signing in again.",
  token_exchange_failed:
    "Discord rejected the authorization code exchange. Double-check DISCORD_CLIENT_SECRET and the registered Redirect URI.",
  profile_fetch_failed: "Authorized with Discord, but could not load your profile details.",
  oauth_error: "Something went wrong while connecting to Discord. Please try again.",
};

export function DiscordAuthPanel() {
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const connectedParam = searchParams.get("connected");

  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [user, setUser] = useState<DiscordSessionUser | null>(null);
  const [oauthConfigured, setOauthConfigured] = useState<boolean>(true);
  const [message, setMessage] = useState<string | null>(
    connectedParam === "1" ? "Authorized with Discord." : null
  );

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as DiscordAuthMeResponse;
      })
      .then((data) => {
        if (!active || !data) return;
        setUser(data.user);
        setOauthConfigured(data.oauthConfigured);
      })
      .catch(() => {
        // Keep initial fallback state cleanly.
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setMessage("Disconnected your Discord session from this browser.");
      window.dispatchEvent(new Event(AUTH_EVENT_NAME));
    } finally {
      setSigningOut(false);
    }
  };

  const errorMessage = errorParam ? (ERROR_MESSAGES[errorParam] ?? ERROR_MESSAGES.oauth_error) : null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {errorMessage ? (
        <div
          role="alert"
          className="liquid-surface rounded-2xl border-teal/50 px-5 py-4 text-sm leading-relaxed text-text"
        >
          <p className="font-semibold text-teal">Discord connection note</p>
          <p className="mt-1 text-text/90">{errorMessage}</p>
          {errorParam === "not_configured" ? (
            <p className="mt-2 text-xs text-muted">
              Redirect URI to register:{" "}
              <code className="rounded bg-bg/60 px-1.5 py-0.5 text-text">
                https://pvsgcommunity.netlify.app/api/auth/discord/callback
              </code>
            </p>
          ) : null}
        </div>
      ) : null}

      {message && !errorMessage ? (
        <div role="status" className="liquid-slate rounded-2xl px-5 py-3.5 text-sm text-text">
          {message}
        </div>
      ) : null}

      <section className="liquid-surface rounded-3xl p-6 sm:p-9">
        {loading ? (
          <p className="text-center text-sm text-muted">Checking Discord authorization...</p>
        ) : user ? (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Image
                  src={user.avatarUrl}
                  alt={`${user.globalName} Discord avatar`}
                  width={60}
                  height={60}
                  unoptimized
                  className="h-15 w-15 rounded-2xl border border-teal/50 object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="liquid-chip liquid-chip-teal px-2.5 py-0.5 text-xs font-medium">
                      <CheckIcon className="h-3.5 w-3.5 text-teal" />
                      Authorized via Discord
                    </span>
                    {user.inGuild === true ? (
                      <span className="liquid-chip liquid-chip-teal px-2.5 py-0.5 text-xs font-medium">
                        Member of {user.guildName ?? communityConfig.name}
                      </span>
                    ) : user.inGuild === false ? (
                      <span className="liquid-chip px-2.5 py-0.5 text-xs text-muted">
                        Not in server yet
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-text">
                    {user.globalName}
                  </h2>
                  <p className="tabular-nums text-sm text-muted">
                    @{user.username} · ID {user.id}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="liquid-btn liquid-btn-secondary self-start rounded-full px-5 py-2.5 text-sm disabled:opacity-60"
              >
                {signingOut ? "Signing Out..." : "Sign Out"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-text/10 pt-5">
              {user.inGuild === false ? (
                <a
                  href={communityConfig.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn liquid-btn-primary rounded-full px-5 py-2.5 text-sm"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join the Discord
                </a>
              ) : null}
              <Link
                href="/events"
                className="liquid-btn liquid-btn-secondary rounded-full px-5 py-2.5 text-sm"
              >
                Browse Events
              </Link>
              <Link
                href="/tierboard"
                className="liquid-btn liquid-btn-ghost rounded-full px-5 py-2.5 text-sm text-text"
              >
                Tier Board
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5 text-center sm:text-left">
            <h2 className="font-display text-2xl font-bold text-text">
              Authorize with your Discord account
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              We use Discord&apos;s official OAuth2 authorization with read-only{" "}
              <code className="rounded bg-bg/50 px-1.5 py-0.5 text-xs text-text">identify</code>{" "}
              and{" "}
              <code className="rounded bg-bg/50 px-1.5 py-0.5 text-xs text-text">guilds</code>{" "}
              permissions to display your profile and confirm whether you&apos;ve joined our
              server.
            </p>

            {!oauthConfigured && !errorMessage ? (
              <p className="liquid-slate rounded-xl px-4 py-3 text-xs leading-relaxed text-text">
                Setup pending: add <code className="rounded bg-bg/50 px-1">DISCORD_CLIENT_ID</code>{" "}
                and <code className="rounded bg-bg/50 px-1">DISCORD_CLIENT_SECRET</code> in Netlify
                environment variables to activate Discord authorization. Live server counts below
                work automatically.
              </p>
            ) : null}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 sm:justify-start">
              <a
                href="/api/auth/discord"
                className="liquid-btn liquid-btn-primary rounded-full px-6 py-3 text-sm sm:text-base"
              >
                <DiscordIcon className="h-5 w-5" />
                Sign in with Discord
              </a>
              <a
                href={communityConfig.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-btn liquid-btn-secondary rounded-full px-6 py-3 text-sm sm:text-base"
              >
                Join the Discord
              </a>
            </div>
          </div>
        )}
      </section>

      <DiscordServerCard inGuild={user?.inGuild ?? null} />
    </div>
  );
}
