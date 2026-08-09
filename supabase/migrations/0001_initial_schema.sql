-- Hymnspiration 2.0 — initial schema
--
-- Design notes:
--   * The app runs one in-person meeting, so the shared state is a single
--     enforced row rather than an events table.
--   * Tables store only *references* into the static content that ships with the
--     app (agenda step index, round index). Lyrics, clues, hints, answers and
--     verse cards live in `src/content/*` and are never stored here, so the real
--     content can be supplied later without a migration.
--   * Anonymous clients may read shared state and insert Hymn Wall entries, and
--     nothing else. Every host mutation goes through `/api/host/*` using the
--     service-role key, which bypasses these policies server-side.

-- ---------------------------------------------------------------------------
-- Shared meeting state (exactly one row)
-- ---------------------------------------------------------------------------
create table if not exists public.event_state (
  id                smallint primary key default 1 check (id = 1),
  -- Index into AGENDA_STEPS in src/content/agenda.ts.
  agenda_step       smallint not null default 0 check (agenda_step >= 0),
  -- Index into DETECTIVE_ROUNDS in src/content/detective.ts; -1 = no round.
  active_round      smallint not null default -1 check (active_round >= -1),
  hint_revealed     boolean not null default false,
  answer_revealed   boolean not null default false,
  scramble_revealed boolean not null default false,
  updated_at        timestamptz not null default now()
);

insert into public.event_state (id) values (1) on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Hymn Detective scoreboard (exactly two teams)
-- ---------------------------------------------------------------------------
create table if not exists public.teams (
  id    smallint primary key check (id in (1, 2)),
  name  text not null check (char_length(btrim(name)) between 1 and 40),
  -- numeric so +0.5 point awards stay exact.
  score numeric(4, 1) not null default 0
);

insert into public.teams (id, name) values (1, 'Team 1'), (2, 'Team 2')
  on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Hymn Wall submissions
-- ---------------------------------------------------------------------------
create table if not exists public.wall_entries (
  id         uuid primary key default gen_random_uuid(),
  hymn_name  text not null check (char_length(btrim(hymn_name)) between 1 and 120),
  reason     text not null check (char_length(btrim(reason)) between 1 and 240),
  created_at timestamptz not null default now()
);

create index if not exists wall_entries_created_at_idx
  on public.wall_entries (created_at desc);

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.event_state  enable row level security;
alter table public.teams        enable row level security;
alter table public.wall_entries enable row level security;

-- Read-only shared state for participants.
create policy "event_state is readable by anyone"
  on public.event_state for select
  to anon, authenticated
  using (true);

create policy "teams are readable by anyone"
  on public.teams for select
  to anon, authenticated
  using (true);

-- The wall is readable by anyone and appendable by anyone; updates and deletes
-- are host-only (service role) so an entry cannot be edited or wiped by a
-- participant.
create policy "wall entries are readable by anyone"
  on public.wall_entries for select
  to anon, authenticated
  using (true);

create policy "anyone may add a wall entry"
  on public.wall_entries for insert
  to anon, authenticated
  with check (true);

-- No insert/update/delete policies exist for event_state or teams, and no
-- update/delete policy exists for wall_entries: with RLS enabled those
-- operations are denied for anon regardless of what the client sends.

-- ---------------------------------------------------------------------------
-- Realtime
-- ---------------------------------------------------------------------------
-- Full replica identity so DELETE payloads carry the row id, which the wall feed
-- needs in order to remove an entry the host has deleted.
alter table public.wall_entries replica identity full;

alter publication supabase_realtime add table public.event_state;
alter publication supabase_realtime add table public.teams;
alter publication supabase_realtime add table public.wall_entries;
