# PvsG Community Web

Official community hub for **PvsG Community** — featuring weekend match nights, event RSVPs, sortable tierboard standings, moderator feeds, and community rules.

## Routes
- `/` — Home (overview, Next Match Night card, Latest News, Join the Discord CTA)
- `/events` — Upcoming & past events with interactive RSVP (`localStorage`)
- `/tierboard` — Accessible sortable standings table with `aria-sort` and `tabular-nums`
- `/feeds` — Chronological moderator announcements
- `/about` — Community overview, match night flow, and numbered rules

## Stack
- Next.js 15 (App Router) & React 19
- TypeScript (strict mode)
- Tailwind CSS v4 (`@theme inline`)
- Node.js 22

## Local Setup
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

## Customization
Update the Discord link, social URLs, support contacts, match schedule, and community copy in a single file: `src/config/community.ts`. Active placeholders and design invariants are documented in `AGENTS.md`.
