# pvsg-community-web

Production-grade gaming community website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** under the strict specification contract recorded in `AGENTS.md`.

## Routes (Phases 1 & 2)

| Route | Purpose |
| --- | --- |
| `/` | Home: 5-second overview, Discord CTA, hydration-safe Next Event panel & RSVP, upcoming events, latest news |
| `/events` | Upcoming / Past tabs, game filters, expandable RSVP sign-up rosters, and interactive RSVP |
| `/games` | Directory linking to each main game hub |
| `/games/[slug]` | Dedicated game hub displaying only that game's events, rules, and standings |
| `/leaderboard` | Accessible sortable standings table (`aria-sort`, `tabular-nums`, game filter) |
| `/news` | Chronological moderator announcements with date, author, and role |
| `/about` | Community overview, match night flow, and numbered rules |

> **Phase 3 (`/mod`):** Intentionally deferred until real authentication and persistent database storage are configured (no client-side mock auth).

## Configuration & Placeholders

All community metadata (name, timezone, Discord invite URL, game titles, schedules, match night flow, and rules) is centralized in `src/config/community.ts`. Active placeholders are tracked in `AGENTS.md`.

## Local Development

```bash
npm install
npm run dev
```

Verify types, linting, and production build:

```bash
npm run typecheck
npm run lint
npm run build
```

## Locked Palette

Defined in `src/app/globals.css` and mapped directly into Tailwind v4 `@theme inline` tokens:

- `--bg`: `#1e152a`
- `--surface`: `#2a1f3a`
- `--slate`: `#4e6766`
- `--teal`: `#5ab1bb`
- `--text`: `#f1eef6`
- `--muted`: `#b8b0c6`
