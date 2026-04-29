import { useRef } from "react";

import { useDialogFocusTrap } from "../hooks/useDialogFocusTrap";
import { formatPublishedDate, TOPIC_LABELS } from "../utils/note-utils";
import type { Note } from "../types";

interface NoteModalProps {
  note: Note;
  onClose: () => void;
}

export const NoteModal = ({ note, onClose }: NoteModalProps) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useDialogFocusTrap({
    isOpen: true,
    dialogRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  return (
    <div
      className="fixed inset-0 z-40 grid place-items-center bg-slate-900/55 p-4"
      onMouseDown={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-modal-title"
        aria-describedby="note-modal-description"
        className="max-h-[calc(100svh-2rem)] w-full max-w-3xl overflow-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{TOPIC_LABELS[note.topic]}</span>
            <span aria-hidden="true">•</span>
            <span>{formatPublishedDate(note.publishedAt)}</span>
            <span aria-hidden="true">•</span>
            <span>{note.readMinutes} min read</span>
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            Close
          </button>
        </div>

        <h2
          id="note-modal-title"
          className="mt-4 text-2xl font-semibold tracking-tight text-slate-900"
        >
          {note.title}
        </h2>
        <p
          id="note-modal-description"
          className="mt-2 text-base text-slate-600"
        >
          {note.summary}
        </p>

        <div className="mt-4 grid gap-3 text-slate-700">
          {note.body.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
