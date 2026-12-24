# AGENTS.md — Harborline Gaming Community Web Application

This file records the locked architectural contract, Phase 0 plan, and active placeholders for the `pvsg-community-web` repository.

## 1. Strict Specification Contract

- **Visual lock (exact CSS custom properties):**
  ```css
  :root {
    --bg:      #1e152a; /* Page background */
    --surface: #2a1f3a; /* Panels, containers, and table rows */
    --slate:   #4e6766; /* Section blocks and secondary buttons */
    --teal:    #5ab1bb; /* Primary buttons, links, active & live states */
    --text:    #f1eef6; /* Primary text */
    --muted:   #b8b0c6; /* Secondary/metadata text */
  }
  ```
  All derived border/tint/hover shades must use `color-mix()` from these six tokens only. No off-palette hex colors, no gradient headline text, no glowing borders, no background grids, no biscuit pills.
- **Strict page scope:**
  1. `/` — Home (Next Event focal panel with hydration-safe countdown & direct RSVP, Upcoming Events, Latest News, Join the Discord CTA)
  2. `/events` — Events (Upcoming/Past toggle, game filter, interactive RSVP)
  3. `/games` & `/games/[slug]` — Games directory and per-game hubs (strictly scoped to that game's events and standings)
  4. `/leaderboard` — Accessible sortable data table (`aria-sort`, `tabular-nums`, optional game filter)
  5. `/news` — Chronological moderator announcements with date, author, and role
  6. `/about` — Community overview, match night flow, and numbered rules
  7. `/mod` — **Phase 3 Only.** Do NOT add a fake or client-only authenticated `/mod` route before real authentication and database persistence are configured.
- **Zero unrequested additions:** No user profile pages, chat rooms, forums, clip galleries, store pages, newsletter widgets, or extra marketing sections.
- **Single source of truth:** All community metadata and placeholder values live in `src/config/community.ts`.

## 2. Phase 0 Plan & Architecture

| Phase | Scope | Persistence & Auth | Status |
| --- | --- | --- | --- |
| Phase 0 | Architecture plan, `AGENTS.md`, Active Placeholders table, Next.js App Router scaffold | None | Completed |
| Phase 1 | Locked design system tokens, shared layout shell, all 6 public routes with static seed data & cohesive generated imagery | Seeded typed data (`src/data/`) | In progress |
| Phase 2 | Interactive hydration-safe countdown, game/status filtering, accessible `aria-sort` leaderboard sorting, interactive RSVP flow with local persistence seam | `localStorage` via `src/lib/rsvp-store.ts` (swappable for backend) | In progress |
| Phase 3 | `/mod` authenticated role-restricted CRUD (Events, News, Scores/Standings) + shared backend RSVP sync | Requires user-selected backend & auth (e.g., Firebase Auth + Firestore) | Pending Phase 3 kickoff |

### Planned Module Structure

- `src/config/community.ts` — Typed centralized config for name, tagline, timezone, Discord invite URL, match nights, games metadata, and community rules.
- `src/types/community.ts` — Domain types (`Game`, `GameSlug`, `CommunityEvent`, `NewsPost`, `StandingRow`, `RsvpRecord`).
- `src/data/events.ts`, `src/data/news.ts`, `src/data/standings.ts` — Realistic grounded seed data referencing `community.ts`.
- `src/lib/date.ts` — Timezone-safe date/time formatters (`Intl.DateTimeFormat`) and countdown math helpers.
- `src/lib/rsvp-store.ts` — Typed client-side RSVP persistence adapter (`localStorage` + custom event sync across components) designed for clean Phase 3 backend replacement.
- `src/components/` — Focused, reusable components:
  - `SiteHeader.tsx`, `SiteFooter.tsx`
  - `NextEventPanel.tsx` (primary focal panel on `/`, live hydration-safe countdown + RSVP)
  - `CountdownTimer.tsx` (hydration-safe ticking countdown with `tabular-nums`)
  - `RsvpControl.tsx` (inline handle capture + one-click RSVP / Cancel toggle)
  - `EventsBrowser.tsx` (Upcoming/Past toggle, game filter, event rows/cards)
  - `GameEventsSection.tsx` (scoped Upcoming/Past events with RSVP for `/games/[slug]`)
  - `LeaderboardTable.tsx` (accessible `aria-sort` sortable table with `tabular-nums` + optional game filter)
  - `BrandMark.tsx` (minimal geometric SVG monogram using locked palette tokens)
- `public/images/` — Palette-matched architectural cover imagery (`game-valorant.jpg`, `game-rocket-league.jpg`, `game-cs2.jpg`).

## 3. Active Placeholders

Replace every entry below in `src/config/community.ts` and `src/data/*` once final community details are provided.

| Field | Current Placeholder Value | Source File | Replace With |
| --- | --- | --- | --- |
| Community Name | `Harborline Gaming` (short mark `HLG`) | `src/config/community.ts` | Official community name (repo is `pvsg-community-web`) |
| Main Game 1 | `Valorant` (`valorant`, Fridays 20:00) | `src/config/community.ts` | Confirmed title, slug, format, and match night |
| Main Game 2 | `Rocket League` (`rocket-league`, Wednesdays 20:00) | `src/config/community.ts` | Confirmed title, slug, format, and match night |
| Main Game 3 | `Counter-Strike 2` (`counter-strike-2`, Saturdays 21:00) | `src/config/community.ts` | Confirmed title, slug, format, and match night |
| Discord Invite URL | `https://discord.gg/harborline-example` | `src/config/community.ts` | Real permanent Discord invite link |
| Default Timezone | `Asia/Dhaka` (`BST, UTC+6`) | `src/config/community.ts` | Confirmed community timezone (e.g., `UTC` or local IANA zone) |
| Seeded Events & Results | 9 events across upcoming/past (relative to Dec 2026) | `src/data/events.ts` | Real match schedule & historical scores (or Phase 3 DB) |
| Seeded Player Roster & Standings | 18 fictional player handles & scores | `src/data/standings.ts` | Real member handles & standings (or Phase 3 DB) |
| Seeded News & Moderator Names | 5 announcements by fictional moderators (`Nadia K.`, `Tariq H.`, `Samira R.`) | `src/data/news.ts` | Real moderator posts & author credits (or Phase 3 DB) |
