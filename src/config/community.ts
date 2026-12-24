import type { CommunityConfig, GameConfig, GameSlug } from "@/types/community";

/**
 * Centralized community metadata.
 * Replace placeholder values tracked in AGENTS.md -> "Active Placeholders" here.
 */
export const community: CommunityConfig = {
  name: "Harborline Gaming",
  shortMark: "HLG",
  tagline: "Organized weekly scrims, customs, and ranked nights.",
  description:
    "A focused competitive gaming club running scheduled weekly match nights across Valorant, Rocket League, and Counter-Strike 2. RSVP ahead, check in on Discord, and track split standings.",
  seasonLabel: "Winter Split 2026",
  discordInviteUrl: "https://discord.gg/harborline-example",
  defaultTimezone: "Asia/Dhaka",
  timezoneLabel: "BST (UTC+6)",
  timezoneShort: "BST",
  scheduleSummary: "Wed, Fri & Sat nights · 20:00–21:00 BST",
  games: [
    {
      slug: "valorant",
      name: "Valorant",
      shortName: "VAL",
      genre: "Tactical Shooter",
      teamSize: "5v5",
      matchNight: "Fridays · 20:00 BST",
      format: "Best of 3 balanced custom lobbies",
      serverRegion: "Singapore",
      summary:
        "Balanced captain-drafted five-stacks with competitive map veto, dedicated overtime rules, and weekly split points.",
      hubRules: [
        "All lobbies use Tournament Mode with standard overtime (win by 2).",
        "Map veto runs in the Discord match thread 15 minutes before start.",
        "Smurfing or alternate accounts are strictly prohibited for draft balance.",
      ],
      coverImage: "/images/game-valorant.jpg",
      coverAlt: "Minimalist architectural courtyard lit in muted slate and seafoam teal at dusk",
    },
    {
      slug: "rocket-league",
      name: "Rocket League",
      shortName: "RL",
      genre: "Vehicular Soccer",
      teamSize: "3v3",
      matchNight: "Wednesdays · 20:00 BST",
      format: "Four-round Swiss bracket, Bo5 finals",
      serverRegion: "Asia-SE Maritime",
      summary:
        "Fast midweek 3v3 Swiss nights with seeded rotations and recorded standings across the full winter split.",
      hubRules: [
        "Matches use standard DFH Stadium / competitive arena rotation only.",
        "Teams must join the private lobby within 5 minutes of bracket posting.",
        "Disconnections within the first 30 seconds before any goal allow one replay.",
      ],
      coverImage: "/images/game-rocket-league.jpg",
      coverAlt: "Enclosed indoor stadium dome at twilight with soft seafoam teal horizon floodlights",
    },
    {
      slug: "counter-strike-2",
      name: "Counter-Strike 2",
      shortName: "CS2",
      genre: "Tactical Shooter",
      teamSize: "5v5",
      matchNight: "Saturdays · 21:00 BST",
      format: "Pick-up 10-mans (MR12)",
      serverRegion: "Singapore / Mumbai",
      summary:
        "Structured Saturday 10-mans running Active Duty maps, clean voice comms, and automated stat verification via screenshot.",
      hubRules: [
        "Active Duty map pool only; captains alternate bans down to the decider.",
        "MR12 regulation with MR3 overtime at $10,000 start money.",
        "One 60-second tactical timeout per side; pauses require lobby host approval.",
      ],
      coverImage: "/images/game-cs2.jpg",
      coverAlt: "Brutalist concrete colonnade opening onto a dusk courtyard with slate-teal sky",
    },
  ],
  matchNightSteps: [
    {
      step: "01",
      title: "RSVP before check-in",
      detail:
        "Claim your seat on the event card so moderators can balance lobbies and cap backups before match night starts.",
    },
    {
      step: "02",
      title: "Check in on Discord",
      detail:
        "Join the game voice channel and confirm readiness 15 minutes prior to the scheduled start time.",
    },
    {
      step: "03",
      title: "Draft & play the lobby",
      detail:
        "Captains pick balanced rosters from checked-in members, complete the map veto, and launch the match server.",
    },
    {
      step: "04",
      title: "Log results & standings",
      detail:
        "Post the final scoreboard screenshot in the match thread. Moderators verify results and update the leaderboard.",
    },
  ],
  rules: [
    {
      number: "01",
      title: "Respect players and moderators",
      detail:
        "Competitive banter is fine; harassment, slurs, personal attacks, or deliberate griefing result in immediate removal.",
    },
    {
      number: "02",
      title: "Honor your RSVP",
      detail:
        "Cancel your RSVP at least 2 hours early if plans change so reserve players can fill the slot without delaying the lobby.",
    },
    {
      number: "03",
      title: "Use one verified account",
      detail:
        "Register your main in-game handle accurately. Hidden alternate accounts skew draft balancing and forfeit split points.",
    },
    {
      number: "04",
      title: "Check in on time",
      detail:
        "Seats not confirmed in Discord voice 10 minutes before lobby launch are released to the standby queue.",
    },
    {
      number: "05",
      title: "No cheats, exploits, or third-party scripts",
      detail:
        "Zero tolerance for unauthorized overlays, bugs used for unfair advantage, or macro abuse. Confirmed cases trigger a permanent ban.",
    },
    {
      number: "06",
      title: "Keep match comms clear",
      detail:
        "Use push-to-talk or calibrated noise suppression during live rounds and keep side-channel chatter out of active match threads.",
    },
    {
      number: "07",
      title: "Submit disputes privately",
      detail:
        "Send scoreboard issues, pauses, or conduct reports to an on-duty moderator in Discord rather than arguing in public chat.",
    },
    {
      number: "08",
      title: "Follow the host call during live matches",
      detail:
        "Lobby hosts keep schedules moving. Final rulings on remakes, subs, or server selection stand for the night and can be reviewed afterward.",
    },
  ],
};

export function getGameBySlug(slug: string): GameConfig | undefined {
  return community.games.find((game) => game.slug === slug);
}

export function getGameName(slug: GameSlug): string {
  return getGameBySlug(slug)?.name ?? slug;
}

export function getGameShortName(slug: GameSlug): string {
  return getGameBySlug(slug)?.shortName ?? slug.toUpperCase();
}
