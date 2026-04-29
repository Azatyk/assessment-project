import { useMemo, useState } from 'react'

import { filterNotes } from '../utils/note-utils'
import type { FilterState, Note, Topic } from '../types'

const INITIAL_FILTERS: FilterState = {
  topic: 'all',
  unseenOnly: false,
  query: '',
}

interface UseNoteFiltersResult {
  filters: FilterState
  filteredNotes: Note[]
  setQuery: (query: string) => void
  setTopic: (topic: Topic | 'all') => void
  setUnseenOnly: (value: boolean) => void
  resetFilters: () => void
}

export const useNoteFilters = (
  notes: Note[],
  seenIds: Set<string>,
): UseNoteFiltersResult => {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS)

  const filteredNotes = useMemo(
    () => filterNotes(notes, filters, seenIds),
    [filters, notes, seenIds],
  )

  return {
    filters,
    filteredNotes,
    setQuery: (query) => setFilters((current) => ({ ...current, query })),
    setTopic: (topic) => setFilters((current) => ({ ...current, topic })),
    setUnseenOnly: (value) => setFilters((current) => ({ ...current, unseenOnly: value })),
    resetFilters: () => setFilters(INITIAL_FILTERS),
  }
}
