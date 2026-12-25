import type { CommunityConfig, GameMeta, GameSlug } from "@/types/community";

export const communityConfig: CommunityConfig = {
  name: "PvsG Community",
  shortName: "PvsG",
  tagline: "Organized weekend match nights for Minecraft, Roblox, and Among Us.",
  overview:
    "PvsG Community brings players together for reliable, moderated match nights without the clutter. Pick your game, check the schedule, RSVP your seat, and jump straight into Discord voice lobbies when the round starts.",
  discordInviteUrl: "https://discord.gg/8XyuRaN2Hq",
  // Placeholder schedule until finalized by moderators (tracked in AGENTS.md)
  scheduleSummary: "Friday–Sunday evenings, 8:00 PM BST",
  timezoneLabel: "BST (UTC+6)",
  timezoneIana: "Asia/Dhaka",
  primaryNav: [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "Games", href: "/games" },
    { label: "Tier Board", href: "/tierboard" },
    { label: "Feeds", href: "/feeds" },
    { label: "About", href: "/about" },
  ],
  footer: {
    goTo: [
      { label: "Home", href: "/" },
      { label: "Events", href: "/events" },
      { label: "Games", href: "/games" },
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
        display: "+880 1700-000000",
        href: "tel:+8801700000000",
        isPlaceholder: true,
      },
    ],
  },
  games: [
    {
      slug: "minecraft",
      name: "Minecraft",
      tagline: "Survival builds, team Bedwars brackets, and weekend SMP raids.",
      description:
        "Our Minecraft hub coordinates Java & Bedrock-friendly community sessions featuring timed build challenges, balanced PvP brackets, and long-running seasonal SMP goals.",
      modes: ["Bedwars 4v4", "Build Battle", "Seasonal SMP"],
      matchDay: "Fridays · 8:00 PM BST",
      sessionFormat: "Best-of-3 rounds, moderated lobby queue",
      imageSrc: "/images/game-minecraft.jpg",
      imageAlt: "Twilight floating voxel islands connected by stone bridges and teal lanterns",
    },
    {
      slug: "roblox",
      name: "Roblox",
      tagline: "Custom obby speedruns, team arena clashes, and rotating party nights.",
      description:
        "Fast-paced private server nights across curated Roblox experiences. Rounds stay short, brackets rotate fairly, and standings reward both speedrun consistency and arena wins.",
      modes: ["Obby Time Trials", "Arena Clash", "Party Rotation"],
      matchDay: "Saturdays · 8:00 PM BST",
      sessionFormat: "Private server heats + top-8 final",
      imageSrc: "/images/game-roblox.jpg",
      imageAlt: "Sleek translucent obstacle course platforms glowing with teal checkpoints above clouds at dusk",
    },
    {
      slug: "among-us",
      name: "Among Us",
      tagline: "Voice-checked deduction lobbies and high-tempo Hide-and-Seek specials.",
      description:
        "Structured 10–15 player deduction sessions with strict mute discipline during task phases and balanced lobby rules. Newcomers and sharp detectives share the same rotation.",
      modes: ["Classic Deduction", "Hide & Seek", "Custom Settings"],
      matchDay: "Sundays · 8:30 PM BST",
      sessionFormat: "4-game rotating lobby block with voice check",
      imageSrc: "/images/game-among-us.jpg",
      imageAlt: "Orbital space station corridor with frosted glass panels and glowing teal diagnostic consoles",
    },
  ],
  matchNightSteps: [
    {
      title: "Pick a match and RSVP",
      detail:
        "Open the Events page, filter by Minecraft, Roblox, or Among Us, and claim your slot so hosts know the expected lobby headcount.",
    },
    {
      title: "Check in on Discord 15 minutes early",
      detail:
        "Join the PvsG Discord server before start time to pick up the session role, confirm your in-game name, and receive private server details.",
    },
    {
      title: "Play balanced, moderated rounds",
      detail:
        "A designated host calls out rules, lobby codes, and map rotations. Voice channels follow mute discipline when rounds require it.",
    },
    {
      title: "Scores land on the Tier Board",
      detail:
        "After each session wraps, moderators post the recap in Feeds and update division points and win records on the Tier Board.",
    },
  ],
  rules: [
    {
      title: "Respect every player in chat and voice",
      description:
        "Keep banter lighthearted. Harassment, slurs, personal attacks, and targeted toxicity result in immediate removal from the lobby.",
    },
    {
      title: "Play clean — zero cheats or exploits",
      description:
        "Hacked clients, macros, stream-sniping, ghosting during Among Us rounds, and intentional bug abuse forfeit match points.",
    },
    {
      title: "Honor RSVP spots and check-in times",
      description:
        "If you cannot make a session you reserved, cancel your RSVP ahead of time so waitlisted players can rotate in smoothly.",
    },
    {
      title: "Follow host mute and lobby instructions",
      description:
        "Stay muted during active deduction phases, keep mics clear during meetings, and avoid spamming server chat or soundboards.",
    },
    {
      title: "Keep usernames and builds community-friendly",
      description:
        "Display names, Minecraft builds, Roblox avatars, and shared screenshots must stay appropriate for a broad gaming community.",
    },
    {
      title: "Handle disputes calmly through moderators",
      description:
        "If a scoring call or lobby incident feels wrong, message a moderator on Discord with round details instead of arguing mid-match.",
    },
  ],
};

export function getGameBySlug(slug: string): GameMeta | undefined {
  return communityConfig.games.find((game) => game.slug === slug);
}

export function getGameName(slug: GameSlug): string {
  return getGameBySlug(slug)?.name ?? slug;
}
