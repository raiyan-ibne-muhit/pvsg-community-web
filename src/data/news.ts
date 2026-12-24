import type { NewsPost } from "@/types/community";

/**
 * Seeded moderator announcements (placeholder posts tracked in AGENTS.md).
 * Phase 3 replaces this module with live posts managed from /mod.
 */
export const newsPosts: NewsPost[] = [
  {
    id: "news-winter-cup-qual",
    title: "Winter Cup Qualifier dates and RSVP caps locked",
    category: "Schedule",
    publishedAtIso: "2026-12-22T12:00:00Z",
    author: "Nadia K.",
    role: "League Lead",
    excerpt:
      "Registration is open for the January 1 Valorant customs bracket and January 2 Counter-Strike 2 qualifier. Both lobbies cap at 20 confirmed players.",
    body: [
      "The closing stretch of Winter Split 2026 is now locked on the schedule page. Valorant opens January with an extended four-team bracket on Friday, January 1 at 20:00 BST, followed by the Counter-Strike 2 Winter Cup Qualifier on Saturday, January 2 at 21:00 BST.",
      "To keep queues predictable, both events cap at 20 RSVP slots. Standby spots remain open inside the Discord match thread for players willing to fill last-minute drops during check-in.",
      "If your plans change, cancel your RSVP at least two hours before lobby launch so reserves have enough time to confirm.",
    ],
  },
  {
    id: "news-rl-swiss-double",
    title: "Double points applied to Rocket League Swiss Night #13",
    category: "Standings",
    publishedAtIso: "2026-12-17T16:30:00Z",
    author: "Samira R.",
    role: "Event Host",
    excerpt:
      "Round four results from Week 12 are live on the leaderboard. Midweek Swiss Night #13 on December 30 carries double seeding weight for the January bracket.",
    body: [
      "Week 12 standings have been verified and posted to the leaderboard. Congratulations to Safa, Linus, and Zayan on an undefeated 4–0 run through the Swiss rounds.",
      "Because the holiday week shortened our regular midweek rotation, Swiss Night #13 on December 30 will award double split points toward seeding for the January 6 double-elimination bracket.",
    ],
  },
  {
    id: "news-cs2-mr12-timeout",
    title: "Updated pause and timeout rules for Saturday CS2 10-mans",
    category: "Rules",
    publishedAtIso: "2026-12-12T10:15:00Z",
    author: "Tariq H.",
    role: "Head Moderator",
    excerpt:
      "Each side now gets one 60-second tactical timeout per map in MR12 regulation. Technical pauses require host confirmation in voice.",
    body: [
      "After reviewing feedback from the last three Saturday sessions, we are streamlining tactical timeouts inside CS2 10-mans. Captains now hold one 60-second tactical timeout per side, triggered in chat at the end of a live round.",
      "Technical pauses for crashes or routing spikes remain available whenever needed, provided the team alerts the lobby host in voice before the next freeze time expires.",
    ],
  },
  {
    id: "news-mid-split-recap",
    title: "Mid-Split Valorant Mini-Bracket recap",
    category: "Event Recap",
    publishedAtIso: "2026-12-11T19:40:00Z",
    author: "Nadia K.",
    role: "League Lead",
    excerpt:
      "Four balanced rosters battled through three hours of Bo1 semis and a Bo3 final. Team Rhea closed out the trophy 2–0 on Bind and Ascent.",
    body: [
      "Thank you to all 18 players who checked in on time for our mid-split mini-bracket. Draft parity held up well across the night, with both semifinals finishing within three rounds.",
      "In the grand final, Team Rhea locked down post-plant positioning on Bind (13–10) before taking early defensive momentum on Ascent (13–7) to finish undefeated.",
    ],
  },
  {
    id: "news-handle-accuracy",
    title: "Reminder: keep your main in-game handle consistent",
    category: "Rules",
    publishedAtIso: "2026-12-04T09:00:00Z",
    author: "Tariq H.",
    role: "Head Moderator",
    excerpt:
      "Matching your RSVP tag to your primary Discord and in-game handle speeds up captain drafts and avoids missed split points.",
    body: [
      "When signing up for an event, use the same handle listed in our standings table. Mismatched nicknames slow down scoreboard entry and occasionally cause split points to wait for manual review.",
      "If you rename your account mid-split, message an on-duty moderator in Discord once so we can carry your history forward cleanly.",
    ],
  },
];

export function getSortedNews(): NewsPost[] {
  return [...newsPosts].sort(
    (a, b) => Date.parse(b.publishedAtIso) - Date.parse(a.publishedAtIso),
  );
}
