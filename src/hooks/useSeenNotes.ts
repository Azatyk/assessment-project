import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import type { NoteId, SeenConfig } from "../types";

interface UseSeenNotesResult {
  containerRef: RefObject<HTMLUListElement | null>;
  seenIds: Set<NoteId>;
  resetSeen: () => void;
  lastSeenId: NoteId | null;
}

const readPersistedSeen = (storageKey: string): NoteId[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(storageKey);

    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is NoteId => typeof item === "string");
  } catch {
    return [];
  }
};

const persistSeen = (storageKey: string, seenList: NoteId[]): void => {
  window.localStorage.setItem(storageKey, JSON.stringify(seenList));
};

export const useSeenNotes = (
  noteIds: NoteId[],
  config: SeenConfig,
): UseSeenNotesResult => {
  const containerRef = useRef<HTMLUListElement | null>(null);
  const [seenList, setSeenList] = useState<NoteId[]>(() =>
    readPersistedSeen(config.storageKey),
  );
  const [lastSeenId, setLastSeenId] = useState<NoteId | null>(null);
  const [resetTick, setResetTick] = useState(0);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const observedNodesRef = useRef(new Set<HTMLElement>());
  const dwellTimersRef = useRef(new Map<NoteId, number>());
  const seenIdsRef = useRef(new Set<NoteId>());

  const allowedNoteIds = useMemo(() => new Set(noteIds), [noteIds]);
  const seenIds = useMemo(
    () => new Set(seenList.filter((id) => allowedNoteIds.has(id))),
    [allowedNoteIds, seenList],
  );

  useEffect(() => {
    seenIdsRef.current = seenIds;
  }, [seenIds]);

  const markSeen = useCallback(
    (id: NoteId) => {
      if (!allowedNoteIds.has(id)) {
        return;
      }

      setSeenList((current) => {
        if (current.includes(id)) {
          return current;
        }

        const next = [...current, id];
        persistSeen(config.storageKey, next);
        setLastSeenId(id);

        return next;
      });
    },
    [allowedNoteIds, config.storageKey],
  );

  useEffect(() => {
    const timerMap = dwellTimersRef.current;
    const observedNodes = observedNodesRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-note-id");

          if (!id || !allowedNoteIds.has(id) || seenIdsRef.current.has(id)) {
            return;
          }

          const existingTimer = timerMap.get(id);

          if (entry.intersectionRatio >= config.threshold) {
            if (existingTimer) {
              return;
            }

            const timerId = window.setTimeout(() => {
              markSeen(id);
              timerMap.delete(id);
            }, config.dwellMs);

            timerMap.set(id, timerId);
            return;
          }

          if (existingTimer) {
            window.clearTimeout(existingTimer);
            timerMap.delete(id);
          }
        });
      },
      {
        threshold: [0, config.threshold],
      },
    );

    observerRef.current = observer;

    return () => {
      observer.disconnect();
      observerRef.current = null;

      timerMap.forEach((timerId) => window.clearTimeout(timerId));
      timerMap.clear();
      observedNodes.clear();
    };
  }, [allowedNoteIds, config.dwellMs, config.threshold, markSeen]);

  useEffect(() => {
    const observer = observerRef.current;
    const containerElement = containerRef.current;

    if (!observer || !containerElement) {
      return;
    }

    const nextNodes = new Set(
      Array.from(
        containerElement.querySelectorAll<HTMLElement>("[data-note-id]"),
      ),
    );

    observedNodesRef.current.forEach((node) => {
      if (nextNodes.has(node)) {
        return;
      }

      observer.unobserve(node);
      observedNodesRef.current.delete(node);
    });

    nextNodes.forEach((node) => {
      if (observedNodesRef.current.has(node)) {
        return;
      }

      observer.observe(node);
      observedNodesRef.current.add(node);
    });
  });

  useEffect(() => {
    if (resetTick === 0) {
      return;
    }

    const observer = observerRef.current;
    if (!observer) {
      return;
    }

    const currentNodes = Array.from(observedNodesRef.current);

    currentNodes.forEach((node) => {
      observer.unobserve(node);
    });

    currentNodes.forEach((node) => {
      observer.observe(node);
    });
  }, [resetTick]);

  const resetSeen = useCallback(() => {
    dwellTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    dwellTimersRef.current.clear();
    seenIdsRef.current = new Set<NoteId>();

    setSeenList([]);
    setLastSeenId(null);
    persistSeen(config.storageKey, []);
    setResetTick((value) => value + 1);
  }, [config.storageKey]);

  return {
    containerRef,
    seenIds,
    resetSeen,
    lastSeenId,
  };
};
