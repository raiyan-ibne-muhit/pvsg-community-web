import type { FeedPost } from "@/types/community";

export const communityFeeds: FeedPost[] = [
  {
    id: "feed-01",
    title: "Winter Bedwars 4v4 Bracket Check-In Is Open",
    publishedAtIso: "2026-12-24T19:00:00+06:00",
    author: "Raiyan",
    role: "Community Lead",
    category: "Tournament",
    summary:
      "Reserve your slot on the Events page before Friday evening so captains can draft balanced 4-player squads.",
    body: [
      "The Winter Bedwars 4v4 Bracket kicks off Friday, December 25 at 8:00 PM BST. RSVPs are already past two-thirds capacity, and late check-ins will rotate through the Discord waitlist.",
      "Please join voice lobby #1 fifteen minutes prior to start time with your exact in-game name listed in your Discord nickname.",
    ],
    relatedGame: "minecraft",
  },
  {
    id: "feed-02",
    title: "Tier Board Scoring Adjustment for Roblox Speedruns",
    publishedAtIso: "2026-12-21T16:30:00+06:00",
    author: "NadiaH",
    role: "Events Moderator",
    category: "Update",
    summary:
      "Heat consistency points now count alongside finals placements so clean runs across all three stages are rewarded fairly.",
    body: [
      "Starting with Skyline Obby Time Trials, each completed checkpoint stage awards base consistency points before the top-8 final bonus is applied.",
      "Previous qualifying points from December Party Mix remain unchanged on the Tier Board.",
    ],
    relatedGame: "roblox",
  },
  {
    id: "feed-03",
    title: "Recap: Skeld Zero-Vision Scrims & Voice Etiquette",
    publishedAtIso: "2026-12-20T23:15:00+06:00",
    author: "TarekFX",
    role: "Lobby Host",
    category: "Community",
    summary:
      "Crewmates edged out impostors 3–2 in our tightest Sunday deduction block yet. Thank you for crisp mute discipline.",
    body: [
      "Sunday's zero-vision lobby filled all 15 seats right on schedule. Emergency meetings stayed focused and zero players broke task-phase mute rules.",
      "Next week's Airship Deduction Night opens with confirm-ejects disabled, followed by Hide & Seek the weekend after.",
    ],
    relatedGame: "among-us",
  },
  {
    id: "feed-04",
    title: "Season 2 SMP Nether Hub Is Now Safe for Travel",
    publishedAtIso: "2026-12-19T14:00:00+06:00",
    author: "Raiyan",
    role: "Community Lead",
    category: "Update",
    summary:
      "Three cobblestone-protected highways now connect the central portal ring to active community bases and fortress farms.",
    body: [
      "A big thanks to everyone who joined the opening expedition. Leave signs along branch tunnels so newer builders know which routes are claimed.",
    ],
    relatedGame: "minecraft",
  },
  {
    id: "feed-05",
    title: "Holiday Weekend Schedule & Start Time Reminder",
    publishedAtIso: "2026-12-15T18:00:00+06:00",
    author: "Samiul",
    role: "Schedule Moderator",
    category: "Schedule",
    summary:
      "Match nights continue on the regular Friday–Sunday cadence through early January with BST timestamps pinned in Discord.",
    body: [
      "All event times listed on this site display in BST (UTC+6). If a holiday update shifts a lobby start time, hosts will post at least 24 hours ahead in Feeds and Discord announcements.",
    ],
  },
  {
    id: "feed-06",
    title: "Welcome to the Refreshed PvsG Community Hub",
    publishedAtIso: "2026-12-10T12:00:00+06:00",
    author: "Raiyan",
    role: "Community Lead",
    category: "Community",
    summary:
      "One focused place to check upcoming match nights, RSVP fast, inspect game hubs, track standings, and read moderator updates.",
    body: [
      "We stripped out clutter so first-time visitors can see what we play and jump into Discord within seconds. More moderator tooling is planned for Phase 3.",
    ],
  },
];
