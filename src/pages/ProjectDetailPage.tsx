import { Link, Navigate, useParams } from 'react-router-dom'
import { ProjectDetail } from '../components/projects/FeaturedProject'
import { SECTION_READ } from '../components/layout/sectionShell'
import { pageCopy } from '../content/pageCopy'
import { getProjectItemById } from '../content/projectCatalog'
import { BTN_OUTLINE } from '../styles/swissClasses'

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const item = projectId ? getProjectItemById(projectId) : undefined

  if (!item) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className={SECTION_READ}>
      <Link to="/projects" className={BTN_OUTLINE}>
        {pageCopy.projects.backToListLabel}
      </Link>
      <div className="mt-10">
        <ProjectDetail item={item} />
      </div>
    </div>
  )
}
