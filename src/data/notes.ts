import type { Note } from '../types'

export const NOTES: Note[] = [
  {
    id: 'note-001',
    title: 'Release checklists that actually prevent regressions',
    summary:
      'A lightweight release checklist template that keeps critical checks visible without slowing the team.',
    body: `Teams usually fail releases not because they skip work, but because key checks live in different places.\n\nA strong checklist is short, versioned, and tied to ownership. Before every release, verify accessibility checks, smoke tests, and rollback notes. If one item is not done, release is blocked by default.\n\nThe checklist should live near code and evolve after every incident review, so it reflects real risks instead of ideal process.`,
    topic: 'process',
    publishedAt: '2026-02-03',
    readMinutes: 4,
  },
  {
    id: 'note-002',
    title: 'Designing resilient frontend loading states',
    summary:
      'Loading UI should preserve context and reduce confusion, especially for keyboard and screen-reader users.',
    body: `Loading states are not decoration. They are part of task completion.\n\nWhen content is delayed, keep headings and landmarks stable, and announce state changes through polite live regions. Avoid infinite spinners without text context.\n\nUse skeletons only when layout is predictable. For unknown or variable content, clear status messaging is often better than placeholder mimicry.`,
    topic: 'frontend',
    publishedAt: '2026-01-18',
    readMinutes: 3,
  },
  {
    id: 'note-003',
    title: 'Practical contract testing for client teams',
    summary:
      'Even client-only teams can reduce integration surprises by validating expected payload shapes early.',
    body: `Contract testing is not only for backend services. Client teams can define expected interfaces and validate assumptions before integration windows.\n\nStart with a few high-risk endpoints and model the shape in TypeScript. Use sample fixtures reviewed by both sides.\n\nThe goal is not perfect parity with production at all times, but early detection of breaking changes when they are still cheap to fix.`,
    topic: 'backend',
    publishedAt: '2025-12-06',
    readMinutes: 5,
  },
  {
    id: 'note-004',
    title: 'Accessibility bug triage that scales',
    summary:
      'A repeatable triage model for a11y issues helps teams ship fixes faster and with less context switching.',
    body: `Accessibility defects should be triaged with the same rigor as functional bugs.\n\nClassify by impact, affected assistive technology, and journey stage. Pair reproduction steps with expected semantic behavior, not only visual screenshots.\n\nDuring planning, reserve dedicated capacity for a11y fixes rather than treating them as ad hoc cleanup tasks.`,
    topic: 'qa',
    publishedAt: '2026-03-12',
    readMinutes: 4,
  },
  {
    id: 'note-005',
    title: 'When to split UI state into focused hooks',
    summary:
      'Separating state by behavior boundaries improves readability and makes effects easier to reason about.',
    body: `Large components fail when state ownership is unclear. Split state when a behavior has independent lifecycle and side effects.\n\nFor example, visibility tracking and filtering should not be coupled in one reducer by default. Keep hooks small and typed, and expose only what the UI needs.`,
    topic: 'frontend',
    publishedAt: '2026-04-01',
    readMinutes: 3,
  },
  {
    id: 'note-006',
    title: 'Reducing false confidence in manual QA',
    summary:
      'Manual checks are useful, but they need structure to avoid optimistic passes and hidden blind spots.',
    body: `Manual QA tends to miss issues when checks are broad and unstructured. Use scenario-based scripts tied to critical user outcomes.\n\nDocument exactly what was validated, with browser, viewport, keyboard path, and assistive tech context where relevant.`,
    topic: 'qa',
    publishedAt: '2026-03-24',
    readMinutes: 4,
  },
  {
    id: 'note-007',
    title: 'Keyboard-first acceptance criteria for UI stories',
    summary:
      'Define keyboard flows in story acceptance criteria so accessibility does not become a post-release patch.',
    body: `Teams often assume keyboard support is implicit. It is safer to list expected tab order, focus behavior, and escape shortcuts in every interactive story.\n\nWhen a story mentions overlays or menus, include focus return expectations as part of done criteria.`,
    topic: 'process',
    publishedAt: '2026-02-20',
    readMinutes: 3,
  },
  {
    id: 'note-008',
    title: 'Client-side schema guards for safer rendering',
    summary:
      'Small runtime guards can prevent invalid data shapes from causing broken or inaccessible UI output.',
    body: `TypeScript checks compile-time assumptions, but runtime data can still violate contracts.\n\nUse narrow guards at feature boundaries to normalize missing fields before rendering. This avoids broken headings, unlabeled controls, and unstable layouts.`,
    topic: 'backend',
    publishedAt: '2026-01-07',
    readMinutes: 5,
  },
  {
    id: 'note-009',
    title: 'Designing useful empty states for filtered lists',
    summary:
      'Empty states should explain what happened and how to recover, not just state that no data exists.',
    body: `When filtering removes all items, users need quick recovery actions.\n\nPair concise explanations with obvious next steps like clearing query or removing strict filters. Avoid ambiguous language like “Nothing here” without guidance.`,
    topic: 'frontend',
    publishedAt: '2026-03-28',
    readMinutes: 3,
  },
  {
    id: 'note-010',
    title: 'Regression hunts after dependency upgrades',
    summary:
      'A focused matrix can help teams catch upgrade regressions earlier than broad exploratory passes.',
    body: `After dependency bumps, validate highest-risk journeys first: navigation, forms, and overlays.\n\nTrack regressions by capability class so repeated issues become explicit upgrade checklists for future releases.`,
    topic: 'qa',
    publishedAt: '2025-11-30',
    readMinutes: 4,
  },
  {
    id: 'note-011',
    title: 'Semantic HTML patterns for dense dashboards',
    summary:
      'Dashboards can remain semantic and screen-reader friendly even when visual density is high.',
    body: `Use headings to reflect information hierarchy and avoid flattening everything into generic div containers.\n\nFor metric groups, prefer lists and descriptions when relationships matter. Avoid relying only on visual spacing cues.`,
    topic: 'frontend',
    publishedAt: '2026-02-11',
    readMinutes: 4,
  },
  {
    id: 'note-012',
    title: 'Release notes that help support teams',
    summary:
      'Internal release notes should map technical changes to user-visible behavior and expected edge cases.',
    body: `Support teams need quick understanding of what changed and what might fail.\n\nWrite release notes with concrete user scenarios, known limitations, and rollback signals. This reduces escalation noise after deploys.`,
    topic: 'process',
    publishedAt: '2026-04-10',
    readMinutes: 3,
  },
  {
    id: 'note-013',
    title: 'Testing scroll-triggered UI without flakiness',
    summary:
      'Scroll and observer behaviors need deterministic timing and thresholds to be testable.',
    body: `Observer-based UI can be flaky if thresholds and timing are implicit.\n\nMake visibility thresholds explicit and centralize dwell durations in typed config so tests can mock time safely and consistently.`,
    topic: 'qa',
    publishedAt: '2026-01-29',
    readMinutes: 4,
  },
  {
    id: 'note-014',
    title: 'Progressive enhancement for search fields',
    summary:
      'Search UX should remain understandable when JavaScript timing or state updates lag behind typing speed.',
    body: `Use plain input semantics first, then layer enhancements like debounced filtering and token highlights.\n\nKeep accessible names and clear placeholders so the baseline experience stays predictable for all users.`,
    topic: 'frontend',
    publishedAt: '2026-03-03',
    readMinutes: 3,
  },
  {
    id: 'note-015',
    title: 'API consumer checklists for breaking-change readiness',
    summary:
      'Before consuming new versions, validate endpoint assumptions with a simple pre-integration checklist.',
    body: `Identify must-have fields, nullable behavior, and ordering guarantees ahead of integration.\n\nA pre-checklist reduces rushed fixes when backend changes appear close to release windows.`,
    topic: 'backend',
    publishedAt: '2026-02-26',
    readMinutes: 4,
  },
  {
    id: 'note-016',
    title: 'Choosing between modal and inline detail views',
    summary:
      'The best detail pattern depends on task interruption cost and keyboard-flow complexity.',
    body: `Use modals when quick detail lookup should not lose page context.\n\nIf users must compare many records side by side, inline expansion may outperform modal patterns. Either way, define clear focus behavior.`,
    topic: 'process',
    publishedAt: '2026-04-14',
    readMinutes: 3,
  },
  {
    id: 'note-017',
    title: 'Build pipeline smoke tests that pay off',
    summary:
      'A compact smoke suite catches frequent breakages without slowing every pull request.',
    body: `Smoke tests should target core rendering, main navigation paths, and one critical interaction flow.\n\nKeep the suite deterministic and fast so teams trust failures and do not bypass checks during pressure moments.`,
    topic: 'qa',
    publishedAt: '2026-01-15',
    readMinutes: 4,
  },
  {
    id: 'note-018',
    title: 'Refactoring with stable interfaces first',
    summary:
      'When restructuring code, preserve external interfaces early to reduce merge friction and rollout risk.',
    body: `Begin with interface boundaries: component props, hook return shapes, and utility contracts.\n\nOnce boundaries are stable, internal refactors become safer and easier to review in isolated commits.`,
    topic: 'backend',
    publishedAt: '2026-03-19',
    readMinutes: 5,
  },
  {
    id: 'note-019',
    title: 'Accessible status chips for dynamic content',
    summary:
      'Visual status chips should also expose meaningful text for screen-reader users.',
    body: `Status indicators are often color-only, which is fragile.\n\nPair color with explicit labels and provide text alternatives so state remains understandable in all contexts.`,
    topic: 'frontend',
    publishedAt: '2026-02-08',
    readMinutes: 3,
  },
  {
    id: 'note-020',
    title: 'Pre-merge review heuristics for interaction bugs',
    summary:
      'Targeted review heuristics can catch modal, focus, and observer bugs before they hit QA.',
    body: `Interaction bugs often hide in state transitions.\n\nDuring review, check focus entry/exit, escape paths, and observer reset behavior explicitly. A short heuristic list improves consistency across reviewers.`,
    topic: 'process',
    publishedAt: '2026-04-21',
    readMinutes: 4,
  },
]
