import { Link } from 'react-router-dom'
import { ProjectFigureList } from './ProjectArticle'
import { pageCopy } from '../../content/pageCopy'
import type { ProjectHighlight, ProjectItem } from '../../content/types'
import { BTN_OUTLINE, TAG_CHIP_EN } from '../../styles/swissClasses'
import { TEXT_KO_BODY, TEXT_KO_READ, TEXT_MUTED } from '../../styles/textClasses'
import { ExternalLink } from '../ui/ExternalLink'
import { ProseLines } from '../ui/ProseLines'

const INDEX_WIDTH = 2

const HIGHLIGHT_ROW = 'grid gap-3 py-6 md:grid-cols-12 md:gap-8'

function ProjectStack({ stack }: { stack: string[] }) {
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

function HighlightRow({ highlight, index }: { highlight: ProjectHighlight; index: number }) {
  const label = `${String(index + 1).padStart(INDEX_WIDTH, '0')} · ${pageCopy.projects.featureLabel}`
  return (
    <li data-reveal className={HIGHLIGHT_ROW}>
      <div className="md:col-span-5">
        <p className={TEXT_MUTED}>{label}</p>
        <p className="mt-2 break-keep font-sans text-base font-semibold leading-snug text-ink">
          {highlight.feature}
        </p>
      </div>
      <div className="md:col-span-7">
        <p className={TEXT_MUTED}>{pageCopy.projects.implementationLabel}</p>
        <p className={`mt-2 ${TEXT_KO_BODY}`}>{highlight.implementation}</p>
      </div>
    </li>
  )
}

function ProjectMeta({ item }: { item: ProjectItem }) {
  const parts = [item.period, item.role].filter(Boolean)
  if (parts.length === 0) {
    return null
  }
  return <p className={`mt-3 ${TEXT_MUTED}`}>{parts.join(' · ')}</p>
}

function StructuredBody({ item }: { item: ProjectItem }) {
  return (
    <>
      <ProseLines text={item.summary} className={`mt-6 ${TEXT_KO_READ}`} />
      <ProjectStack stack={item.stack} />
      <ol className="mt-8 divide-y divide-ink border-t border-ink">
        {item.highlights.map((highlight, index) => (
          <HighlightRow key={highlight.feature} highlight={highlight} index={index} />
        ))}
      </ol>
    </>
  )
}

function ProjectActions({ item }: { item: ProjectItem }) {
  const hasArticle = (item.article?.length ?? 0) > 0
  if (item.links.length === 0 && !hasArticle) {
    return null
  }
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {item.links.map((link) => (
        <ExternalLink key={link.href} link={link} />
      ))}
      {hasArticle ? (
        <Link to={`/projects/${item.id}/highlight`} className={BTN_OUTLINE}>
          {pageCopy.projects.highlightLabel}
        </Link>
      ) : null}
    </div>
  )
}

export function ProjectDetail({ item }: { item: ProjectItem }) {
  const article = item.article ?? []
  return (
    <article className="w-full min-w-0">
      <h1 className="text-3xl font-bold text-ink md:text-4xl">{item.title}</h1>
      <ProjectMeta item={item} />
      <StructuredBody item={item} />
      <ProjectActions item={item} />
      <ProjectFigureList blocks={article} />
    </article>
  )
}
