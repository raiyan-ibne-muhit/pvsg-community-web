import type { GameSlug, StandingRow } from "@/types/community";

/**
 * Seeded standings data for Winter Split 2026 (placeholder roster tracked in AGENTS.md).
 * Phase 3 replaces this module with verified database entries managed from /mod.
 */
export const standings: StandingRow[] = [
  // Valorant
  { id: "val-kestrel", player: "kestrel", gameSlug: "valorant", division: "Tier A", points: 468, wins: 13, matches: 17, streak: "W3" },
  { id: "val-rhea", player: "rhea_s", gameSlug: "valorant", division: "Tier A", points: 452, wins: 12, matches: 16, streak: "W4" },
  { id: "val-farhan", player: "farhan_k", gameSlug: "valorant", division: "Tier A", points: 418, wins: 11, matches: 17, streak: "L1" },
  { id: "val-zayan", player: "zayan", gameSlug: "valorant", division: "Tier A", points: 396, wins: 10, matches: 16, streak: "W2" },
  { id: "val-mahi", player: "mahi", gameSlug: "valorant", division: "Tier B", points: 364, wins: 9, matches: 15, streak: "W1" },
  { id: "val-tara", player: "tara", gameSlug: "valorant", division: "Tier B", points: 341, wins: 8, matches: 14, streak: "L2" },
  { id: "val-nyx", player: "nyx", gameSlug: "valorant", division: "Tier B", points: 328, wins: 8, matches: 15, streak: "W1" },

  // Rocket League
  { id: "rl-safa", player: "safa", gameSlug: "rocket-league", division: "Premier", points: 492, wins: 15, matches: 19, streak: "W5" },
  { id: "rl-linus", player: "linus_m", gameSlug: "rocket-league", division: "Premier", points: 470, wins: 14, matches: 19, streak: "W4" },
  { id: "rl-zayan", player: "zayan", gameSlug: "rocket-league", division: "Premier", points: 434, wins: 12, matches: 18, streak: "W4" },
  { id: "rl-shuvo", player: "shuvo", gameSlug: "rocket-league", division: "Challenger", points: 388, wins: 10, matches: 17, streak: "L1" },
  { id: "rl-rafin", player: "rafin", gameSlug: "rocket-league", division: "Challenger", points: 356, wins: 9, matches: 16, streak: "W2" },
  { id: "rl-dev", player: "dev_r", gameSlug: "rocket-league", division: "Challenger", points: 312, wins: 7, matches: 15, streak: "L1" },

  // Counter-Strike 2
  { id: "cs2-nadir", player: "nadir", gameSlug: "counter-strike-2", division: "Division 1", points: 484, wins: 14, matches: 18, streak: "W3" },
  { id: "cs2-tanim", player: "tanim", gameSlug: "counter-strike-2", division: "Division 1", points: 446, wins: 12, matches: 17, streak: "W2" },
  { id: "cs2-orion", player: "orion_bd", gameSlug: "counter-strike-2", division: "Division 1", points: 408, wins: 11, matches: 18, streak: "L1" },
  { id: "cs2-irfan", player: "irfan", gameSlug: "counter-strike-2", division: "Division 2", points: 372, wins: 9, matches: 15, streak: "W1" },
  { id: "cs2-alvi", player: "alvi", gameSlug: "counter-strike-2", division: "Division 2", points: 344, wins: 8, matches: 15, streak: "L2" },
  { id: "cs2-anika", player: "anika", gameSlug: "counter-strike-2", division: "Division 2", points: 318, wins: 7, matches: 14, streak: "W1" },
];

export function getStandingsByGame(gameSlug?: GameSlug): StandingRow[] {
  const rows = gameSlug
    ? standings.filter((row) => row.gameSlug === gameSlug)
    : standings;
  return [...rows].sort((a, b) => b.points - a.points || b.wins - a.wins);
}

export function getWinRate(row: Pick<StandingRow, "wins" | "matches">): number {
  if (row.matches <= 0) return 0;
  return (row.wins / row.matches) * 100;
}
