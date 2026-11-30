import { pageCopy } from '../content/pageCopy'
import { getFeaturedResearchItems } from '../content/researchCatalog'
import { PageHeading } from '../components/layout/PageHeading'
import { SECTION_SHELL } from '../components/layout/sectionShell'
import { FeaturedResearch } from '../components/research/FeaturedResearch'
import { TEXT_KO_BODY } from '../styles/textClasses'

export function ResearchPage() {
  const { research } = pageCopy
  const featured = getFeaturedResearchItems()

  return (
    <>
      <PageHeading title={research.title} lead={research.lead} />
      <div className={`${SECTION_SHELL} pt-0`}>
        <FeaturedResearch items={featured} />
        <h2 className="mt-20 font-sans text-xl font-bold tracking-tight text-ink">
          {research.methodsTitle}
        </h2>
        <ol className="mt-6 space-y-6 border-l border-ink pl-5">
          {research.howIResearch.map((step, stepIndex) => (
            <li key={step.slice(0, 16)} data-reveal className="flex gap-4">
              <span className="w-8 shrink-0 pt-1 font-sans text-sm font-semibold tabular-nums text-accent">
                {String(stepIndex + 1).padStart(2, '0')}
              </span>
              <p className={`min-w-0 flex-1 ${TEXT_KO_BODY}`}>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
