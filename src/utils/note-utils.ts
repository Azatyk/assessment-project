import type { FilterState, Note, Topic } from '../types'

const normalize = (value: string): string => value.trim().toLowerCase()

export const TOPIC_LABELS: Record<Topic, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  process: 'Process',
  qa: 'QA',
}

export const filterNotes = (
  notes: Note[],
  filters: FilterState,
  seenIds: Set<string>,
): Note[] => {
  const query = normalize(filters.query)

  return notes.filter((note) => {
    const matchesTopic = filters.topic === 'all' || note.topic === filters.topic
    const matchesSeen = !filters.unseenOnly || !seenIds.has(note.id)
    const matchesQuery =
      query.length === 0 ||
      normalize(note.title).includes(query) ||
      normalize(note.summary).includes(query) ||
      normalize(note.body).includes(query)

    return matchesTopic && matchesSeen && matchesQuery
  })
}

export const getSeenStats = (notes: Note[], seenIds: Set<string>) => {
  const total = notes.length
  const seen = notes.filter((note) => seenIds.has(note.id)).length

  return {
    total,
    seen,
    unseen: total - seen,
    progressLabel: `${seen}/${total} seen`,
  }
}

export const formatPublishedDate = (isoDate: string): string => {
  const date = new Date(`${isoDate}T00:00:00`)

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}
