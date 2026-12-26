import type { FeedPost } from "@/types/community";

export const communityFeeds: FeedPost[] = [
  {
    id: "feed-01",
    title: "Winter 4v4 Knockout Bracket Check-In Is Open",
    publishedAtIso: "2026-12-24T19:00:00+06:00",
    author: "Raiyan",
    role: "Community Lead",
    category: "Tournament",
    summary:
      "Reserve your slot on the Events page before Friday evening so captains can draft balanced 4-player squads.",
    body: [
      "The Winter 4v4 Knockout Bracket kicks off Friday, December 25 at 8:00 PM BST. RSVPs are already past two-thirds capacity, and late check-ins will rotate through the Discord waitlist.",
      "Please join voice channel #1 fifteen minutes prior to start time with your display name matching your Discord nickname.",
    ],
  },
  {
    id: "feed-02",
    title: "Tier Board Scoring Adjustment for Timed Heats",
    publishedAtIso: "2026-12-21T16:30:00+06:00",
    author: "NadiaH",
    role: "Events Moderator",
    category: "Update",
    summary:
      "Heat consistency points now count alongside finals placements so clean runs across all three stages are rewarded fairly.",
    body: [
      "Starting with Weekend Speedrun Time Trials, each completed stage awards base consistency points before the final bonus is applied.",
      "Previous qualifying points from the December Community Qualifier remain unchanged on the Tier Board.",
    ],
  },
  {
    id: "feed-03",
    title: "Recap: Weekend Scrims & Voice Etiquette",
    publishedAtIso: "2026-12-20T23:15:00+06:00",
    author: "TarekFX",
    role: "Session Host",
    category: "Community",
    summary:
      "Sunday's match block finished 3–2 in our tightest session yet. Thank you for keeping voice channels crisp and respectful.",
    body: [
      "All 15 seats filled right on schedule, callouts stayed focused, and zero rounds ran over time.",
      "Next weekend's Sunday Strategy & Team Night opens with rotating hosts and a rapid five-round special the week after.",
    ],
  },
  {
    id: "feed-04",
    title: "Season 2 Community Opening Night Recap",
    publishedAtIso: "2026-12-19T14:00:00+06:00",
    author: "Raiyan",
    role: "Community Lead",
    category: "Update",
    summary:
      "All Season 2 opening milestones were completed with 27 members joining the Friday kickoff session.",
    body: [
      "Thank you to everyone who checked in early and helped newer members settle into voice rooms before rounds began.",
    ],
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
      "All event times listed on this site display in BST (UTC+6). If a holiday update shifts a start time, hosts will post at least 24 hours ahead in Feeds and Discord announcements.",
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
      "One focused place to check upcoming match nights, RSVP fast, track standings, and read moderator updates.",
    body: [
      "We stripped out clutter so first-time visitors can see our schedule, RSVP for events, and jump into Discord within seconds. More moderator tooling is planned for Phase 3.",
    ],
  },
];
