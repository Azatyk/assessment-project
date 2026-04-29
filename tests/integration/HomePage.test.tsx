import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { HomePage } from '../../src/HomePage'
import { triggerIntersection } from '../mocks/intersectionObserver'

describe('HomePage integration', () => {
  it('renders semantic structure and live regions', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Knowledge Notes Hub' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Filter notes' })).toBeInTheDocument()
    expect(screen.getByText(/Notes \(\d+\/\d+ seen\)/)).toBeInTheDocument()
    expect(screen.getByText(/Showing \d+ notes/)).toHaveAttribute('aria-live', 'polite')
  })

  it('filters notes and shows empty state', async () => {
    const user = userEvent.setup()
    render(<HomePage />)

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'no-results-term')

    expect(
      screen.getByText('No notes match your filters. Try another topic or clear search.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reset filters' }))

    expect(
      screen.queryByText('No notes match your filters. Try another topic or clear search.'),
    ).not.toBeInTheDocument()
  })

  it('opens modal, traps focus, and returns focus to trigger on close', async () => {
    const user = userEvent.setup()
    render(<HomePage />)

    const main = screen.getByRole('main')
    const shell = main.parentElement

    const openButtons = screen.getAllByRole('button', { name: 'View details' })
    const firstOpenButton = openButtons[0]

    await user.click(firstOpenButton)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()

    expect(shell).toHaveAttribute('inert')
    expect(shell).toHaveAttribute('aria-hidden', 'true')

    const closeButton = screen.getByRole('button', { name: 'Close' })
    await waitFor(() => {
      expect(closeButton).toHaveFocus()
    })

    await user.tab()
    expect(closeButton).toHaveFocus()

    await user.tab({ shift: true })
    expect(closeButton).toHaveFocus()

    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(firstOpenButton).toHaveFocus()
      expect(shell).not.toHaveAttribute('inert')
      expect(shell).not.toHaveAttribute('aria-hidden')
    })
  })

  it('closes modal on backdrop click and returns focus', async () => {
    const user = userEvent.setup()
    render(<HomePage />)

    const trigger = screen.getAllByRole('button', { name: 'View details' })[0]
    await user.click(trigger)

    const dialog = screen.getByRole('dialog')
    const backdrop = dialog.parentElement
    expect(backdrop).toBeTruthy()

    fireEvent.mouseDown(backdrop!)

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(trigger).toHaveFocus()
    })
  })

  it('marks notes seen via observer and reset returns them to New', async () => {
    vi.useFakeTimers()
    try {
      render(<HomePage />)

      const firstCard = document.querySelector('[data-note-id="note-001"]')
      expect(firstCard).toBeTruthy()

      act(() => {
        triggerIntersection(firstCard!, 0.61, true)
        vi.advanceTimersByTime(800)
      })

      expect(within(firstCard!).getByText('Seen')).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Reset seen' }))

      expect(within(firstCard!).getByText('New')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
