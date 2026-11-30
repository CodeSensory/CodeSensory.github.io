import { useState } from 'react'
import { Link } from 'react-router-dom'
import { groupProjects } from '../../content/projectCatalog'
import { pageCopy } from '../../content/pageCopy'
import type { ProjectItem } from '../../content/types'
import { BTN_OUTLINE, TAG_CHIP_EN } from '../../styles/swissClasses'
import { TEXT_KO_BODY, TEXT_MUTED } from '../../styles/textClasses'

const INDEX_WIDTH = 2

const GROUP_GAP = 'flex flex-col gap-16'

const ROW_LIST = 'mt-6 flex flex-col gap-3'

const ROW_BUTTON =
  'group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 px-5 py-5 text-left transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] md:gap-8 md:px-8 md:py-6'

const ROW_CLOSED = 'hover:bg-ink'

const ROW_OPEN = 'bg-ink'

const ROW_SHELL = 'border border-ink bg-paper-elevated'

type ToggleProject = (id: string) => void

function formatProjectIndex(index: number): string {
  return String(index + 1).padStart(INDEX_WIDTH, '0')
}

function projectTopic(summary: string): string {
  return summary.split('\n')[0]?.trim() ?? ''
}

function tone(isOpen: boolean, openClass: string, closedClass: string): string {
  return isOpen ? openClass : closedClass
}

function FoldMark({ isOpen }: { isOpen: boolean }) {
  const color = tone(isOpen, 'text-paper-elevated', 'text-ink/45 group-hover:text-paper-elevated')
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''} ${color}`}
    >
      <path d="M6 3.5 11 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function StackChips({ stack }: { stack: string[] }) {
  if (stack.length === 0) {
    return null
  }
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech} className={TAG_CHIP_EN}>
          {tech}
        </li>
      ))}
    </ul>
  )
}

function ProjectFold({ item, isOpen }: { item: ProjectItem; isOpen: boolean }) {
  const meta = [item.period, item.role].filter(Boolean).join(' · ')
  return (
    <div className="project-fold" data-open={isOpen || undefined} aria-hidden={!isOpen}>
      <div className="project-fold-inner" inert={isOpen ? undefined : true}>
        <div className="project-fold-body border-t border-ink px-5 py-6 md:px-8 md:py-7">
          <h3 className="break-keep font-sans text-xl font-bold text-ink md:text-2xl">{item.title}</h3>
          {meta ? <p className={`mt-2 ${TEXT_MUTED}`}>{meta}</p> : null}
          <p className={`mt-4 ${TEXT_KO_BODY}`}>{item.summary}</p>
          <StackChips stack={item.stack} />
          <Link to={`/projects/${item.id}`} className={`${BTN_OUTLINE} mt-6 inline-block`}>
            {pageCopy.projects.detailLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}

type RowProps = {
  item: ProjectItem
  index: number
  isOpen: boolean
  onToggle: ToggleProject
}

function ProjectRowButton({ item, index, isOpen, onToggle }: RowProps) {
  const indexColor = tone(isOpen, 'text-paper-elevated/70', 'text-ink/55 group-hover:text-paper-elevated/70')
  const titleColor = tone(isOpen, 'text-paper-elevated', 'text-ink group-hover:text-paper-elevated')
  const topicColor = tone(isOpen, 'text-paper-elevated/80', 'text-ink/70 group-hover:text-paper-elevated/80')
  return (
    <button
      type="button"
      className={`${ROW_BUTTON} ${isOpen ? ROW_OPEN : ROW_CLOSED}`}
      aria-expanded={isOpen}
      onClick={() => onToggle(item.id)}
    >
      <span className={`font-sans text-xs tracking-[0.14em] ${indexColor}`}>
        {formatProjectIndex(index)}
      </span>
      <span className="min-w-0">
        <span className={`block break-keep font-sans text-lg font-bold leading-snug md:text-xl ${titleColor}`}>
          {item.title}
        </span>
        <span className={`mt-1 block min-w-0 break-keep text-sm leading-relaxed [overflow-wrap:break-word] ${topicColor}`}>
          {projectTopic(item.summary)}
        </span>
      </span>
      <FoldMark isOpen={isOpen} />
    </button>
  )
}

function ProjectRow({ item, index, isOpen, onToggle }: RowProps) {
  return (
    <li data-reveal className={ROW_SHELL}>
      <ProjectRowButton item={item} index={index} isOpen={isOpen} onToggle={onToggle} />
      <ProjectFold item={item} isOpen={isOpen} />
    </li>
  )
}

function ProjectGroupSection({
  title,
  items,
  openId,
  onToggle,
}: {
  title: string
  items: ProjectItem[]
  openId: string | null
  onToggle: ToggleProject
}) {
  return (
    <section>
      <h2 className="border-b border-ink pb-3 font-sans text-xl font-bold text-ink">{title}</h2>
      <ul className={ROW_LIST}>
        {items.map((item, index) => (
          <ProjectRow
            key={item.id}
            item={item}
            index={index}
            isOpen={openId === item.id}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </section>
  )
}

export function ProjectList({ items }: { items: ProjectItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const groups = groupProjects(items)

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <div className={GROUP_GAP}>
      {groups.map((group) => (
        <ProjectGroupSection
          key={group.title}
          title={group.title}
          items={group.items}
          openId={openId}
          onToggle={handleToggle}
        />
      ))}
    </div>
  )
}
