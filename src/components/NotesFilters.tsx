import { TOPICS, type FilterState } from '../types'
import { TOPIC_LABELS } from '../utils/note-utils'

interface NotesFiltersProps {
  filters: FilterState
  setQuery: (value: string) => void
  setTopic: (value: FilterState['topic']) => void
  setUnseenOnly: (value: boolean) => void
  resetFilters: () => void
  resetSeen: () => void
}

export const NotesFilters = ({
  filters,
  setQuery,
  setTopic,
  setUnseenOnly,
  resetFilters,
  resetSeen,
}: NotesFiltersProps) => {
  return (
    <nav
      aria-label="Filter notes"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          <span>Search</span>
          <input
            type="search"
            value={filters.query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notes"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-200"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          <span>Topic</span>
          <span className="relative">
            <select
              value={filters.topic}
              onChange={(event) => setTopic(event.target.value as FilterState['topic'])}
              className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2 pr-11 text-slate-900 outline-none transition focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-200"
            >
              <option value="all">All topics</option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {TOPIC_LABELS[topic]}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.108l3.71-3.878a.75.75 0 1 1 1.08 1.04l-4.25 4.438a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </label>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="inline-flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={filters.unseenOnly}
            onChange={(event) => setUnseenOnly(event.target.checked)}
            className="h-4 w-4 accent-blue-700"
          />
          <span>Show unseen only</span>
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            Reset filters
          </button>
          <button
            type="button"
            onClick={resetSeen}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            Reset seen
          </button>
        </div>
      </div>
    </nav>
  )
}
