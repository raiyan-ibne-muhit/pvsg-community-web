export type GameSlug = "valorant" | "rocket-league" | "counter-strike-2";

export interface GameConfig {
  slug: GameSlug;
  name: string;
  shortName: string;
  genre: string;
  teamSize: string;
  matchNight: string;
  format: string;
  serverRegion: string;
  summary: string;
  hubRules: string[];
  coverImage: string;
  coverAlt: string;
}

export interface CommunityRule {
  number: string;
  title: string;
  detail: string;
}

export interface MatchNightStep {
  step: string;
  title: string;
  detail: string;
}

export interface CommunityConfig {
  name: string;
  shortMark: string;
  tagline: string;
  description: string;
  seasonLabel: string;
  discordInviteUrl: string;
  defaultTimezone: string;
  timezoneLabel: string;
  timezoneShort: string;
  scheduleSummary: string;
  games: GameConfig[];
  matchNightSteps: MatchNightStep[];
  rules: CommunityRule[];
}

export type EventStatus = "upcoming" | "past";

export interface CommunityEvent {
  id: string;
  title: string;
  gameSlug: GameSlug;
  startTimeIso: string;
  durationMinutes: number;
  format: string;
  host: string;
  status: EventStatus;
  capacity: number;
  description: string;
  rsvps: string[];
  lobbyNote?: string;
  result?: {
    winner: string;
    score: string;
    summary: string;
  };
}

export interface NewsPost {
  id: string;
  title: string;
  category: "Schedule" | "Standings" | "Rules" | "Event Recap";
  publishedAtIso: string;
  author: string;
  role: string;
  excerpt: string;
  body: string[];
}

export interface StandingRow {
  id: string;
  player: string;
  gameSlug: GameSlug;
  division: string;
  points: number;
  wins: number;
  matches: number;
  streak: string;
}

export interface RsvpOverride {
  handle: string;
  attending: boolean;
}
