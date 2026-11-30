import { useState, type KeyboardEvent } from 'react'
import { pageCopy } from '../../content/pageCopy'
import type { ResearchItem } from '../../content/types'
import {
  TEXT_EN_BODY,
  TEXT_EN_TITLE,
  TEXT_KO_READ,
  TEXT_MUTED,
  TEXT_VENUE,
} from '../../styles/textClasses'
import { BTN_OUTLINE, PANEL } from '../../styles/swissClasses'
import { ExternalLink } from '../ui/ExternalLink'
import { ProseLines } from '../ui/ProseLines'
import { StatusBadges } from '../ui/StatusBadges'

const POSITION_WIDTH = 2

const ENTER_CLASS = {
  next: 'carousel-enter-next',
  prev: 'carousel-enter-prev',
  none: '',
} as const

type Direction = keyof typeof ENTER_CLASS

type CarouselState = {
  index: number
  direction: Direction
}

const STEP_BY_KEY: Partial<Record<string, number>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
}

type FeaturedResearchProps = {
  items: ResearchItem[]
}

function wrapIndex(index: number, length: number) {
  return (index + length) % length
}

function formatPosition(position: number) {
  return String(position).padStart(POSITION_WIDTH, '0')
}

function positionLabel(index: number, total: number) {
  return `${formatPosition(index + 1)} / ${formatPosition(total)}`
}

function useCarousel(total: number) {
  const [state, setState] = useState<CarouselState>({ index: 0, direction: 'none' })

  function step(delta: number) {
    setState((current) => ({
      index: wrapIndex(current.index + delta, total),
      direction: delta > 0 ? 'next' : 'prev',
    }))
  }

  function goTo(target: number) {
    setState((current) => {
      if (target === current.index) {
        return current
      }
      return { index: target, direction: target > current.index ? 'next' : 'prev' }
    })
  }

  return { ...state, step, goTo }
}

type SegmentsProps = {
  total: number
  activeIndex: number
  onSelect: (index: number) => void
}

function ProgressSegments({ total, activeIndex, onSelect }: SegmentsProps) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }, (_, segment) => {
        const isActive = segment === activeIndex
        const fill = isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-[0.4]'
        return (
          <button
            key={segment}
            type="button"
            className="group cursor-pointer py-2"
            aria-label={positionLabel(segment, total)}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => onSelect(segment)}
          >
            <span className="block h-0.5 w-8 bg-ink/20 md:w-10">
              <span
                className={`block h-full origin-left bg-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${fill}`}
              />
            </span>
          </button>
        )
      })}
    </div>
  )
}

type ControlsProps = {
  index: number
  total: number
  onStep: (delta: number) => void
  onSelect: (index: number) => void
}

function CarouselControls({ index, total, onStep, onSelect }: ControlsProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <p className={`${TEXT_MUTED} tabular-nums`}>{positionLabel(index, total)}</p>
        <ProgressSegments total={total} activeIndex={index} onSelect={onSelect} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={BTN_OUTLINE} onClick={() => onStep(-1)}>
          {pageCopy.research.previousLabel}
        </button>
        <button type="button" className={BTN_OUTLINE} onClick={() => onStep(1)}>
          {pageCopy.research.nextLabel}
        </button>
      </div>
    </div>
  )
}

function FeaturedArticle({ item, direction }: { item: ResearchItem; direction: Direction }) {
  return (
    <article className={`w-full min-w-0 ${ENTER_CLASS[direction]}`}>
      <StatusBadges item={item} />
      <h3 lang="en" className={`mt-4 text-lg md:text-xl ${TEXT_EN_TITLE}`}>
        {item.title}
      </h3>
      <p lang="en" className={`mt-3 ${TEXT_EN_BODY}`}>
        {item.authors}
      </p>
      <p lang="en" className={`mt-2 ${TEXT_VENUE}`}>
        {item.venue} · {item.year}
      </p>
      {item.summary ? <ProseLines text={item.summary} className={`mt-6 ${TEXT_KO_READ}`} /> : null}
      {item.links.length > 0 ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {item.links.map((link) => (
            <ExternalLink key={link.href} link={link} />
          ))}
        </div>
      ) : null}
    </article>
  )
}

export function FeaturedResearch({ items }: FeaturedResearchProps) {
  const carousel = useCarousel(items.length)
  const item = items[carousel.index]

  if (!item) {
    return null
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = STEP_BY_KEY[event.key]
    if (!delta) {
      return
    }
    event.preventDefault()
    carousel.step(delta)
  }

  return (
    <div className={PANEL} onKeyDown={handleKeyDown}>
      <CarouselControls
        index={carousel.index}
        total={items.length}
        onStep={carousel.step}
        onSelect={carousel.goTo}
      />
      <div className="mt-6" aria-live="polite">
        <FeaturedArticle key={item.id} item={item} direction={carousel.direction} />
      </div>
    </div>
  )
}
