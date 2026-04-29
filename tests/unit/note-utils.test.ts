import { describe, expect, it } from 'vitest'

import { filterNotes, getSeenStats } from '../../src/utils/note-utils'
import type { Note } from '../../src/types'

const NOTES_FIXTURE: Note[] = [
  {
    id: 'a',
    title: 'Frontend accessibility patterns',
    summary: 'Semantic patterns for modern apps.',
    body: 'Focus handling matters.',
    topic: 'frontend',
    publishedAt: '2026-01-01',
    readMinutes: 3,
  },
  {
    id: 'b',
    title: 'Backend contract planning',
    summary: 'Schema discussion.',
    body: 'Runtime guards reduce breakage.',
    topic: 'backend',
    publishedAt: '2026-01-02',
    readMinutes: 4,
  },
]

describe('filterNotes', () => {
  it('filters by topic, query, and unseen-only together', () => {
    const filtered = filterNotes(
      NOTES_FIXTURE,
      {
        topic: 'backend',
        query: 'runtime',
        unseenOnly: true,
      },
      new Set<string>(),
    )

    expect(filtered.map((note) => note.id)).toEqual(['b'])
  })

  it('excludes seen notes when unseen-only is enabled', () => {
    const filtered = filterNotes(
      NOTES_FIXTURE,
      {
        topic: 'all',
        query: '',
        unseenOnly: true,
      },
      new Set(['a']),
    )

    expect(filtered.map((note) => note.id)).toEqual(['b'])
  })
})

describe('getSeenStats', () => {
  it('returns total, seen, unseen, and progress label', () => {
    const stats = getSeenStats(NOTES_FIXTURE, new Set(['a']))

    expect(stats).toEqual({
      total: 2,
      seen: 1,
      unseen: 1,
      progressLabel: '1/2 seen',
    })
  })
})
