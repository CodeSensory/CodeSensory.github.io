import { Link, Navigate, useParams } from 'react-router-dom'
import { ProjectArticle } from '../components/projects/ProjectArticle'
import { SECTION_READ } from '../components/layout/sectionShell'
import { pageCopy } from '../content/pageCopy'
import { getProjectItemById } from '../content/projectCatalog'
import { BTN_OUTLINE } from '../styles/swissClasses'

export function ProjectHighlightPage() {
  const { projectId } = useParams()
  const item = projectId ? getProjectItemById(projectId) : undefined
  const article = item?.article ?? []

  if (!item || article.length === 0) {
    return <Navigate to={item ? `/projects/${item.id}` : '/projects'} replace />
  }

  return (
    <div className={SECTION_READ}>
      <Link to={`/projects/${item.id}`} className={BTN_OUTLINE}>
        {pageCopy.projects.backToProjectLabel}
      </Link>
      <article className="mt-10 w-full min-w-0">
        <h1 className="text-3xl font-bold text-ink md:text-4xl">{item.title}</h1>
        <ProjectArticle blocks={article} />
      </article>
    </div>
  )
}
