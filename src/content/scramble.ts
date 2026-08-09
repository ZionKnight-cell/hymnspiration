/**
 * Static Hymn Scramble content.
 *
 * The real hymns, verse cards and correct orders are supplied separately and
 * are intentionally NOT invented here.
 *
 * Scramble ordering is deliberately local to each participant's device: no part
 * of a participant's ordering is ever written to Supabase. The only shared piece
 * of state is the host's "reveal correct order" flag.
 */

/** Verse cards are always labelled A–D. */
export type ScrambleCardId = "A" | "B" | "C" | "D";

export const SCRAMBLE_CARD_IDS: readonly ScrambleCardId[] = ["A", "B", "C", "D"] as const;

export interface ScrambleCard {
  id: ScrambleCardId;
  /** One entry per printed line, so verse line breaks are preserved. */
  lines: string[];
}

export interface ScrambleHymn {
  /** Stable identifier — keep these values even after content is filled in. */
  id: string;
  title: string;
  cards: ScrambleCard[];
  /** Card ids in the correct order — the answer key. */
  correctOrder: ScrambleCardId[];
  /**
   * Card ids in the deliberately incorrect order participants start from.
   * Supplied alongside the content so every device starts identically.
   */
  initialOrder: ScrambleCardId[];
}

/** True while a hymn is still awaiting its real content. */
export function isScrambleHymnPending(hymn: ScrambleHymn): boolean {
  return (
    hymn.title.trim() === "" ||
    hymn.correctOrder.length !== SCRAMBLE_CARD_IDS.length ||
    hymn.cards.some((card) => card.lines.length === 0)
  );
}

export function scrambleDisplayTitle(hymn: ScrambleHymn, index: number): string {
  return hymn.title.trim() === "" ? `Scramble Hymn ${index + 1}` : hymn.title;
}

const emptyScrambleHymn = (id: string): ScrambleHymn => ({
  id,
  title: "",
  cards: SCRAMBLE_CARD_IDS.map((cardId) => ({ id: cardId, lines: [] })),
  correctOrder: [],
  initialOrder: [],
});

/** The two Hymn Scramble hymns, in play order. */
export const SCRAMBLE_HYMNS: ScrambleHymn[] = [
  emptyScrambleHymn("scramble-1"),
  emptyScrambleHymn("scramble-2"),
];
