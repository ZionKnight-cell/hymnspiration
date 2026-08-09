"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

export type HymnspirationClient = SupabaseClient<Database>;

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: HymnspirationClient | null = null;

/**
 * Whether the browser has enough configuration to talk to Supabase.
 *
 * Static content (lyrics, agenda labels, game text) must keep working when this
 * is `false`, so callers should degrade rather than throw.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(url && anonKey);
}

/**
 * Shared browser client, created once per tab.
 *
 * Uses the public anon key. Anonymous access is restricted by row level
 * security to reading shared state and inserting Hymn Wall entries.
 */
export function getSupabaseBrowserClient(): HymnspirationClient {
  if (!url || !anonKey) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  client ??= createClient<Database>(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    // The meeting has up to ~60 phones; a modest event rate is plenty and keeps
    // each device from being flooded.
    realtime: { params: { eventsPerSecond: 5 } },
  });

  return client;
}
