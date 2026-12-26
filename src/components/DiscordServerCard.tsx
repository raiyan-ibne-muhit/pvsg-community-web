"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { communityConfig } from "@/config/community";
import { formatEventTime } from "@/lib/date";
import type { DiscordServerStatus } from "@/lib/discord-types";
import { DiscordIcon } from "./Icons";

interface DiscordServerCardProps {
  inGuild?: boolean | null;
  compact?: boolean;
}

export function DiscordServerCard({
  inGuild = null,
  compact = false,
}: DiscordServerCardProps) {
  const [status, setStatus] = useState<DiscordServerStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStatus = useCallback(async (isRefresh: boolean) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const response = await fetch("/api/discord/status", {
        cache: isRefresh ? "no-store" : "default",
      });
      const data = (await response.json()) as DiscordServerStatus;
      setStatus(data);
    } catch {
      const inviteCode =
        communityConfig.discordInviteUrl.split("/").filter(Boolean).pop() ?? "";
      setStatus({
        ok: false,
        inviteUrl: communityConfig.discordInviteUrl,
        inviteCode,
        guildId: null,
        name: null,
        description: null,
        iconUrl: null,
        onlineCount: null,
        memberCount: null,
        boostLevel: null,
        boostCount: null,
        verificationLevel: null,
        widgetEnabled: false,
        channels: [],
        onlineMembers: [],
        fetchedAt: new Date().toISOString(),
        error: "Unable to load live Discord status right now.",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus(false);
  }, [loadStatus]);

  return (
    <section
      aria-labelledby="discord-server-status-heading"
      className={`${compact ? "liquid-slate" : "liquid-surface"} rounded-3xl p-6 sm:p-7`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          {status?.iconUrl ? (
            <Image
              src={status.iconUrl}
              alt={`${status.name ?? communityConfig.name} Discord icon`}
              width={48}
              height={48}
              unoptimized
              className="h-12 w-12 shrink-0 rounded-2xl border border-text/20 object-cover"
            />
          ) : (
            <span className="liquid-chip-teal inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border">
              <DiscordIcon className="h-6 w-6 text-text" />
            </span>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`liquid-chip px-2.5 py-0.5 text-xs font-medium ${
                  status?.ok ? "liquid-chip-teal" : ""
                }`}
              >
                {loading ? "Connecting..." : status?.ok ? "Live Server State" : "Status Unavailable"}
              </span>
              {inGuild === true ? (
                <span className="liquid-chip liquid-chip-teal px-2.5 py-0.5 text-xs font-medium">
                  Joined
                </span>
              ) : inGuild === false ? (
                <span className="liquid-chip px-2.5 py-0.5 text-xs text-muted">
                  Not Joined Yet
                </span>
              ) : null}
            </div>
            <h2
              id="discord-server-status-heading"
              className="mt-1.5 truncate font-display text-xl font-semibold tracking-tight text-text"
            >
              {status?.name ?? `${communityConfig.name} Discord`}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadStatus(true)}
          disabled={loading || refreshing}
          className="liquid-btn liquid-btn-ghost rounded-full px-3.5 py-1.5 text-xs text-text disabled:opacity-60"
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {loading ? (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="liquid-footer-panel h-18 animate-pulse rounded-xl px-4 py-3"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : status?.ok ? (
        <>
          {status.description ? (
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
              {status.description}
            </p>
          ) : null}

          <dl
            className={`mt-5 grid grid-cols-2 gap-3 ${
              compact ? "sm:grid-cols-2" : "sm:grid-cols-4"
            }`}
          >
            <div className="liquid-footer-panel rounded-xl px-4 py-3">
              <dt className="text-xs text-muted">Online Now</dt>
              <dd className="tabular-nums mt-0.5 font-display text-2xl font-bold text-teal">
                {status.onlineCount !== null ? status.onlineCount.toLocaleString("en-US") : "—"}
              </dd>
            </div>
            <div className="liquid-footer-panel rounded-xl px-4 py-3">
              <dt className="text-xs text-muted">Total Members</dt>
              <dd className="tabular-nums mt-0.5 font-display text-2xl font-bold text-text">
                {status.memberCount !== null ? status.memberCount.toLocaleString("en-US") : "—"}
              </dd>
            </div>
            <div className="liquid-footer-panel rounded-xl px-4 py-3">
              <dt className="text-xs text-muted">Server Boosts</dt>
              <dd className="tabular-nums mt-0.5 font-display text-lg font-semibold text-text">
                Level {status.boostLevel ?? 0}
                {status.boostCount ? (
                  <span className="ml-1.5 text-xs font-normal text-muted">
                    ({status.boostCount})
                  </span>
                ) : null}
              </dd>
            </div>
            <div className="liquid-footer-panel rounded-xl px-4 py-3">
              <dt className="text-xs text-muted">Verification</dt>
              <dd className="mt-0.5 font-display text-lg font-semibold text-text">
                {status.verificationLevel ?? "Standard"}
              </dd>
            </div>
          </dl>

          {!compact && status.widgetEnabled && status.channels.length > 0 ? (
            <div className="mt-5 border-t border-text/10 pt-5">
              <h3 className="text-xs font-semibold tracking-wider text-teal uppercase">
                Active Voice &amp; Lobby Channels
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {status.channels.map((channel) => (
                  <li key={channel.id} className="liquid-chip px-3 py-1 text-xs text-text">
                    {channel.name}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!compact && status.widgetEnabled && status.onlineMembers.length > 0 ? (
            <div className="mt-5 border-t border-text/10 pt-5">
              <h3 className="text-xs font-semibold tracking-wider text-teal uppercase">
                Members Online (Widget Preview)
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {status.onlineMembers.map((member) => (
                  <li
                    key={member.id}
                    className="liquid-chip gap-2 py-1 pr-3 pl-1 text-xs text-text"
                  >
                    <Image
                      src={member.avatarUrl}
                      alt={`${member.username} avatar`}
                      width={20}
                      height={20}
                      unoptimized
                      className="h-5 w-5 rounded-full object-cover"
                    />
                    <span>{member.username}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-text/10 pt-4 text-xs text-muted">
            <span className="tabular-nums">
              Invite: <span className="text-text">discord.gg/{status.inviteCode}</span> · Updated{" "}
              {formatEventTime(status.fetchedAt)}
            </span>
            <a
              href={status.inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn liquid-btn-primary rounded-full px-4 py-2 text-xs"
            >
              <DiscordIcon className="h-3.5 w-3.5" />
              Join the Discord
            </a>
          </div>
        </>
      ) : (
        <div className="mt-5 space-y-4">
          <p className="liquid-footer-panel rounded-xl px-4 py-3 text-sm text-muted">
            {status?.error ?? "Unable to fetch live server counts from Discord right now."}
          </p>
          <a
            href={communityConfig.discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn liquid-btn-primary rounded-full px-5 py-2.5 text-sm"
          >
            <DiscordIcon className="h-4 w-4" />
            Join the Discord
          </a>
        </div>
      )}
    </section>
  );
}
