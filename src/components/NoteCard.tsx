import type { MouseEventHandler } from "react";

import type { Note } from "../types";
import { formatPublishedDate, TOPIC_LABELS } from "../utils/note-utils";

interface NoteCardProps {
  note: Note;
  isSeen: boolean;
  onOpenDetails: MouseEventHandler<HTMLButtonElement>;
}

export const NoteCard = ({ note, isSeen, onOpenDetails }: NoteCardProps) => {
  return (
    <article
      data-note-id={note.id}
      aria-labelledby={`note-title-${note.id}`}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{TOPIC_LABELS[note.topic]}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={note.publishedAt}>
            {formatPublishedDate(note.publishedAt)}
          </time>
          <span aria-hidden="true">•</span>
          <span>{note.readMinutes} min read</span>
        </p>
        <span
          aria-label={isSeen ? "Seen" : "Not seen"}
          className={
            isSeen
              ? "rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800"
              : "rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
          }
        >
          {isSeen ? "Seen" : "New"}
        </span>
      </div>

      <h3
        id={`note-title-${note.id}`}
        className="mt-3 text-xl font-semibold tracking-tight text-slate-900"
      >
        {note.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600">{note.summary}</p>

      <div className="mt-4">
        <button
          type="button"
          onClick={onOpenDetails}
          className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        >
          View details
        </button>
      </div>
    </article>
  );
};
