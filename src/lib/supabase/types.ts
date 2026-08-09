/**
 * Hand-written database types.
 *
 * The schema is small and stable (see `supabase/migrations`), so these are
 * maintained by hand rather than generated. Note that the tables hold only
 * *references* into the static content in `src/content` — no lyrics, clues or
 * verse text is ever stored in the database.
 */

/** The shared meeting state lives in a single enforced row. */
export interface EventStateRow {
  id: 1;
  /** Index into `AGENDA_STEPS`. */
  agenda_step: number;
  /** Index into `DETECTIVE_ROUNDS`, or `-1` when no round is active. */
  active_round: number;
  hint_revealed: boolean;
  answer_revealed: boolean;
  /** Host has revealed the correct Scramble order. */
  scramble_revealed: boolean;
  updated_at: string;
}

export type TeamId = 1 | 2;

export interface TeamRow {
  id: TeamId;
  name: string;
  /** Stored as numeric(4,1) so half points are exact. */
  score: number;
}

export interface WallEntryRow {
  id: string;
  hymn_name: string;
  reason: string;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      event_state: {
        Row: EventStateRow;
        Insert: Partial<Omit<EventStateRow, "id">> & { id: 1 };
        Update: Partial<Omit<EventStateRow, "id">>;
        Relationships: [];
      };
      teams: {
        Row: TeamRow;
        Insert: TeamRow;
        Update: Partial<Omit<TeamRow, "id">>;
        Relationships: [];
      };
      wall_entries: {
        Row: WallEntryRow;
        Insert: Pick<WallEntryRow, "hymn_name" | "reason">;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
}
