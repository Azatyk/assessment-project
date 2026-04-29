import { renderHook, act } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { NOTES } from '../../src/data/notes'
import { useNoteFilters } from '../../src/hooks/useNoteFilters'

describe('useNoteFilters', () => {
  it('updates derived results when query, topic, and unseen-only change', () => {
    const { result } = renderHook(() => useNoteFilters(NOTES, new Set(['note-001'])))

    expect(result.current.filteredNotes.length).toBe(NOTES.length)

    act(() => {
      result.current.setTopic('backend')
    })
    expect(result.current.filteredNotes.every((note) => note.topic === 'backend')).toBe(
      true,
    )

    act(() => {
      result.current.setQuery('contract')
    })
    expect(result.current.filteredNotes.map((note) => note.id)).toEqual([
      'note-003',
      'note-008',
      'note-018',
    ])

    act(() => {
      result.current.setTopic('all')
      result.current.setQuery('')
      result.current.setUnseenOnly(true)
    })

    expect(result.current.filteredNotes.some((note) => note.id === 'note-001')).toBe(false)

    act(() => {
      result.current.resetFilters()
    })

    expect(result.current.filters).toEqual({
      topic: 'all',
      query: '',
      unseenOnly: false,
    })
  })
})
