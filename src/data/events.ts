import type { CommunityEvent, GameSlug } from "@/types/community";

/**
 * Seeded schedule data (placeholder schedule tracked in AGENTS.md).
 * Phase 3 replaces this module with live backend records managed from /mod.
 */
export const events: CommunityEvent[] = [
  {
    id: "ev-val-20",
    title: "Friday Scrims #20",
    gameSlug: "valorant",
    startTimeIso: "2026-12-25T14:00:00Z",
    durationMinutes: 150,
    format: "5v5 Custom · Bo3",
    host: "Nadia K.",
    status: "upcoming",
    capacity: 12,
    description:
      "Captain-drafted balanced five-stacks using the current competitive map pool. Two maps guaranteed with a decider if tied 1–1.",
    lobbyNote: "Check in on #valorant-match-night 15 minutes before start.",
    rsvps: ["kestrel", "farhan_k", "rhea_s", "zayan", "mahi", "shuvo", "tara", "nyx", "rafin"],
  },
  {
    id: "ev-cs2-15",
    title: "Saturday 10-Mans #15",
    gameSlug: "counter-strike-2",
    startTimeIso: "2026-12-26T15:00:00Z",
    durationMinutes: 165,
    format: "5v5 Pick-Up · MR12",
    host: "Tariq H.",
    status: "upcoming",
    capacity: 12,
    description:
      "Structured Saturday 10-mans across Active Duty maps with alternating captain bans and MR3 overtime if tied at 12–12.",
    lobbyNote: "Server password posts in Discord voice channel at 20:50 BST.",
    rsvps: ["nadir", "tanim", "orion_bd", "dev_r", "alvi", "irfan", "anika"],
  },
  {
    id: "ev-rl-13",
    title: "Midweek Swiss Night #13",
    gameSlug: "rocket-league",
    startTimeIso: "2026-12-30T14:00:00Z",
    durationMinutes: 120,
    format: "3v3 Swiss · 4 Rounds",
    host: "Samira R.",
    status: "upcoming",
    capacity: 18,
    description:
      "Four-round seeded Swiss night counting double points toward Winter Split placement seeding.",
    lobbyNote: "Solo sign-ups are paired into balanced trios at check-in.",
    rsvps: ["safa", "linus_m", "kestrel", "mahi", "dev_r", "tara", "rafin", "zayan", "alvi", "shuvo"],
  },
  {
    id: "ev-val-21",
    title: "New Year Customs",
    gameSlug: "valorant",
    startTimeIso: "2027-01-01T14:00:00Z",
    durationMinutes: 180,
    format: "5v5 Bracket · Bo1 / Bo3 Final",
    host: "Nadia K.",
    status: "upcoming",
    capacity: 20,
    description:
      "Extended Friday night four-team mini-bracket opening the January stretch of Winter Split 2026.",
    lobbyNote: "Captain nominations open 24 hours before lobby launch.",
    rsvps: ["kestrel", "rhea_s", "farhan_k", "nyx", "tara", "shuvo"],
  },
  {
    id: "ev-cs2-16",
    title: "Winter Cup Qualifier",
    gameSlug: "counter-strike-2",
    startTimeIso: "2027-01-02T15:00:00Z",
    durationMinutes: 180,
    format: "5v5 Single Elim · Bo3 Final",
    host: "Tariq H.",
    status: "upcoming",
    capacity: 20,
    description:
      "Seeding qualifier locking the top two rosters into the January Winter Cup bracket.",
    lobbyNote: "Map veto uses standard 7-map Active Duty pool.",
    rsvps: ["nadir", "tanim", "irfan", "orion_bd", "anika", "alvi", "dev_r", "linus_m"],
  },
  {
    id: "ev-rl-14",
    title: "Winter Finals Seeded Bracket",
    gameSlug: "rocket-league",
    startTimeIso: "2027-01-06T14:00:00Z",
    durationMinutes: 150,
    format: "3v3 Double Elim · Bo5",
    host: "Samira R.",
    status: "upcoming",
    capacity: 18,
    description:
      "Double-elimination bracket deciding the top four trios heading into the closing split finale.",
    lobbyNote: "Seeded from Winter Split points through December 30.",
    rsvps: ["safa", "linus_m", "zayan", "mahi", "shuvo"],
  },
  {
    id: "ev-cs2-14",
    title: "Saturday 10-Mans #14",
    gameSlug: "counter-strike-2",
    startTimeIso: "2026-12-19T15:00:00Z",
    durationMinutes: 140,
    format: "5v5 Pick-Up · MR12",
    host: "Tariq H.",
    status: "past",
    capacity: 10,
    description: "Two tight series across Ancient and Mirage with overtime in the second map.",
    rsvps: ["nadir", "tanim", "orion_bd", "dev_r", "alvi", "irfan", "anika", "kestrel", "rafin", "linus_m"],
    result: {
      winner: "Team Nadir",
      score: "13–9, 16–14",
      summary: "Closed out Mirage in first overtime after an 8–4 attacking half.",
    },
  },
  {
    id: "ev-val-19",
    title: "Friday Scrims #19",
    gameSlug: "valorant",
    startTimeIso: "2026-12-18T14:00:00Z",
    durationMinutes: 155,
    format: "5v5 Custom · Bo3",
    host: "Nadia K.",
    status: "past",
    capacity: 10,
    description: "Full three-map series across Ascent, Haven, and Sunset.",
    rsvps: ["kestrel", "farhan_k", "rhea_s", "zayan", "mahi", "shuvo", "tara", "nyx", "rafin", "anika"],
    result: {
      winner: "Team Kestrel",
      score: "2–1",
      summary: "Reversed a map-one loss with disciplined mid-round holds on Sunset (13–8).",
    },
  },
  {
    id: "ev-rl-12",
    title: "Midweek Swiss Night #12",
    gameSlug: "rocket-league",
    startTimeIso: "2026-12-16T14:00:00Z",
    durationMinutes: 120,
    format: "3v3 Swiss · 4 Rounds",
    host: "Samira R.",
    status: "past",
    capacity: 18,
    description: "Six trios completed four Swiss rounds with one undefeated finish.",
    rsvps: ["safa", "linus_m", "kestrel", "mahi", "dev_r", "tara", "rafin", "zayan", "alvi", "shuvo", "orion_bd", "nadir"],
    result: {
      winner: "Safa / Linus / Zayan",
      score: "4–0 series",
      summary: "Swept round four 3–1 to take the sole top seed entering Week 13.",
    },
  },
  {
    id: "ev-val-18",
    title: "Mid-Split Mini-Bracket",
    gameSlug: "valorant",
    startTimeIso: "2026-12-11T14:00:00Z",
    durationMinutes: 180,
    format: "5v5 Bracket · Bo1 / Bo3 Final",
    host: "Nadia K.",
    status: "past",
    capacity: 20,
    description: "Four-team mid-split event awarding bonus standings points for top two finishes.",
    rsvps: ["kestrel", "farhan_k", "rhea_s", "zayan", "mahi", "shuvo", "tara", "nyx", "rafin", "anika", "tanim", "dev_r", "alvi", "irfan", "safa", "linus_m", "nadir", "orion_bd"],
    result: {
      winner: "Team Rhea",
      score: "2–0 final",
      summary: "Won both opening duels and post-plants across Bind (13–10) and Ascent (13–7).",
    },
  },
];

export function getUpcomingEvents(gameSlug?: GameSlug): CommunityEvent[] {
  return events
    .filter((event) => event.status === "upcoming" && (!gameSlug || event.gameSlug === gameSlug))
    .sort((a, b) => Date.parse(a.startTimeIso) - Date.parse(b.startTimeIso));
}

export function getPastEvents(gameSlug?: GameSlug): CommunityEvent[] {
  return events
    .filter((event) => event.status === "past" && (!gameSlug || event.gameSlug === gameSlug))
    .sort((a, b) => Date.parse(b.startTimeIso) - Date.parse(a.startTimeIso));
}

export function getNextEvent(): CommunityEvent | undefined {
  return getUpcomingEvents()[0];
}
