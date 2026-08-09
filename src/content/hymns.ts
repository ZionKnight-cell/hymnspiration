/**
 * Static hymn lyrics.
 *
 * The real lyrics are supplied separately and are intentionally NOT invented
 * here. Each entry below is a typed placeholder: fill in `title`, `author`,
 * `mhbNumber` and `verses` and the UI picks the content up with no other
 * changes. Nothing in this file is stored in Supabase.
 */

export interface HymnVerse {
  /**
   * Label as printed in the hymn book, e.g. "1", "2", "Refrain".
   */
  label: string;
  /**
   * One entry per printed line. Line breaks are preserved by rendering each
   * entry on its own line, so do not join lines with "\n".
   */
  lines: string[];
}

export interface Hymn {
  /** Stable identifier — keep these values even after content is filled in. */
  id: string;
  title: string;
  author: string | null;
  /** Methodist Hymn Book number, where one exists. */
  mhbNumber: number | null;
  verses: HymnVerse[];
}

/** True while a hymn is still awaiting its real content. */
export function isHymnPending(hymn: Hymn): boolean {
  return hymn.title.trim() === "" || hymn.verses.length === 0;
}

/** Display label that stays useful before the real title is supplied. */
export function hymnDisplayTitle(hymn: Hymn, index: number): string {
  return hymn.title.trim() === "" ? `Hymn ${index + 1}` : hymn.title;
}

const emptyHymn = (id: string): Hymn => ({
  id,
  title: "",
  author: null,
  mhbNumber: null,
  verses: [],
});

/** The eight hymns in the lyrics book, in the order they should be listed. */
export const HYMNS: Hymn[] = [
  emptyHymn("hymn-1"),
  emptyHymn("hymn-2"),
  emptyHymn("hymn-3"),
  emptyHymn("hymn-4"),
  emptyHymn("hymn-5"),
  emptyHymn("hymn-6"),
  emptyHymn("hymn-7"),
  emptyHymn("hymn-8"),
];
