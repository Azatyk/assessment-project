export const TOPICS = ["frontend", "backend", "process", "qa"] as const;

export type Topic = (typeof TOPICS)[number];
export type NoteId = string;

export interface Note {
  id: NoteId;
  title: string;
  summary: string;
  body: string;
  topic: Topic;
  publishedAt: string;
  readMinutes: number;
}

export interface FilterState {
  topic: Topic | "all";
  unseenOnly: boolean;
  query: string;
}

export interface SeenConfig {
  threshold: number;
  dwellMs: number;
  storageKey: string;
}
