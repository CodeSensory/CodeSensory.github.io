import { pageCopy } from '../content/pageCopy'
import { getListedPublications } from '../content/researchCatalog'
import { PageHeading } from '../components/layout/PageHeading'
import { SECTION_SHELL } from '../components/layout/sectionShell'
import { PublicationList } from '../components/research/PublicationList'

export function PublicationsPage() {
  const { publications: copy } = pageCopy
  const listed = getListedPublications()

  return (
    <>
      <PageHeading title={copy.title} lead={copy.lead} />
      <div className={`${SECTION_SHELL} pt-0`}>
        <PublicationList items={listed} />
      </div>
    </>
  )
}
