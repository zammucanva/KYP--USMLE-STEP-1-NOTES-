import type { KypUsMLENote } from "../types";
import type { MechanismFlow } from "@/lib/kyp/data";

import { usmleNotesPart1 } from "./part-1";
import { usmleNotesPart2 } from "./part-2";
import { usmleNotesPart3 } from "./part-3";
import { usmleNotesPart4 } from "./part-4";

/** USMLE 2026 topics in reading order: the parts concatenated in sequence. */
export const usmleNotes: KypUsMLENote[] = [
  ...usmleNotesPart1,
  ...usmleNotesPart2,
  ...usmleNotesPart3,
  ...usmleNotesPart4,
];


export const usmleNotesById: Record<string, KypUsMLENote> = Object.fromEntries(
  usmleNotes.map((n) => [n.id, n])
);

export function getUsMLENote(slug: string): KypUsMLENote | undefined {
  return usmleNotesById[slug];
}

export function getAllUsMLESlugs(): string[] {
  return usmleNotes.map((n) => n.id);
}

export function getAdjacentUsMLENotes(slug: string): {
  prev?: KypUsMLENote;
  next?: KypUsMLENote;
} {
  const i = usmleNotes.findIndex((n) => n.id === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? usmleNotes[i - 1] : undefined,
    next: i < usmleNotes.length - 1 ? usmleNotes[i + 1] : undefined,
  };
}

/** Subjects in registry order — used to group the hub grid. */
export const usmleSubjects: string[] = Array.from(
  new Set(usmleNotes.map((n) => n.subject))
);

export type { MechanismFlow };
