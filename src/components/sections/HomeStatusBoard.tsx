import type { HomeMetricCopy } from '../../content/parsePageCopy'

/** 문구 원본에서 `- `로 시작하는 줄은 목록 항목이다. */
const LIST_LINE = /^-\s+/

/** 항목이 모두 이 길이 이하이면(학술지 약칭 등) 한 줄에 칩으로 늘어놓는다. */
const COMPACT_ITEM_MAX_LENGTH = 12

/** 넓은 화면은 네 장을 가로로, 중간 폭은 두 장씩, 좁은 화면은 한 장씩 쌓는다. */
const CARD_GRID = 'mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-20'

const CARD = 'flex flex-col border border-ink bg-paper-elevated p-5'

const LABEL =
  'border-b border-ink/15 pb-3 font-sans text-xs font-semibold tracking-[0.02em] text-ink/70'

const VALUE_TEXT =
  'whitespace-pre-line break-keep font-sans text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink'

const CHIP =
  'border border-ink bg-paper px-2.5 py-0.5 font-sans text-xs font-semibold tracking-[0.04em] text-ink'

type MetricValue = { kind: 'text'; text: string } | { kind: 'list'; items: string[] }

function parseMetricValue(value: string): MetricValue {
  const lines = value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const isList = lines.length > 0 && lines.every((line) => LIST_LINE.test(line))
  if (!isList) {
    return { kind: 'text', text: lines.join('\n') }
  }
  return { kind: 'list', items: lines.map((line) => line.replace(LIST_LINE, '')) }
}

function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className={CHIP}>
          {item}
        </li>
      ))}
    </ul>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 bg-rule" />
          <span className={VALUE_TEXT}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function MetricValueView({ value }: { value: string }) {
  const parsed = parseMetricValue(value)
  if (parsed.kind === 'text') {
    return <p className={VALUE_TEXT}>{parsed.text}</p>
  }
  const isCompact = parsed.items.every((item) => item.length <= COMPACT_ITEM_MAX_LENGTH)
  return isCompact ? <ChipList items={parsed.items} /> : <BulletList items={parsed.items} />
}

/** 홈 하단의 현재 상태(소속·진행 중인 연구·심사·다음 주제). 항목마다 카드 한 장으로, 차례로 떠오른다. */
export function HomeStatusBoard({ metrics }: { metrics: HomeMetricCopy[] }) {
  return (
    <dl className={CARD_GRID}>
      {metrics.map((metric) => (
        <div key={metric.label} data-reveal className={CARD}>
          <dt className={LABEL}>{metric.label}</dt>
          <dd className="mt-4 min-w-0">
            <MetricValueView value={metric.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
