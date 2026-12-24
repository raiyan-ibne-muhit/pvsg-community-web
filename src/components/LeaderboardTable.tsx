"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { GameSlug, StandingRow } from "@/types/community";
import { community, getGameName } from "@/config/community";
import { getWinRate } from "@/data/standings";

type SortKey = "rank" | "player" | "game" | "points" | "wins" | "winRate";
type SortDir = "asc" | "desc";

interface LeaderboardTableProps {
  rows: StandingRow[];
  lockedGame?: GameSlug;
  caption?: string;
}

function SortIcon({ active, direction }: { active: boolean; direction: SortDir }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`h-3 w-3 shrink-0 transition-colors ${
        active ? "text-teal" : "text-muted/60"
      }`}
    >
      <path
        d="M3.2 4.6L6 1.8L8.8 4.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        opacity={active && direction === "desc" ? 0.25 : 1}
      />
      <path
        d="M3.2 7.4L6 10.2L8.8 7.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        opacity={active && direction === "asc" ? 0.25 : 1}
      />
    </svg>
  );
}

export function LeaderboardTable({
  rows,
  lockedGame,
  caption = "Community standings table",
}: LeaderboardTableProps) {
  const [gameFilter, setGameFilter] = useState<GameSlug | "all">(
    lockedGame ?? "all",
  );
  const [sortKey, setSortKey] = useState<SortKey>("points");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const activeFilter = lockedGame ?? gameFilter;

  const rankedRows = useMemo(() => {
    const filtered =
      activeFilter === "all"
        ? rows
        : rows.filter((row) => row.gameSlug === activeFilter);

    const byPoints = [...filtered].sort(
      (a, b) => b.points - a.points || b.wins - a.wins || a.player.localeCompare(b.player),
    );
    const withRanks = byPoints.map((row, index) => ({
      ...row,
      rank: index + 1,
      winRate: getWinRate(row),
    }));

    return [...withRanks].sort((a, b) => {
      let comparison = 0;
      switch (sortKey) {
        case "rank":
          comparison = a.rank - b.rank;
          break;
        case "player":
          comparison = a.player.localeCompare(b.player);
          break;
        case "game":
          comparison =
            getGameName(a.gameSlug).localeCompare(getGameName(b.gameSlug)) ||
            a.division.localeCompare(b.division);
          break;
        case "points":
          comparison = a.points - b.points;
          break;
        case "wins":
          comparison = a.wins - b.wins || a.matches - b.matches;
          break;
        case "winRate":
          comparison = a.winRate - b.winRate;
          break;
      }
      if (comparison === 0) comparison = a.rank - b.rank;
      return sortDir === "asc" ? comparison : -comparison;
    });
  }, [rows, activeFilter, sortKey, sortDir]);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "player" || key === "game" || key === "rank" ? "asc" : "desc");
    }
  }

  function ariaSortFor(key: SortKey): "ascending" | "descending" | "none" {
    if (sortKey !== key) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  }

  return (
    <div className="flex flex-col gap-5">
      {!lockedGame && (
        <div
          role="group"
          aria-label="Filter standings by game"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={activeFilter === "all"}
            onClick={() => setGameFilter("all")}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeFilter === "all"
                ? "border-teal-border bg-teal-soft text-teal"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
            }`}
          >
            All Games
          </button>
          {community.games.map((game) => {
            const active = activeFilter === game.slug;
            return (
              <button
                key={game.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setGameFilter(game.slug)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-teal-border bg-teal-soft text-teal"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
                }`}
              >
                {game.name}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        Showing {rankedRows.length} players sorted by {sortKey},{" "}
        {sortDir === "asc" ? "ascending" : "descending"}.
      </p>

      <div className="table-scroll overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border-strong bg-surface-inset text-xs tracking-wider text-muted uppercase">
              <th scope="col" aria-sort={ariaSortFor("rank")} className="w-20 px-4 py-3.5 font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("rank")}
                  className="inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>Rank</span>
                  <SortIcon active={sortKey === "rank"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={ariaSortFor("player")} className="px-4 py-3.5 font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("player")}
                  className="inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>Player</span>
                  <SortIcon active={sortKey === "player"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={ariaSortFor("game")} className="px-4 py-3.5 font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("game")}
                  className="inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>{lockedGame ? "Division" : "Game / Division"}</span>
                  <SortIcon active={sortKey === "game"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={ariaSortFor("points")} className="px-4 py-3.5 text-right font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("points")}
                  className="ml-auto inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>Points</span>
                  <SortIcon active={sortKey === "points"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={ariaSortFor("wins")} className="px-4 py-3.5 text-right font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("wins")}
                  className="ml-auto inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>Wins / Matches</span>
                  <SortIcon active={sortKey === "wins"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" aria-sort={ariaSortFor("winRate")} className="px-4 py-3.5 text-right font-mono">
                <button
                  type="button"
                  onClick={() => handleSort("winRate")}
                  className="ml-auto inline-flex items-center gap-1.5 uppercase transition-colors hover:text-text"
                >
                  <span>Win %</span>
                  <SortIcon active={sortKey === "winRate"} direction={sortDir} />
                </button>
              </th>
              <th scope="col" className="w-24 px-4 py-3.5 text-right font-mono">
                Form
              </th>
            </tr>
          </thead>

          <tbody>
            {rankedRows.map((row) => {
              const isTopThree = row.rank <= 3;
              return (
                <tr
                  key={row.id}
                  className="border-b border-border transition-colors last:border-b-0 hover:bg-surface-hover"
                >
                  <td className="px-4 py-3.5 font-mono font-semibold tabular-nums">
                    <span className={isTopThree ? "text-teal" : "text-muted"}>
                      #{String(row.rank).padStart(2, "0")}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-sm font-medium text-text">
                    {row.player}
                  </td>
                  <td className="px-4 py-3.5">
                    {lockedGame ? (
                      <span className="text-sm text-muted">{row.division}</span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/games/${row.gameSlug}`}
                          className="text-sm font-medium text-text transition-colors hover:text-teal"
                        >
                          {getGameName(row.gameSlug)}
                        </Link>
                        <span className="whitespace-nowrap rounded border border-border bg-surface-inset px-2 py-0.5 font-mono text-[11px] text-muted">
                          {row.division}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono font-semibold text-text tabular-nums">
                    {row.points}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-muted tabular-nums">
                    <span className="text-text">{row.wins}</span> / {row.matches}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-muted tabular-nums">
                    {row.winRate.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                    <span
                      className={`inline-block whitespace-nowrap rounded px-2 py-0.5 ${
                        row.streak.startsWith("W")
                          ? "border border-teal-border bg-teal-soft text-teal"
                          : "border border-border bg-surface-inset text-muted"
                      }`}
                    >
                      {row.streak}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
