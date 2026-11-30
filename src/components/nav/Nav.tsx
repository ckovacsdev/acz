import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, SECTIONS } from '../../sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSurfaceAt } from '../../hooks/useSurfaceAt'
import { WheelNav } from '../wheel-nav/WheelNav'
import './Nav.css'

const IDS = SECTIONS.map((s) => s.id)
const WIDE = '(min-width: 1100px)'

const MENU_ITEMS = [{ id: 'top', label: 'Home' }, ...NAV_ITEMS]

export function Nav() {
  const section = useActiveSection(IDS)
  const active = NAV_ITEMS.find((item) => item.covers.some((id) => id === section))?.id ?? 'top'
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const toggleSurface = useSurfaceAt(0.05)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const startY = window.scrollY
    const onScroll = () => Math.abs(window.scrollY - startY) > 40 && setOpen(false)
    const mq = window.matchMedia(WIDE)
    const onWide = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    mq.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      mq.removeEventListener('change', onWide)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <WheelNav />

      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        data-surface={toggleSurface}
        aria-expanded={open}
        aria-controls="menu-panel"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-toggle__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div className="menu-backdrop" hidden={!open} onClick={close} aria-hidden="true" />

      <nav id="menu-panel" className="menu-panel" data-surface={toggleSurface} aria-label="Main" hidden={!open}>
        <ul>
          {MENU_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={close}
                aria-current={active === item.id ? 'location' : undefined}
              >
                <span className="menu-panel__label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
