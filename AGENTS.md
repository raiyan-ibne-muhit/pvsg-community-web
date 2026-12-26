# AGENTS.md — PvsG Community Web Contract

This document defines the design, scope, architecture, and placeholder rules for `pvsg-community-web`. Every change must comply with it.

## 1. Core Inputs
- **Community Name:** PvsG Community
- **Discord Invite URL:** `https://discord.gg/8XyuRaN2Hq`
- **YouTube Channel:** `https://youtube.com/@playervsgamer1`
- **Support Phone:** `+8801402517833`

All community metadata is centralized in `src/config/community.ts` so swapping values requires a single edit.

## 2. Tech Stack
- HTML5, CSS3, JavaScript, TypeScript (`strict: true`)
- Next.js 15 (App Router), React 19, Node.js 22
- Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`)
- Client-side RSVP persistence via `localStorage` (`src/lib/rsvp-store.ts`) for the public build
- Discord OAuth2 authorization (`"Sign in with Discord"`) with stateless HMAC-SHA256 signed `HttpOnly` session cookies (`src/lib/discord.ts`) and live Discord server state via Discord's public Invite & Widget APIs (`/api/discord/status`)

## 3. Strict Route Scope
Public routes & Discord integration routes:
- `/` — Home (overview, live Discord server state card, Next Match Night card, Latest News, "Sign in with Discord" + "Join the Discord" CTAs)
- `/events` — Events (Upcoming/Past toggle, interactive RSVP with live state & count)
- `/tierboard` — Accessible, sortable data table (`Rank`, `Player`, `Division`, `Points / Score`, `Wins / Matches`) with `aria-sort` and `tabular-nums`
- `/feeds` — Chronological moderator announcements with date, author/role, and clear typography
- `/about` — Concise community overview, how match nights work, and numbered community rules
- `/login` — "Sign in with Discord" authorization status, server membership check, and live Discord server state
- `/api/auth/discord` & `/api/auth/discord/callback` — Discord OAuth2 redirect + callback (CSRF `state` protected, `no-store`)
- `/api/auth/me` & `/api/auth/logout` — Current Discord session info and sign-out (`no-store`)
- `/api/discord/status` — Live Discord server status proxy (60s durable Netlify edge cache)

**Do NOT add** password/email/OTP login forms, games pages/filters, chat rooms, forums, clip galleries, store pages, or unrequested widgets without explicit approval.

## 4. Locked Design System
Exact CSS custom properties defined in `src/app/globals.css` and mapped into Tailwind v4 `@theme inline`:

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

- **Zero off-palette colors.** Derive all translucent fills, highlights, borders, focus rings, and ambient refraction layers strictly from the 6 tokens above using `color-mix()` / `rgba()`.
- **Liquid transparency everywhere:** All buttons, navigation bars, cards, panels, table surfaces, inputs, filter pills, badges, and footer sections use translucent glass layers (`backdrop-filter: blur(...) saturate(...)`), crisp top-edge specular inner highlights, and subtle sheen hover transitions.
- **Accessible contrast:** Use `#1e152a` text on high-opacity `--teal` primary buttons; use `#f1eef6` on dark `--surface` / `--slate` liquid containers.

## 5. Footer Structure (3 Separate Parts)
1. **Go to:** Home, Events, Tier Board, Feeds, About
2. **Platforms:** YouTube (`https://youtube.com/@playervsgamer1`), Facebook, X, Instagram, Reddit, Twitch
3. **Support:** Gmail, Phone (`+8801402517833`)

## 6. Active Placeholders
| Field | Current Value | File | Status |
| --- | --- | --- | --- |
| Facebook URL | `https://facebook.com/pvsgcommunity` | `src/config/community.ts` | Placeholder |
| X (Twitter) URL | `https://x.com/pvsgcommunity` | `src/config/community.ts` | Placeholder |
| Instagram URL | `https://instagram.com/pvsgcommunity` | `src/config/community.ts` | Placeholder |
| Reddit URL | `https://reddit.com/r/pvsgcommunity` | `src/config/community.ts` | Placeholder |
| Twitch URL | `https://twitch.tv/pvsgcommunity` | `src/config/community.ts` | Placeholder |
| Support Gmail | `contact.pvsgcommunity@gmail.com` | `src/config/community.ts` | Placeholder |
| Match Night Schedule | `Friday–Sunday evenings, 8:00 PM BST (UTC+6)` | `src/config/community.ts` | Placeholder |
| Events Data | 9 sample events | `src/data/events.ts` | Placeholder |
| Tierboard Standings | 15 sample players | `src/data/standings.ts` | Placeholder |
| Moderator Feeds | 6 sample announcements | `src/data/feeds.ts` | Placeholder |
| Brand Mark & Favicon | Geometric `PvsG` SVG monogram | `src/components/BrandMark.tsx`, `src/app/icon.svg` | Placeholder |

## 7. Database Migrations
PostgreSQL 15+ schema migration lives in `netlify/database/migrations/`:
- `20261226100000_init_pvsg_schema.sql` — users, posts, comments, reactions, roles, permissions, role_permissions, user_roles, notifications
- `20261226103500_add_auth_and_verification.sql` — auth/profile columns on users, verification_codes, sessions. Already applied to production: never edit or delete; change the schema with a new migration

## 8. Commands
```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```
