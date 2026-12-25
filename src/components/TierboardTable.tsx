"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { communityConfig, getGameName } from "@/config/community";
import type { GameSlug, StandingEntry } from "@/types/community";

type SortKey = "rank" | "player" | "division" | "points" | "wins";
type SortDir = "asc" | "desc";

interface TierboardTableProps {
  entries: StandingEntry[];
  lockedGame?: GameSlug;
  caption?: string;
}

interface RankedStanding extends StandingEntry {
  rank: number;
  winRate: number;
}

function SortIndicator({ active, dir }: { active: boolean; dir: SortDir }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`h-3.5 w-3.5 shrink-0 ${active ? "text-teal" : "text-muted/60"}`}
      aria-hidden="true"
    >
      <path
        d="M5 6.5L8 3.5L11 6.5"
        stroke="currentColor"
        strokeWidth={active && dir === "asc" ? "2" : "1.4"}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={active && dir === "desc" ? 0.35 : 1}
      />
      <path
        d="M5 9.5L8 12.5L11 9.5"
        stroke="currentColor"
        strokeWidth={active && dir === "desc" ? "2" : "1.4"}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={active && dir === "asc" ? 0.35 : 1}
      />
    </svg>
  );
}

export function TierboardTable({
  entries,
  lockedGame,
  caption = "PvsG Community standings table",
}: TierboardTableProps) {
  const [selectedGame, setSelectedGame] = useState<GameSlug | "all">(lockedGame ?? "all");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const rankedEntries = useMemo<RankedStanding[]>(() => {
    const scope = entries.filter((entry) => {
      if (lockedGame) return entry.game === lockedGame;
      return selectedGame === "all" || entry.game === selectedGame;
    });

    return [...scope]
      .sort((a, b) => b.points - a.points || b.wins - a.wins || a.player.localeCompare(b.player))
      .map((entry, idx) => ({
        ...entry,
        rank: idx + 1,
        winRate: entry.matches > 0 ? Math.round((entry.wins / entry.matches) * 100) : 0,
      }));
  }, [entries, lockedGame, selectedGame]);

  const sortedRows = useMemo(() => {
    const multiplier = sortDir === "asc" ? 1 : -1;
    return [...rankedEntries].sort((a, b) => {
      switch (sortKey) {
        case "rank":
          return (a.rank - b.rank) * multiplier;
        case "player":
          return a.player.localeCompare(b.player) * multiplier;
        case "division": {
          const aLabel = lockedGame ? a.division : `${getGameName(a.game)} ${a.division}`;
          const bLabel = lockedGame ? b.division : `${getGameName(b.game)} ${b.division}`;
          return aLabel.localeCompare(bLabel) * multiplier;
        }
        case "points":
          return (a.points - b.points) * multiplier;
        case "wins":
          return (a.wins - b.wins || a.winRate - b.winRate) * multiplier;
      }
    });
  }, [rankedEntries, sortKey, sortDir, lockedGame]);

  const handleSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDir((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextKey);
    setSortDir(nextKey === "points" || nextKey === "wins" ? "desc" : "asc");
  };

  const getAriaSort = (col: SortKey): "ascending" | "descending" | "none" => {
    if (sortKey !== col) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  };

  return (
    <div className="space-y-4">
      {!lockedGame ? (
        <div
          className="liquid-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
          role="group"
          aria-label="Filter tier board by game"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedGame("all")}
              aria-pressed={selectedGame === "all"}
              className={`liquid-btn rounded-full px-3.5 py-1.5 text-xs ${
                selectedGame === "all" ? "liquid-btn-active" : "liquid-btn-ghost"
              }`}
            >
              All Games
            </button>
            {communityConfig.games.map((game) => (
              <button
                key={game.slug}
                type="button"
                onClick={() => setSelectedGame(game.slug)}
                aria-pressed={selectedGame === game.slug}
                className={`liquid-btn rounded-full px-3.5 py-1.5 text-xs ${
                  selectedGame === game.slug ? "liquid-btn-active" : "liquid-btn-ghost"
                }`}
              >
                {game.name}
              </button>
            ))}
          </div>
          <p className="tabular-nums text-xs text-muted">
            Showing <span className="font-medium text-text">{sortedRows.length}</span> players
          </p>
        </div>
      ) : null}

      <div className="liquid-surface overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-text/15 bg-bg/45">
              <th scope="col" aria-sort={getAriaSort("rank")} className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => handleSort("rank")}
                  className={`liquid-btn rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                    sortKey === "rank" ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  Rank
                  <SortIndicator active={sortKey === "rank"} dir={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={getAriaSort("player")} className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => handleSort("player")}
                  className={`liquid-btn rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                    sortKey === "player" ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  Player
                  <SortIndicator active={sortKey === "player"} dir={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={getAriaSort("division")} className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => handleSort("division")}
                  className={`liquid-btn rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                    sortKey === "division" ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  {lockedGame ? "Division" : "Game / Division"}
                  <SortIndicator active={sortKey === "division"} dir={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={getAriaSort("points")} className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("points")}
                  className={`liquid-btn ml-auto rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                    sortKey === "points" ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  Points / Score
                  <SortIndicator active={sortKey === "points"} dir={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={getAriaSort("wins")} className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("wins")}
                  className={`liquid-btn ml-auto rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                    sortKey === "wins" ? "liquid-btn-active" : "liquid-btn-ghost"
                  }`}
                >
                  Wins / Matches
                  <SortIndicator active={sortKey === "wins"} dir={sortDir} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr key={row.id} className="liquid-row last:border-b-0">
                <td className="px-6 py-4">
                  <span
                    className={`tabular-nums inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-semibold ${
                      row.rank === 1 ? "liquid-chip liquid-chip-teal" : "liquid-chip text-muted"
                    }`}
                  >
                    #{row.rank}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-text">{row.player}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {!lockedGame ? (
                      <Link
                        href={`/games/${row.game}`}
                        className="liquid-btn liquid-btn-ghost rounded-full px-2.5 py-1 text-xs text-text"
                      >
                        {getGameName(row.game)}
                      </Link>
                    ) : null}
                    <span className="liquid-chip px-2.5 py-1 text-xs text-muted">
                      {row.division}
                    </span>
                  </div>
                </td>
                <td className="tabular-nums px-6 py-4 text-right font-semibold text-teal">
                  {row.points.toLocaleString("en-US")}
                </td>
                <td className="tabular-nums px-6 py-4 text-right text-muted">
                  <span className="font-medium text-text">{row.wins}</span> / {row.matches}{" "}
                  <span className="ml-1 text-xs">({row.winRate}%)</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
