/**
 * Static Hymn Detective content.
 *
 * The real clues, hints and answers are supplied separately and are
 * intentionally NOT invented here. Supabase stores only the index of the active
 * round plus the reveal flags, so filling in the strings below requires no
 * migration.
 */

export interface DetectiveRound {
  /** Stable identifier — keep these values even after content is filled in. */
  id: string;
  /** 1-based round number shown to participants. */
  roundNumber: number;
  clue: string;
  /** Shown only after the host reveals it. */
  hint: string;
  /** Shown only after the host reveals it. */
  answer: string;
}

/** True while a round is still awaiting its real content. */
export function isRoundPending(round: DetectiveRound): boolean {
  return round.clue.trim() === "" || round.answer.trim() === "";
}

const emptyRound = (roundNumber: number): DetectiveRound => ({
  id: `round-${roundNumber}`,
  roundNumber,
  clue: "",
  hint: "",
  answer: "",
});

/** The six Hymn Detective rounds, in play order. */
export const DETECTIVE_ROUNDS: DetectiveRound[] = [
  emptyRound(1),
  emptyRound(2),
  emptyRound(3),
  emptyRound(4),
  emptyRound(5),
  emptyRound(6),
];

export const FIRST_ROUND_INDEX = 0;
export const LAST_ROUND_INDEX = DETECTIVE_ROUNDS.length - 1;
/** Sentinel stored in `event_state.active_round` when no round is active. */
export const NO_ACTIVE_ROUND = -1;

export function getDetectiveRound(index: number): DetectiveRound | null {
  return DETECTIVE_ROUNDS[index] ?? null;
}
