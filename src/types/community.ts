export type GameSlug = "minecraft" | "roblox" | "among-us";

export type EventStatus = "upcoming" | "past";

export interface NavItem {
  label: string;
  href: string;
}

export interface PlatformLink {
  id: "youtube" | "facebook" | "x" | "instagram" | "reddit" | "twitch";
  label: string;
  href: string;
  handle: string;
  isPlaceholder: boolean;
}

export interface SupportContact {
  id: "gmail" | "phone";
  label: string;
  display: string;
  href: string;
  isPlaceholder: boolean;
}

export interface GameMeta {
  slug: GameSlug;
  name: string;
  tagline: string;
  description: string;
  modes: string[];
  matchDay: string;
  sessionFormat: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CommunityRule {
  title: string;
  description: string;
}

export interface MatchNightStep {
  title: string;
  detail: string;
}

export interface CommunityConfig {
  name: string;
  shortName: string;
  tagline: string;
  overview: string;
  discordInviteUrl: string;
  scheduleSummary: string;
  timezoneLabel: string;
  timezoneIana: string;
  primaryNav: NavItem[];
  footer: {
    goTo: NavItem[];
    platforms: PlatformLink[];
    support: SupportContact[];
  };
  games: GameMeta[];
  matchNightSteps: MatchNightStep[];
  rules: CommunityRule[];
}

export interface CommunityEvent {
  id: string;
  title: string;
  game: GameSlug;
  status: EventStatus;
  startsAtIso: string;
  format: string;
  serverOrLobby: string;
  summary: string;
  host: string;
  capacity: number;
  baseRsvpCount: number;
  resultSummary?: string;
}

export interface StandingEntry {
  id: string;
  player: string;
  game: GameSlug;
  division: string;
  points: number;
  wins: number;
  matches: number;
}

export interface FeedPost {
  id: string;
  title: string;
  publishedAtIso: string;
  author: string;
  role: string;
  category: "Schedule" | "Tournament" | "Update" | "Community";
  summary: string;
  body: string[];
  relatedGame?: GameSlug;
}
