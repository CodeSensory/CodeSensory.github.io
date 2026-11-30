export type ResearchStatus =
  | 'published'
  | 'accepted'
  | 'submitted'
  | 'draft'
  | 'ongoing'
  | 'researching'
  | 'planned'

export type ContentLink = {
  label: string
  href: string
}

export type ResearchItem = {
  id: string
  title: string
  authors: string
  venue: string
  year: number
  status: ResearchStatus
  /** 논문 상세 페이지 Abstract */
  abstract: string
  /** 논문 상세 Keywords (영문, 저널 표기) */
  keywords: string
  /** 논문 상세·목록용 연구 소개(한국어) */
  summary: string
  /** 제목 아래 기여. 없으면 빈 문자열 */
  contribution: string
  /** 목록 왼쪽 세로 축. 없으면 빈 문자열 */
  field: string
  /** 분야 옆 짧은 설명. 없으면 빈 문자열 */
  fieldNote: string
  featured: boolean
  featuredOrder: number | null
  links: ContentLink[]
  showBestPaper: boolean
}

export type ProjectHighlight = {
  feature: string
  implementation: string
}

export type ProjectBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'figure'; src: string; alt: string; caption: string }
  | { kind: 'table'; headers: string[]; rows: string[][] }

export type ProjectItem = {
  id: string
  title: string
  period: string
  role: string
  summary: string
  stack: string[]
  highlights: ProjectHighlight[]
  /** 하이라이트 원고. 있으면 기능 목록 대신 이 본문을 보여 준다. */
  article?: ProjectBlock[]
  featuredOrder: number
  links: ContentLink[]
}

export type Profile = {
  nameKo: string
  nameEn: string
  email: string
  githubHref: string
  resumeHref: string | null
}
