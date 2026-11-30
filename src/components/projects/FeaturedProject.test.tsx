import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ProjectDetailPage } from '../../pages/ProjectDetailPage'
import { ProjectHighlightPage } from '../../pages/ProjectHighlightPage'
import { projectItems } from '../../content/projectCatalog'
import { ProjectList } from './ProjectList'

const sorted = [...projectItems].sort((a, b) => a.featuredOrder - b.featuredOrder)

function renderProjectRoutes(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects" element={<ProjectList items={sorted} />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="/projects/:projectId/highlight" element={<ProjectHighlightPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProjectList', () => {
  it('groups projects and unfolds the summary before the detail page', async () => {
    renderProjectRoutes('/projects')
    expect(screen.getByRole('heading', { name: '이미지 판단 실험' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '간호 교육 도구' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /핵심술기 성적 관리/ })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: '자세히 보기' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /핵심술기 성적 관리/ }))

    const openFold = document.querySelector('.project-fold[data-open="true"]')
    expect(screen.getByRole('button', { name: /핵심술기 성적 관리/ })).toHaveAttribute('aria-expanded', 'true')
    expect(openFold).toHaveTextContent('2025.09 – 2026.02')
    expect(openFold).toHaveTextContent('Firestore')
    expect(screen.queryByText(/재시험 이력 추적/)).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('link', { name: '자세히 보기' }))

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('핵심술기 성적 관리')
    expect(screen.getByText(/재시험 이력 추적/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '사이트' })).toHaveAttribute(
      'href',
      'https://kangwongw.github.io/login.html',
    )
  })

  it('shows a complete clinical-batch topic, then the conditions when opened', async () => {
    renderProjectRoutes('/projects')
    const row = screen.getByRole('button', { name: /임상실습 배치/ })
    expect(row).toHaveTextContent('설정 파일로 만들어 주는 웹 도구입니다.')
    expect(row).not.toHaveTextContent('web_config.json')

    await userEvent.click(row)

    const openFold = document.querySelector('.project-fold[data-open="true"]')
    expect(openFold).toHaveTextContent('web_config.json')
    expect(openFold).toHaveTextContent('부서별 최대 인원')
  })

  it('returns unknown project ids to the list', () => {
    renderProjectRoutes('/projects/missing')
    expect(screen.getByRole('button', { name: /임상실습 배치/ })).toBeInTheDocument()
  })

  it('summarizes the transistor project, then opens the highlight', async () => {
    renderProjectRoutes('/projects/normal-only-defect-screening')
    const feature = screen.getByText('정상만으로 문턱값 고정')
    const image = screen.getByRole('img', { name: '네 가지 불량 유형의 예시' })
    expect(screen.queryByRole('heading', { name: '1. 어떤 문제를 해결하고자 하였는지' })).not.toBeInTheDocument()
    expect(feature.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.queryByRole('link', { name: /보고서/ })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/CodeSensory/Normal-Only-Defect-Screening',
    )

    await userEvent.click(screen.getByRole('link', { name: '하이라이트 보기' }))

    expect(
      screen.getByRole('heading', { level: 2, name: '1. 어떤 문제를 해결하고자 하였는지' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '유형별 맞힌 장수' })).toBeInTheDocument()
  })
})
