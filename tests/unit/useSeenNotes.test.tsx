import { renderHook, act } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useSeenNotes } from '../../src/hooks/useSeenNotes'
import type { SeenConfig } from '../../src/types'
import { triggerIntersection } from '../mocks/intersectionObserver'

const CONFIG: SeenConfig = {
  threshold: 0.6,
  dwellMs: 800,
  storageKey: 'seen-notes-test',
}

describe('useSeenNotes', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  it('reads seen ids from localStorage on init', () => {
    window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(['note-002']))

    const { result } = renderHook(() =>
      useSeenNotes(['note-001', 'note-002'], CONFIG),
    )

    expect(result.current.seenIds.has('note-002')).toBe(true)
  })

  it('marks note as seen after dwell and supports reset + re-seeing', () => {
    const { result, rerender } = renderHook(() =>
      useSeenNotes(['note-001', 'note-002'], CONFIG),
    )

    const list = document.createElement('ul')
    const first = document.createElement('li')
    first.setAttribute('data-note-id', 'note-001')
    list.appendChild(first)
    document.body.appendChild(list)

    act(() => {
      result.current.containerRef.current = list
    })
    rerender()

    act(() => {
      triggerIntersection(first, 0.61, true)
      vi.advanceTimersByTime(799)
    })

    expect(result.current.seenIds.has('note-001')).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1)
    })

    expect(result.current.seenIds.has('note-001')).toBe(true)
    expect(result.current.lastSeenId).toBe('note-001')

    act(() => {
      result.current.resetSeen()
    })

    expect(result.current.seenIds.size).toBe(0)
    expect(result.current.lastSeenId).toBeNull()
    expect(window.localStorage.getItem(CONFIG.storageKey)).toBe('[]')

    act(() => {
      triggerIntersection(first, 0.61, true)
      vi.advanceTimersByTime(800)
    })

    expect(result.current.seenIds.has('note-001')).toBe(true)
  })
})
