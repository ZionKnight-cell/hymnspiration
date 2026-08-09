export interface AgendaStep {
  /** Stable identifier, safe to reference from other modules. */
  id: string;
  title: string;
  /** Short supporting line shown under the title. */
  description: string;
}

/**
 * The meeting runs through these steps in order. The shared event state stores
 * only the index of the current step, so this list is the single source of truth
 * for agenda content.
 */
export const AGENDA_STEPS: readonly AgendaStep[] = [
  {
    id: "greetings",
    title: "Greetings & Check-in",
    description: "Welcome, settle in, and check in with each other.",
  },
  {
    id: "praise-worship",
    title: "Praise & Worship",
    description: "Singing together to open the meeting.",
  },
  {
    id: "opening-prayer",
    title: "Opening Prayer",
    description: "Committing the meeting to God.",
  },
  {
    id: "why-gathered",
    title: "Why We're Gathered",
    description: "The purpose behind tonight's meeting.",
  },
  {
    id: "wesley-backstory",
    title: "Wesley Backstory",
    description: "The story behind the Wesleyan hymn tradition.",
  },
  {
    id: "scripture",
    title: "Scripture",
    description: "Reading and reflecting on the word.",
  },
  {
    id: "detective-round-1",
    title: "Hymn Detective (Round 1)",
    description: "First game round — guess the hymn from the clues.",
  },
  {
    id: "deep-dive",
    title: "Hymnspiration Deep Dive",
    description: "Going deeper into the hymns and their meaning.",
  },
  {
    id: "scramble-round-2",
    title: "Hymn Scramble (Round 2)",
    description: "Second game round — put the verses back in order.",
  },
  {
    id: "members-stories",
    title: "Members' Stories",
    description: "Members share what hymns have meant to them.",
  },
  {
    id: "hymn-wall",
    title: "The Hymn Wall",
    description: "Everyone posts a hymn and why it matters to them.",
  },
] as const;

export const FIRST_AGENDA_STEP = 0;
export const LAST_AGENDA_STEP = AGENDA_STEPS.length - 1;

export function getAgendaStep(index: number): AgendaStep | null {
  return AGENDA_STEPS[index] ?? null;
}

export function clampAgendaStep(index: number): number {
  if (!Number.isFinite(index)) return FIRST_AGENDA_STEP;
  return Math.min(Math.max(Math.trunc(index), FIRST_AGENDA_STEP), LAST_AGENDA_STEP);
}
