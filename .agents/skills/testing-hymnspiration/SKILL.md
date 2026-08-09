---
name: testing-hymnspiration
description: How to run and UI-test the Hymnspiration 2.0 mobile-first Next.js app locally (routes, host mode, mobile viewport, gotchas).
---

# Testing Hymnspiration 2.0 locally

## Run it
- `npm install && npm run dev` → http://localhost:3000. No `.env.local` / Supabase project is
  required: `isSupabaseConfigured()` guards config reads, so every static tab renders without env
  vars. If port 3000 is taken by an earlier `next dev`, reuse it instead of starting a second one
  (Next 16 refuses with "Another next dev server is already running" and falls back to :3001).
- Routes: `/agenda`, `/lyrics`, `/detective`, `/scramble`, `/wall`. `/` 307-redirects to `/agenda`
  and forwards `?host=1`.

## Mobile viewport
The app is phone-first. Test at 390x844 via Chrome DevTools device toolbar (F12 → Ctrl+Shift+M →
type width/height in the Dimensions fields). The screen is only 768px tall, so resizing the OS
window cannot reach 844px — device emulation is the only way to get the real viewport.

## Host mode
`?host=1` renders a yellow "Host mode" banner (`HostModeBadge` + `useHostMode`) and is remembered in
`sessionStorage` under `hymnspiration:host-mode`, so it survives client navigation (query string is
dropped) and reloads **within the same tab**. It is presentation-only; real authorization is the
`x-hymnspiration-host-passcode` header checked against server-only `HOST_PASSCODE`.
- To reset to a non-host state, either open a brand-new tab (sessionStorage is per-tab) or clear
  `sessionStorage` before the run. Do this *before* starting a recording.

## Gotchas
- Chrome's omnibox autocompletes previously visited URLs: typing `localhost:3000/` can silently
  navigate to `…/agenda?host=1`. Always `ctrl+a`, type the full URL, press `Delete` to kill the
  inline completion, then Enter — otherwise redirect tests are meaningless.
- `devIndicators: false` in `next.config.ts` is deliberate: the dev-mode indicator badge otherwise
  sits on top of the **Agenda** nav tab in a phone viewport and swallows the tap. Do not re-enable
  it without checking that the bottom nav stays tappable at 390x844.
- Content in `src/content/*` is intentionally empty; `ContentPendingNotice` ("Awaiting …") is the
  expected state. Never treat missing lyrics/clues as a bug, and never add invented hymn text.

## Devin Secrets Needed
None. Supabase env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, `HOST_PASSCODE`) will only be needed once realtime/host mutation
phases land.
