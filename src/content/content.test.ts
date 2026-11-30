import { describe, expect, it } from 'vitest'
import { researchItems } from './research'
import { getListedPublications } from './researchCatalog'
import { projectItems } from './projectCatalog'
import { statusLabel } from './statusLabel'
import { profile } from './profile'

describe('portfolio content', () => {
  it('maps every status to the allowed badge', () => {
    expect(statusLabel('published')).toBe('게재')
    expect(statusLabel('accepted')).toBe('채택')
    expect(statusLabel('submitted')).toBe('심사 중')
    expect(statusLabel('draft')).toBe('작성 중')
    expect(statusLabel('ongoing')).toBe('논문 작성 중')
    expect(statusLabel('researching')).toBe('연구 진행 중')
    expect(statusLabel('planned')).toBe('Pilot 연구 진행 중')
  })

  it('features the polyp study, the color-injection follow-up, and the pathology paper', () => {
    const featured = researchItems
      .filter((item) => item.featured)
      .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
    expect(featured.map((item) => item.id)).toEqual([
      'polyp-color-cue',
      'color-injected-shortcut',
      'cbm-pathology-ssl',
    ])
  })

  it('lists the pathology paper before the CIELAB paper among 2026 publications', () => {
    const ids = getListedPublications().map((item) => item.id)
    expect(ids.indexOf('cbm-pathology-ssl')).toBeLessThan(ids.indexOf('ckaia-2026-cielab'))
    expect(ids).not.toContain('fundus-graph-xai-llm')
    expect(ids).not.toContain('color-injected-shortcut')
  })

  it('links only the Applied Sciences DOI', () => {
    const linked = researchItems.filter((item) => item.links.length > 0)
    expect(linked.map((item) => item.id)).toEqual(['pub-crosswalk-applsci'])
    expect(linked[0]?.links[0]?.href).toBe('https://doi.org/10.3390/app13074291')
  })

  it('links each project to its live service', () => {
    expect(projectItems.map((item) => item.id)).toEqual([
      'nursing-grade-gwnu',
      'nursing-clinical-batch',
      'poison-mushroom-web',
      'normal-only-defect-screening',
      'denoising-versus-classification',
      'qlora-domain-chatbot',
    ])
    const hrefs = projectItems.flatMap((item) => item.links.map((link) => link.href))
    expect(hrefs.filter((href) => href.startsWith('http'))).toEqual([
      'https://kangwongw.github.io/login.html',
      'https://kangwongw.github.io/batch/index.html',
      'https://github.com/CodeSensory/Normal-Only-Defect-Screening',
      'https://github.com/CodeSensory/Denoising-Versus-Classification',
    ])
    const mushroom = projectItems.find((item) => item.id === 'poison-mushroom-web')
    expect(mushroom?.links[0]?.label).toBe('보고서')
    expect(mushroom?.links[0]?.href).toMatch(/\.pdf/)
    const chatbot = projectItems.find((item) => item.id === 'qlora-domain-chatbot')
    expect(chatbot?.period).toBe('2026.04 – 2026.06')
    expect(chatbot?.summary).toContain('학습에 사용한 강의 자료 밖 개념에 대한 결과가 아닙니다.')
    expect(chatbot?.links[0]?.label).toBe('보고서')
    expect(chatbot?.links[0]?.href).toMatch(/\.pdf/)
  })

  it('does not publish phone or the previous university name', () => {
    const blob = JSON.stringify(profile)
    expect(blob).not.toContain('5692')
    expect(blob).not.toContain('5540')
    expect(blob).not.toContain('Bible')
    expect(blob).not.toContain('성서')
  })
})
