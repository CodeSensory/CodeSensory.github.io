import type { ProjectBlock } from './types'

const H2 = /^## (.+)$/
const IMAGE = /^!\[([^\]]*)\]\((?:A_figure\/)?([^)]+)\)$/
const CAPTION_PREFIX = '[Figure'

type FigureMap = Record<string, string>

type RawChunk =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; lines: string[] }
  | { kind: 'image'; alt: string; fileName: string; caption: string }
  | { kind: 'table'; lines: string[] }

type GroupState = {
  chunks: RawChunk[]
  paragraph: string[]
}

function flushParagraph(state: GroupState) {
  if (state.paragraph.length === 0) {
    return
  }
  state.chunks.push({ kind: 'paragraph', lines: state.paragraph })
  state.paragraph = []
}

function consumeTable(state: GroupState, lines: string[], index: number): number {
  flushParagraph(state)
  const tableLines = [lines[index].trim()]
  let next = index
  while (lines[next + 1]?.trim().startsWith('|')) {
    next += 1
    tableLines.push(lines[next].trim())
  }
  state.chunks.push({ kind: 'table', lines: tableLines })
  return next
}

function captionAfter(lines: string[], index: number): { caption: string; next: number } {
  let next = index + 1
  while (lines[next] !== undefined && lines[next].trim() === '') {
    next += 1
  }
  const candidate = lines[next]?.trim() ?? ''
  if (!candidate.startsWith(CAPTION_PREFIX)) {
    return { caption: '', next: index }
  }
  return { caption: candidate, next }
}

function consumeImage(state: GroupState, lines: string[], index: number): number | null {
  const image = IMAGE.exec(lines[index].trim())
  if (!image) {
    return null
  }
  flushParagraph(state)
  const fileName = image[2].split('/').pop() ?? image[2]
  const caption = captionAfter(lines, index)
  state.chunks.push({
    kind: 'image',
    alt: image[1],
    fileName,
    caption: caption.caption,
  })
  return caption.next
}

function consumeContentLine(state: GroupState, lines: string[], index: number): number {
  const line = lines[index].trim()
  const isTitle = line.startsWith('# ') && !line.startsWith('## ')
  if (!line || isTitle) {
    flushParagraph(state)
    return index
  }
  const heading = H2.exec(line)
  if (heading) {
    flushParagraph(state)
    state.chunks.push({ kind: 'heading', text: heading[1].trim() })
    return index
  }
  if (line.startsWith('|')) {
    return consumeTable(state, lines, index)
  }
  const imageIndex = consumeImage(state, lines, index)
  if (imageIndex !== null) {
    return imageIndex
  }
  state.paragraph.push(line)
  return index
}

function groupHighlightLines(source: string): RawChunk[] {
  const lines = source.split('\n')
  const state: GroupState = { chunks: [], paragraph: [] }
  for (let index = 0; index < lines.length; index += 1) {
    index = consumeContentLine(state, lines, index)
  }
  flushParagraph(state)
  return state.chunks
}

function tableCells(line: string): string[] {
  return line
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function tableBlock(lines: string[]): ProjectBlock {
  const rows = lines.filter((line) => !line.includes('---')).map(tableCells)
  return { kind: 'table', headers: rows[0] ?? [], rows: rows.slice(1) }
}

function figureBlock(chunk: Extract<RawChunk, { kind: 'image' }>, figures: FigureMap): ProjectBlock {
  const src = figures[chunk.fileName]
  if (!src) {
    throw new Error(`프로젝트 그림을 찾지 못했습니다: ${chunk.fileName}`)
  }
  return { kind: 'figure', src, alt: chunk.alt, caption: chunk.caption }
}

function toBlock(chunk: RawChunk, figures: FigureMap): ProjectBlock {
  if (chunk.kind === 'heading') {
    return { kind: 'heading', text: chunk.text }
  }
  if (chunk.kind === 'paragraph') {
    return { kind: 'paragraph', text: chunk.lines.join(' ').replace(/`([^`]+)`/g, '$1') }
  }
  if (chunk.kind === 'image') {
    return figureBlock(chunk, figures)
  }
  return tableBlock(chunk.lines)
}

export function parseProjectArticle(markdown: string, figures: FigureMap): ProjectBlock[] {
  return groupHighlightLines(markdown).map((chunk) => toBlock(chunk, figures))
}
