import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { NoteCard } from "./components/NoteCard";
import { NoteModal } from "./components/NoteModal";
import { NotesFilters } from "./components/NotesFilters";
import { NOTES } from "./data/notes";
import { useNoteFilters } from "./hooks/useNoteFilters";
import { useSeenNotes } from "./hooks/useSeenNotes";
import type { NoteId, SeenConfig } from "./types";
import { getSeenStats } from "./utils/note-utils";

const SEEN_CONFIG: SeenConfig = {
  threshold: 0.6,
  dwellMs: 800,
  storageKey: "knowledge-notes-seen-v2",
};

export const HomePage = () => {
  const [activeNoteId, setActiveNoteId] = useState<NoteId | null>(null);

  const contentRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const noteIds = useMemo(() => NOTES.map((note) => note.id), []);

  const { seenIds, resetSeen, lastSeenId, containerRef } = useSeenNotes(
    noteIds,
    SEEN_CONFIG,
  );

  const {
    filters,
    filteredNotes,
    setQuery,
    setTopic,
    setUnseenOnly,
    resetFilters,
  } = useNoteFilters(NOTES, seenIds);

  const notesById = useMemo(
    () => new Map(NOTES.map((note) => [note.id, note])),
    [],
  );

  const stats = useMemo(() => getSeenStats(NOTES, seenIds), [seenIds]);
  const activeNote = activeNoteId
    ? (notesById.get(activeNoteId) ?? null)
    : null;
  const lastSeenTitle = lastSeenId ? notesById.get(lastSeenId)?.title : null;

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    if (activeNote) {
      contentRef.current.setAttribute("inert", "");
      contentRef.current.setAttribute("aria-hidden", "true");
      return;
    }

    contentRef.current.removeAttribute("inert");
    contentRef.current.removeAttribute("aria-hidden");
  }, [activeNote]);

  useEffect(() => {
    if (activeNoteId !== null) {
      return;
    }

    const focusTarget = returnFocusRef.current;
    if (!focusTarget) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      focusTarget.focus();
      returnFocusRef.current = null;
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [activeNoteId]);

  const closeModal = useCallback(() => {
    setActiveNoteId(null);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-slate-300 focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900 focus:shadow"
      >
        Skip to main content
      </a>

      <div
        ref={contentRef}
        className="mx-auto min-h-svh w-full max-w-5xl px-4 pb-8 pt-14 sm:px-6 sm:pt-20"
      >
        <header className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Knowledge Notes Hub
          </h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            Browse internal notes, filter by topic, and keep track of what you
            already reviewed.
          </p>
        </header>

        <main id="main-content" className="mt-6 grid gap-5">
          <NotesFilters
            filters={filters}
            setQuery={setQuery}
            setTopic={setTopic}
            setUnseenOnly={setUnseenOnly}
            resetFilters={resetFilters}
            resetSeen={resetSeen}
          />

          <section
            aria-labelledby="notes-heading"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <h2
              id="notes-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Notes ({stats.progressLabel})
            </h2>

            <div className="sr-only" aria-live="polite">
              Showing {filteredNotes.length} notes
            </div>
            <div className="sr-only" aria-live="polite">
              {lastSeenTitle ? `Marked as seen: ${lastSeenTitle}` : ""}
            </div>

            {filteredNotes.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">
                No notes match your filters. Try another topic or clear search.
              </p>
            ) : (
              <ul ref={containerRef} className="mt-4 grid gap-3">
                {filteredNotes.map((note) => (
                  <li key={note.id}>
                    <NoteCard
                      note={note}
                      isSeen={seenIds.has(note.id)}
                      onOpenDetails={(event) => {
                        returnFocusRef.current = event.currentTarget;
                        setActiveNoteId(note.id);
                      }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
      </div>

      {activeNote ? <NoteModal note={activeNote} onClose={closeModal} /> : null}
    </>
  );
};
