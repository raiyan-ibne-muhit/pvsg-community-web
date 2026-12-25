import type { Metadata } from "next";
import { communityConfig } from "@/config/community";
import { communityStandings } from "@/data/standings";
import { TierboardTable } from "@/components/TierboardTable";

export const metadata: Metadata = {
  title: "Tier Board",
  description: `Sortable player standings and division points across Minecraft, Roblox, and Among Us in ${communityConfig.name}.`,
};

export default function TierboardPage() {
  return (
    <div className="space-y-8">
      <header className="liquid-surface rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          Season Standings
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Tier Board
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Track community standings across Minecraft, Roblox, and Among Us. Select any column
          header to sort ascending or descending, or filter down to a single game.
        </p>
      </header>

      <TierboardTable entries={communityStandings} />
    </div>
  );
}
