import { useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useRevealOnView } from './useRevealOnView'

type PageTransitionProps = {
  children: ReactNode
}

/** 라우트가 바뀔 때 본문을 짧게 띄워 올리고, 그 페이지의 스크롤 등장 요소를 연결한다. */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation()
  const frameRef = useRef<HTMLDivElement>(null)
  useRevealOnView(frameRef, pathname)

  return (
    <div ref={frameRef} key={pathname} className="animate-page-enter">
      {children}
    </div>
  )
}
