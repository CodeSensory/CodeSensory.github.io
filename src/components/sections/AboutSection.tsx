import { pageCopy } from '../../content/pageCopy'
import { SECTION_READ } from '../layout/sectionShell'
import { ProseLines } from '../ui/ProseLines'
import { SectionMark } from '../ui/SectionMark'
import { PAGE_TITLE, TEXT_KO_BODY, TEXT_KO_READ } from '../../styles/textClasses'

const SUBHEAD = 'font-sans text-lg font-bold normal-case tracking-tight text-ink'
const ABOUT_CHIP =
  'border border-ink bg-paper-elevated px-3 py-1.5 font-sans text-sm font-medium leading-snug text-ink'
const STEP_INDEX = 'w-8 shrink-0 pt-1 font-sans text-sm font-semibold tabular-nums text-accent'

function IntroParagraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className={`mt-8 space-y-6 ${TEXT_KO_READ}`}>
      {paragraphs.map((paragraph) => (
        <div key={paragraph.slice(0, 24)} data-reveal className="text-pretty">
          <ProseLines text={paragraph} />
        </div>
      ))}
    </div>
  )
}

function KeywordList({ keywords }: { keywords: string[] }) {
  return (
    <ul data-reveal className="mt-4 flex flex-wrap gap-2.5">
      {keywords.map((keyword) => (
        <li key={keyword} lang={keyword.includes(' ') ? 'en' : undefined} className={ABOUT_CHIP}>
          {keyword}
        </li>
      ))}
    </ul>
  )
}

function SkillList({ skills }: { skills: string[] }) {
  return (
    <ul data-reveal className="mt-4 flex flex-wrap gap-2.5">
      {skills.map((skill) => (
        <li key={skill} lang="en" className={ABOUT_CHIP}>
          {skill}
        </li>
      ))}
    </ul>
  )
}

function MethodList({ steps }: { steps: string[] }) {
  return (
    <ol className="mt-6 space-y-8 border-l border-ink pl-5">
      {steps.map((step, stepIndex) => (
        <li key={step.slice(0, 20)} data-reveal className="flex gap-4">
          <span className={STEP_INDEX}>{String(stepIndex + 1).padStart(2, '0')}</span>
          <p className={`min-w-0 flex-1 text-pretty ${TEXT_KO_BODY}`}>{step}</p>
        </li>
      ))}
    </ol>
  )
}

export function AboutSection() {
  const { about } = pageCopy

  return (
    <section id="about" className={SECTION_READ}>
      <SectionMark as="h1" title={about.sectionTitle} className={PAGE_TITLE} drawsOnEnter />
      <IntroParagraphs paragraphs={about.paragraphs} />
      <div className="mt-14">
        <h3 className={SUBHEAD}>{about.keywordsTitle}</h3>
        <KeywordList keywords={about.keywords} />
      </div>
      <div className="mt-10">
        <h3 lang="en" className={SUBHEAD}>{about.skillsTitle}</h3>
        <SkillList skills={about.skills} />
      </div>
      <div className="mt-14">
        <h3 lang="en" className={SUBHEAD}>{about.methodsTitle}</h3>
        <MethodList steps={about.howIResearch} />
      </div>
    </section>
  )
}
