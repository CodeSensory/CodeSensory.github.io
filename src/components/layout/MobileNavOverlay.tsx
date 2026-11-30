import type { CSSProperties } from 'react'
import { NavLink } from 'react-router-dom'
import { pageCopy } from '../../content/pageCopy'
import { NAV_ITEMS } from './navItems'

const ITEM_STAGGER_MS = 40

type MobileNavOverlayProps = {
  isOpen: boolean
  onClose: () => void
}

function mobileNavClass(isActive: boolean) {
  const base =
    'block border-b border-ink py-4 text-xl font-semibold tracking-[-0.02em] transition-colors duration-300'
  return isActive ? `${base} text-accent` : `${base} text-ink hover:text-accent`
}

function staggerDelay(index: number): CSSProperties {
  return { animationDelay: `${index * ITEM_STAGGER_MS}ms` }
}

/** 고정 헤더 안에서 헤더 아래 선에 붙어 열린다. 헤더 위치와 상관없이 첫 항목이 가려지지 않고, 닫기 버튼도 보인다. */
export function MobileNavOverlay({ isOpen, onClose }: MobileNavOverlayProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      className="nav-overlay-in absolute inset-x-0 top-[calc(100%+1px)] h-[100dvh] md:hidden"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-paper-elevated/98"
        aria-label={pageCopy.site.menuClose}
        onClick={onClose}
      />
      <nav
        className="relative border-x border-ink bg-paper-elevated px-6 pt-4"
        aria-label={pageCopy.site.menuMobile}
      >
        <ul>
          {NAV_ITEMS.map((item, index) => (
            <li key={item.to} className="nav-stagger-item" style={staggerDelay(index)}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => mobileNavClass(isActive)}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
