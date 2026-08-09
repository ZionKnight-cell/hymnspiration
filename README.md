# Hymnspiration 2.0

Mobile-first, real-time companion web app for a single in-person MYF youth meeting.
It replaces the printed programme, hymn sheets, game cards and paper responses for
roughly 20–60 people in the same room, all on their own phones. There is no login,
no registration and no accounts — just one host who drives the live parts of the
meeting from their own phone.

## Status

Foundation only. The app shell, five-tab navigation, static content structures,
Supabase client/server setup and the initial database schema are in place. The
realtime features (agenda sync, Detective reveals and scoreboard, Scramble, Hymn
Wall) are built in later phases.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript (strict)
- Tailwind CSS v4
- Supabase (Postgres, row level security, Realtime)
- Deployed on Vercel

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000 — `/` redirects to `/agenda`.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Environment variables

See [`.env.example`](.env.example). The same four variables are set in Vercel
(Production and Preview):

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | browser | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser | Anon key; constrained by RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | Host mutations; bypasses RLS |
| `HOST_PASSCODE` | server only | Unlocks host mutations |

The app is designed so that a missing Supabase configuration degrades rather than
crashes: static content (lyrics, agenda text, game text) keeps rendering.

## Database

Migrations live in [`supabase/migrations`](supabase/migrations). Apply
`0001_initial_schema.sql` in the Supabase SQL editor (or via `supabase db push`).

| Table | Contents |
| --- | --- |
| `event_state` | Single enforced row: current agenda step, active Detective round, hint/answer/scramble reveal flags |
| `teams` | Exactly two rows: team name and score (`numeric(4,1)`, so +0.5 is exact) |
| `wall_entries` | Hymn Wall submissions: hymn name, one-line reason, timestamp |

The tables store **references** into the static content that ships with the app —
an agenda step index and a round index — never the content itself. That means the
real lyrics, clues and verse cards can be supplied later with no migration.

## Content supplied separately

Three datasets are deliberately left empty and must not be invented. Each is a
typed placeholder; filling it in requires no structural change:

- `src/content/hymns.ts` — 8 hymns (title, author, MHB number, verses)
- `src/content/detective.ts` — 6 rounds (clue, hint, answer)
- `src/content/scramble.ts` — 2 hymns (four A–D verse cards, correct order, starting order)

`src/content/agenda.ts` is already complete.

## Host mode

Host controls appear when the URL carries `?host=1`, remembered for the rest of
the browser tab. **That flag is UI only and carries no authority.** Authorization
happens server-side:

- Row level security lets anonymous clients read `event_state` and `teams`, and
  read/insert `wall_entries`. Nothing else. A participant who edits the URL, or
  calls Supabase directly from the console with the anon key, cannot write shared
  state.
- Host mutations go to route handlers under `/api/host/*`, which compare the
  `x-hymnspiration-host-passcode` header against the server-only `HOST_PASSCODE`
  using a timing-safe comparison before writing with the service-role key. The
  service-role key never reaches the browser.

## Project structure

```
src/
  app/          routes: /agenda, /lyrics, /detective, /scramble, /wall
  components/   reusable UI (bottom nav, page shell, notices)
  content/      static typed content — agenda, hymns, detective, scramble
  lib/
    host/       host-mode flag (client) and passcode check (server)
    supabase/   browser client, service-role client, database types
supabase/
  migrations/   SQL schema, RLS policies, realtime publication
```

## Out of scope

No authentication, accounts, analytics, payments, notifications, multi-event
support, offline sync, moderation queues or admin dashboards.
