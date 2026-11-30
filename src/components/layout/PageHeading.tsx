import type { ReactNode } from 'react'
import { SECTION_HEAD } from './sectionShell'
import { SectionMark } from '../ui/SectionMark'
import { PAGE_TITLE, TEXT_KO_BODY } from '../../styles/textClasses'

type PageHeadingProps = {
  title: string
  lead?: string
  children?: ReactNode
}

export function PageHeading({ title, lead, children }: PageHeadingProps) {
  return (
    <div className={SECTION_HEAD}>
      <SectionMark as="h1" title={title} className={PAGE_TITLE} drawsOnEnter />
      {lead ? <p className={`mt-6 ${TEXT_KO_BODY} text-lg`}>{lead}</p> : null}
      {children}
    </div>
  )
}
