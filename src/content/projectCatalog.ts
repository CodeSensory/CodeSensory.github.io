import mushroomReport from '../../C_프로젝트/01_독버섯_판단분류기/배고픈GPT_보고서(Final, Jun 22, 2025.).pdf'
import { pageCopy } from './pageCopy'
import { highlightProjects } from './projectArticles'
import type { ProjectItem } from './types'

const FEATURED_ORDER_ORIGIN = 1
const MUSHROOM_ID = 'poison-mushroom-web'
const REPORT_LABEL = '보고서'

function attachMushroomReport(item: ProjectItem): ProjectItem {
  if (item.id !== MUSHROOM_ID) {
    return item
  }
  return { ...item, links: [...item.links, { label: REPORT_LABEL, href: mushroomReport }] }
}

const pageProjects: ProjectItem[] = Object.entries(pageCopy.projects.items).map(
  ([id, narrative], index) =>
    attachMushroomReport({
      id,
      featuredOrder: index + FEATURED_ORDER_ORIGIN,
      ...narrative,
    }),
)

function withHighlightOrder(pageCount: number): ProjectItem[] {
  return highlightProjects.map((item, index) => ({
    ...item,
    featuredOrder: pageCount + index + FEATURED_ORDER_ORIGIN,
  }))
}

export const projectItems: ProjectItem[] = [
  ...pageProjects,
  ...withHighlightOrder(pageProjects.length),
]

export function getProjectItemById(id: string): ProjectItem | undefined {
  return projectItems.find((item) => item.id === id)
}

const IMAGE_PROJECT_IDS = [
  'poison-mushroom-web',
  'normal-only-defect-screening',
  'denoising-versus-classification',
]

const LANGUAGE_PROJECT_IDS = ['qlora-domain-chatbot']

const NURSING_PROJECT_IDS = ['nursing-grade-gwnu', 'nursing-clinical-batch']

export type ProjectGroup = {
  title: string
  items: ProjectItem[]
}

function pickProjects(items: ProjectItem[], ids: string[]): ProjectItem[] {
  return ids.flatMap((id) => {
    const item = items.find((entry) => entry.id === id)
    return item ? [item] : []
  })
}

export function groupProjects(items: ProjectItem[]): ProjectGroup[] {
  return [
    { title: pageCopy.projects.imageGroupTitle, items: pickProjects(items, IMAGE_PROJECT_IDS) },
    {
      title: pageCopy.projects.languageGroupTitle,
      items: pickProjects(items, LANGUAGE_PROJECT_IDS),
    },
    { title: pageCopy.projects.nursingGroupTitle, items: pickProjects(items, NURSING_PROJECT_IDS) },
  ]
}
