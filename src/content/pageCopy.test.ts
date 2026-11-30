import { describe, expect, it } from 'vitest'
import { pageCopy } from './pageCopy'

describe('pageCopy from 03_페이지_문구.md', () => {
  it('loads home tagline and four research axes', () => {
    expect(pageCopy.home.tagline).toContain('CNN')
    expect(pageCopy.home.room).toBe('강원대학교 원주캠퍼스 W6-811호')
    expect(pageCopy.contact.labAddressLabel).toBe('연구실 주소')
    expect(pageCopy.contact.labAddress).toContain('W6-811호')
    expect(pageCopy.home.affiliation.length).toBeGreaterThan(0)
    expect(pageCopy.home.metrics).toHaveLength(4)
    expect(pageCopy.home.metrics.every((metric) => metric.label && metric.value)).toBe(true)
    expect(pageCopy.home.researchAxes).toHaveLength(4)
    expect(pageCopy.home.researchAxes.map((axis) => axis.title)).toEqual([
      'Computer Vision',
      'Medical Image Analysis',
      'Self-supervised Learning',
      'LLM and Reinforcement Learning',
    ])
  })

  it('splits about paragraphs and research steps on escaped newlines', () => {
    expect(pageCopy.about.paragraphs).toHaveLength(1)
    expect(pageCopy.about.paragraphs[0]).toContain('\n')
    expect(pageCopy.about.howIResearch).toHaveLength(3)
    expect(pageCopy.research.howIResearch).toEqual(pageCopy.about.howIResearch)
    expect(pageCopy.research.howIResearch[0]).toContain('의학 데이터')
    expect(pageCopy.about.keywords.length).toBeGreaterThan(0)
    expect(pageCopy.about.skills.length).toBeGreaterThan(0)
    expect(pageCopy.about.experience.length).toBeGreaterThan(0)
    expect(pageCopy.about.education.length).toBeGreaterThan(0)
    expect(pageCopy.about.awards.length).toBeGreaterThan(0)
    expect(pageCopy.about.experience.every((entry) => entry.period && entry.body)).toBe(true)
  })

  it('does not leak markdown horizontal rules into copy', () => {
    const blob = JSON.stringify(pageCopy)
    expect(blob).not.toContain('---')
  })

  it('loads page leads and paper narratives', () => {
    expect(pageCopy.research.title).toBe('연구')
    expect(pageCopy.publications.lead).toContain('연구 결과물')
    expect(pageCopy.contact.lead).toContain('이메일')
    const grade = pageCopy.projects.items['nursing-grade-gwnu']
    expect(grade?.title).toContain('핵심술기')
    expect(grade?.summary).toContain('\n')
    expect(grade?.stack).toContain('Firestore')
    expect(grade?.highlights[0]?.implementation).toContain('파서')
    expect(pageCopy.projects.items['nursing-clinical-batch']?.title).toContain('임상실습')
    const wearable = pageCopy.papers['ksmi-2026-wearable-colormap']
    expect(wearable?.summary).toContain('colormap')
    expect(wearable?.title.length).toBeGreaterThan(0)
    expect(wearable?.authors.length).toBeGreaterThan(0)
    expect(wearable?.venue.length).toBeGreaterThan(0)
    expect(wearable?.year).toBeGreaterThan(2000)
    expect(pageCopy.publications.statusLabels.submitted.length).toBeGreaterThan(0)
    expect(pageCopy.publications.bestPaperLabel.length).toBeGreaterThan(0)
    const cielab = pageCopy.papers['ckaia-2026-cielab']
    expect(cielab?.summary).toContain('\n')
    expect(cielab?.abstract).not.toContain('\n')
    expect(cielab?.abstract).toContain('. ')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.abstract).toContain('Mask R-CNN')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.contribution).toContain('데이터 수집')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.contribution).toContain('논문 첨삭')
    expect(pageCopy.papers['pub-crosswalk-applsci']?.contribution).toContain('모델 구현')
    expect(pageCopy.papers['pub-dataset-kjai']?.contribution).toContain('논문 작성')
    expect(pageCopy.papers['pub-dataset-kjai']?.contribution).not.toContain('데이터 수집')
    expect(pageCopy.papers['pub-earthquake-kips']?.contribution).toContain('데이터 수집')
    expect(pageCopy.papers['cbm-pathology-ssl']?.contribution).toContain('논문 작성')
    expect(pageCopy.papers['ksmi-2026-wearable-colormap']?.contribution).toContain('논문 작성')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.field).toBe('Object Detection')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.fieldNote).toBe('Instance Segmentation')
    expect(pageCopy.papers['pub-dataset-kjai']?.field).toBe('Classification')
    expect(pageCopy.papers['pub-dataset-kjai']?.fieldNote).toBe('Efficient Learning')
    expect(pageCopy.papers['pub-earthquake-kips']?.field).toBe('Large-scale Data Analysis')
    expect(pageCopy.papers['ckaia-2026-cielab']?.field).toBe('Classification')
    expect(pageCopy.papers['ckaia-2026-cielab']?.fieldNote).toBe('Medical Domain, Efficient Learning')
    expect(pageCopy.papers['ksmi-2026-wearable-colormap']?.fieldNote).toBe('Medical Domain')
    expect(pageCopy.papers['cbm-pathology-ssl']?.field).toBe('Classification')
    expect(pageCopy.papers['ckaia-2026-cielab']?.contribution).toBe('')
    expect(pageCopy.papers['fundus-graph-xai-llm']?.contribution).toBe('')
    expect(pageCopy.papers['pub-crosswalk-applsci']?.keywords).toContain('crosswalk')
    expect(pageCopy.site.certify).toContain('November 30, 2026')
    expect(pageCopy.site.nav.map((item) => item.label)).toEqual([
      '홈',
      '연구',
      '논문',
      '프로젝트',
      '소개',
      '연락',
    ])
    expect(pageCopy.home.researchCta).toBe('연구 보기')
    expect(pageCopy.papers['cbm-pathology-ssl']?.status).toBe('submitted')
    expect(pageCopy.papers['cbm-pathology-ssl']?.featuredOrder).toBe(3)
    expect(pageCopy.papers['polyp-color-cue']?.featuredOrder).toBe(1)
    expect(pageCopy.papers['polyp-color-cue']?.status).toBe('ongoing')
    expect(pageCopy.papers['color-injected-shortcut']?.featuredOrder).toBe(2)
    expect(pageCopy.papers['color-injected-shortcut']?.status).toBe('researching')
    expect(pageCopy.papers['ksmi-2026-wearable-colormap']?.featuredOrder).toBeNull()
    expect(pageCopy.papers['fundus-graph-xai-llm']?.featuredOrder).toBeNull()
    expect(pageCopy.papers['pub-crosswalk-applsci']?.links[0]?.href).toContain('doi.org')
    expect(pageCopy.papers['pub-crosswalk-icaeic']?.showBestPaper).toBe(true)
    expect(pageCopy.projects.items['nursing-grade-gwnu']?.links[0]?.label).toBe('사이트')
  })
})
