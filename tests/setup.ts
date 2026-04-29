import '@testing-library/jest-dom/vitest'

import { afterEach, beforeEach, vi } from 'vitest'

import {
  MockIntersectionObserver,
  resetIntersectionObserverMock,
} from './mocks/intersectionObserver'

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
})

Object.defineProperty(globalThis, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
})

beforeEach(() => {
  window.localStorage.clear()
  resetIntersectionObserverMock()
})

afterEach(() => {
  vi.restoreAllMocks()
})
