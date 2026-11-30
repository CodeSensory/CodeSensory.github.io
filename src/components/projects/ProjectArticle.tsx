import type { ProjectBlock } from '../../content/types'
import { TEXT_KO_READ } from '../../styles/textClasses'

const ARTICLE = 'mt-8 flex flex-col gap-6'

/** 하이라이트 각 절의 머리. 위에 검은 선을 그어 절이 바뀌는 자리를 분명히 한다. */
const ARTICLE_HEADING =
  'mt-8 break-keep border-t border-ink pt-8 font-sans text-xl font-bold text-ink first:mt-0 first:border-t-0 first:pt-0 md:text-2xl'
const TABLE_WRAP = 'overflow-x-auto border border-ink'
const TABLE = 'w-full min-w-[36rem] border-collapse text-left text-sm text-ink'
const FIGURE_IMAGE = 'h-auto w-full border border-ink bg-paper-elevated'
const CAPTION = 'mt-2 break-keep text-sm leading-relaxed text-ink/75'

function EmphasisText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  return parts.map((part, index) => {
    const isEmphasis = part.startsWith('*') && part.endsWith('*')
    if (!isEmphasis) {
      return <span key={index}>{part}</span>
    }
    return <em key={index}>{part.slice(1, -1)}</em>
  })
}

function ArticleTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className={TABLE_WRAP}>
      <table className={TABLE}>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} className="border-b border-ink px-3 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`} className="border-t border-ink/20 px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ArticleFigure({ block }: { block: Extract<ProjectBlock, { kind: 'figure' }> }) {
  return (
    <figure data-reveal="figure">
      <img src={block.src} alt={block.alt} className={FIGURE_IMAGE} />
      {block.caption ? <figcaption className={CAPTION}>{block.caption}</figcaption> : null}
    </figure>
  )
}

function ArticleBlock({ block }: { block: ProjectBlock }) {
  if (block.kind === 'heading') {
    return <h2 className={ARTICLE_HEADING}>{block.text}</h2>
  }
  if (block.kind === 'figure') {
    return <ArticleFigure block={block} />
  }
  if (block.kind === 'table') {
    return <ArticleTable headers={block.headers} rows={block.rows} />
  }
  return (
    <p className={TEXT_KO_READ}>
      <EmphasisText text={block.text} />
    </p>
  )
}

export function ProjectFigureList({ blocks }: { blocks: ProjectBlock[] }) {
  const figures = blocks.filter((block) => block.kind === 'figure')
  if (figures.length === 0) {
    return null
  }
  return (
    <div className="mt-10 flex flex-col gap-8">
      {figures.map((block) =>
        block.kind === 'figure' ? <ArticleFigure key={block.src} block={block} /> : null,
      )}
    </div>
  )
}

export function ProjectArticle({ blocks }: { blocks: ProjectBlock[] }) {
  return (
    <div className={ARTICLE}>
      {blocks.map((block, index) => (
        <ArticleBlock key={index} block={block} />
      ))}
    </div>
  )
}
