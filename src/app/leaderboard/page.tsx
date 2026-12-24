import type { Metadata } from "next";
import { community } from "@/config/community";
import { standings } from "@/data/standings";
import { LeaderboardTable } from "@/components/LeaderboardTable";

export const metadata: Metadata = {
  title: "Leaderboard",
  description: `${community.seasonLabel} standings across all ${community.name} games.`,
};

export default function LeaderboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-[65ch]">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
          Standings · {community.seasonLabel}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Leaderboard
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Verified split rankings across all weekly match nights. Select any
          column header to sort ascending or descending.
        </p>
      </header>

      <LeaderboardTable
        rows={standings}
        caption={`${community.name} leaderboard for ${community.seasonLabel}`}
      />
    </div>
  );
}
