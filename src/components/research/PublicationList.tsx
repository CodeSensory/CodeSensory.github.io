import { Link } from 'react-router-dom'
import type { ResearchItem } from '../../content/types'
import {
  TEXT_EN_BODY,
  TEXT_EN_TITLE,
  TEXT_KO_BODY,
  TEXT_MUTED,
  TEXT_VENUE,
} from '../../styles/textClasses'
import { LINK_ACCENT } from '../../styles/swissClasses'
import { StatusBadges } from '../ui/StatusBadges'
import { ContributionLine } from './ContributionLine'
import { FieldMark } from './FieldMark'

type PublicationListProps = {
  items: ResearchItem[]
}

const TITLE_CLASS = `mt-3 whitespace-pre-line text-lg md:text-xl ${TEXT_EN_TITLE}`

function statusNote(summary: string): string {
  return summary.split('\n\n').pop()?.trim() ?? ''
}

function PublicationHead({ item }: { item: ResearchItem }) {
  return (
    <div>
      <FieldMark field={item.field} note={item.fieldNote} />
      <div className={`${item.field ? 'mt-3' : ''} flex flex-wrap items-center gap-3`}>
        <span className={TEXT_MUTED}>{item.year}</span>
        <StatusBadges item={item} />
      </div>
    </div>
  )
}

function PublicationEntry({ item }: { item: ResearchItem }) {
  const note = statusNote(item.summary)
  return (
    <li data-reveal className="py-8">
      <PublicationHead item={item} />
      <h3 lang="en" className={TITLE_CLASS}>
        <Link to={`/publications/${item.id}`} className={LINK_ACCENT}>
          {item.title}
        </Link>
      </h3>
      <ContributionLine text={item.contribution} />
      <p lang="en" className={`mt-2 ${TEXT_EN_BODY}`}>
        {item.authors}
      </p>
      <p lang="en" className={`mt-1 ${TEXT_VENUE}`}>
        {item.venue}
      </p>
      {note ? <p className={`mt-4 ${TEXT_KO_BODY} text-sm`}>{note}</p> : null}
    </li>
  )
}

export function PublicationList({ items }: PublicationListProps) {
  return (
    <ul className="mt-8 divide-y divide-ink border-t border-ink">
      {items.map((item) => (
        <PublicationEntry key={item.id} item={item} />
      ))}
    </ul>
  )
}
