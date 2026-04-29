interface ObserverEntryInit {
  target: Element
  intersectionRatio: number
  isIntersecting?: boolean
}

export class MockIntersectionObserver implements IntersectionObserver {
  static instances: MockIntersectionObserver[] = []

  readonly root: Element | Document | null = null
  readonly rootMargin = '0px'
  readonly thresholds: ReadonlyArray<number>

  private readonly callback: IntersectionObserverCallback
  private readonly observed = new Set<Element>()

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback

    if (Array.isArray(options?.threshold)) {
      this.thresholds = options.threshold
    } else if (typeof options?.threshold === 'number') {
      this.thresholds = [options.threshold]
    } else {
      this.thresholds = [0]
    }

    MockIntersectionObserver.instances.push(this)
  }

  observe = (target: Element): void => {
    this.observed.add(target)
  }

  unobserve = (target: Element): void => {
    this.observed.delete(target)
  }

  disconnect = (): void => {
    this.observed.clear()
  }

  takeRecords = (): IntersectionObserverEntry[] => {
    return []
  }

  hasTarget(target: Element): boolean {
    return this.observed.has(target)
  }

  emit(entry: ObserverEntryInit): void {
    if (!this.observed.has(entry.target)) {
      return
    }

    const event = {
      target: entry.target,
      isIntersecting: entry.isIntersecting ?? entry.intersectionRatio > 0,
      intersectionRatio: entry.intersectionRatio,
      boundingClientRect: entry.target.getBoundingClientRect(),
      intersectionRect: entry.target.getBoundingClientRect(),
      rootBounds: null,
      time: Date.now(),
    } as IntersectionObserverEntry

    this.callback([event], this)
  }
}

export const triggerIntersection = (
  target: Element,
  intersectionRatio: number,
  isIntersecting?: boolean,
): void => {
  MockIntersectionObserver.instances.forEach((instance) => {
    instance.emit({ target, intersectionRatio, isIntersecting })
  })
}

export const resetIntersectionObserverMock = (): void => {
  MockIntersectionObserver.instances.splice(0, MockIntersectionObserver.instances.length)
}
