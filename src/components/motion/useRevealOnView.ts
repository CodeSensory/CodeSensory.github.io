import { useEffect, type RefObject } from 'react'

const REVEAL_ROOT_MARGIN = '0px 0px -8% 0px'
const STAGGER_STEP_MS = 60
const MAX_STAGGER_STEPS = 5

function byScreenPosition(a: IntersectionObserverEntry, b: IntersectionObserverEntry) {
  const rowGap = a.boundingClientRect.top - b.boundingClientRect.top
  return rowGap !== 0 ? rowGap : a.boundingClientRect.left - b.boundingClientRect.left
}

/** 한 번에 화면에 들어온 묶음 안에서만 순서를 매겨, 늦게 스크롤한 요소가 오래 기다리지 않게 한다. */
function revealBatch(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
  const visible = entries.filter((entry) => entry.isIntersecting).sort(byScreenPosition)
  visible.forEach((entry, order) => {
    const node = entry.target as HTMLElement
    const delayMs = Math.min(order, MAX_STAGGER_STEPS) * STAGGER_STEP_MS
    node.style.setProperty('--reveal-delay', `${delayMs}ms`)
    node.classList.add('is-shown')
    observer.unobserve(node)
  })
}

function showAll(nodes: HTMLElement[]) {
  for (const node of nodes) {
    node.classList.add('is-shown')
  }
}

function canAnimateReveal() {
  if (typeof IntersectionObserver === 'undefined') {
    return false
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** `routeKey`가 바뀌면 새 페이지의 `[data-reveal]` 요소를 다시 찾는다. */
export function useRevealOnView(rootRef: RefObject<HTMLElement | null>, routeKey = '') {
  useEffect(() => {
    const root = rootRef.current
    if (!root) {
      return
    }
    const nodes = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
    if (!canAnimateReveal()) {
      showAll(nodes)
      return
    }
    const observer = new IntersectionObserver((entries) => revealBatch(entries, observer), {
      rootMargin: REVEAL_ROOT_MARGIN,
    })
    for (const node of nodes) {
      observer.observe(node)
    }
    return () => observer.disconnect()
  }, [rootRef, routeKey])
}
