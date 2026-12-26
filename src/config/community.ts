import type { CommunityConfig } from "@/types/community";

export const communityConfig: CommunityConfig = {
  name: "PvsG Community",
  shortName: "PvsG",
  tagline: "Organized weekend match nights, live events, and community standings.",
  overview:
    "PvsG Community brings players together for reliable, moderated weekend sessions without the clutter. Check the schedule, RSVP your seat, track standings on the Tier Board, and jump straight into Discord voice channels when a round starts.",
  discordInviteUrl: "https://discord.gg/8XyuRaN2Hq",
  // Placeholder schedule until finalized by moderators (tracked in AGENTS.md)
  scheduleSummary: "Friday–Sunday evenings, 8:00 PM BST",
  timezoneLabel: "BST (UTC+6)",
  timezoneIana: "Asia/Dhaka",
  primaryNav: [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "Tier Board", href: "/tierboard" },
    { label: "Feeds", href: "/feeds" },
    { label: "About", href: "/about" },
  ],
  footer: {
    goTo: [
      { label: "Home", href: "/" },
      { label: "Events", href: "/events" },
      { label: "Tier Board", href: "/tierboard" },
      { label: "Feeds", href: "/feeds" },
      { label: "About", href: "/about" },
    ],
    platforms: [
      {
        id: "youtube",
        label: "YouTube",
        href: "https://youtube.com/@playervsgamer1",
        handle: "@playervsgamer1",
        isPlaceholder: false,
      },
      {
        id: "facebook",
        label: "Facebook",
        href: "https://facebook.com/pvsgcommunity",
        handle: "/pvsgcommunity",
        isPlaceholder: true,
      },
      {
        id: "x",
        label: "X",
        href: "https://x.com/pvsgcommunity",
        handle: "@pvsgcommunity",
        isPlaceholder: true,
      },
      {
        id: "instagram",
        label: "Instagram",
        href: "https://instagram.com/pvsgcommunity",
        handle: "@pvsgcommunity",
        isPlaceholder: true,
      },
      {
        id: "reddit",
        label: "Reddit",
        href: "https://reddit.com/r/pvsgcommunity",
        handle: "r/pvsgcommunity",
        isPlaceholder: true,
      },
      {
        id: "twitch",
        label: "Twitch",
        href: "https://twitch.tv/pvsgcommunity",
        handle: "twitch.tv/pvsgcommunity",
        isPlaceholder: true,
      },
    ],
    support: [
      {
        id: "gmail",
        label: "Gmail",
        display: "contact.pvsgcommunity@gmail.com",
        href: "mailto:contact.pvsgcommunity@gmail.com",
        isPlaceholder: true,
      },
      {
        id: "phone",
        label: "Phone",
        display: "+8801402517833",
        href: "tel:+8801402517833",
        isPlaceholder: false,
      },
    ],
  },
  matchNightSteps: [
    {
      title: "Pick an event and RSVP",
      detail:
        "Open the Events page, browse upcoming weekend sessions, and claim your slot so hosts know the expected headcount.",
    },
    {
      title: "Check in on Discord 15 minutes early",
      detail:
        "Join the PvsG Discord server before start time to pick up the session role, confirm your display name, and receive invite details.",
    },
    {
      title: "Play balanced, moderated rounds",
      detail:
        "A designated host calls out rules, room codes, and round rotations. Voice channels follow clear turn and mute discipline.",
    },
    {
      title: "Scores land on the Tier Board",
      detail:
        "After each session wraps, moderators post the recap in Feeds and update division points and win records on the Tier Board.",
    },
  ],
  rules: [
    {
      title: "Respect every member in chat and voice",
      description:
        "Keep banter lighthearted. Harassment, slurs, personal attacks, and targeted toxicity result in immediate removal from the session.",
    },
    {
      title: "Play clean — zero cheats or exploits",
      description:
        "Unauthorized tools, macros, stream-sniping, rule evasion, and intentional bug abuse forfeit match points.",
    },
    {
      title: "Honor RSVP spots and check-in times",
      description:
        "If you cannot make a session you reserved, cancel your RSVP ahead of time so waitlisted players can rotate in smoothly.",
    },
    {
      title: "Follow host mute and room instructions",
      description:
        "Stay muted when rounds require quiet, keep mics clear during breaks, and avoid spamming chat or soundboards.",
    },
    {
      title: "Keep usernames and shared media community-friendly",
      description:
        "Display names, avatars, and shared screenshots must stay appropriate for a broad community audience.",
    },
    {
      title: "Handle disputes calmly through moderators",
      description:
        "If a scoring call or incident feels wrong, message a moderator on Discord with round details instead of arguing mid-session.",
    },
  ],
};
