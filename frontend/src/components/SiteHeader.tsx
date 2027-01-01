import { NightModeToggle } from './NightModeToggle'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { useActiveSection, type SectionId } from '../hooks/useActiveSection'
import { SocialLinks } from './SocialLinks'

const navItems: readonly { id: SectionId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function navLinkClass(isActive: boolean) {
  return [
    'relative inline-flex min-h-11 min-w-11 items-center justify-center text-sm transition-colors',
    'after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-accent',
    'after:transition-transform after:duration-300 after:ease-out',
    'hover:text-ink hover:after:scale-x-100 focus-visible:after:scale-x-100',
    'motion-reduce:after:transition-none',
    isActive ? 'text-ink after:scale-x-100' : 'text-muted after:scale-x-0',
  ].join(' ')
}

export function SiteHeader() {
  const activeSection = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const panel = menuPanelRef.current

    if (!panel) {
      return
    }

    const focusableElements = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    const previouslyFocused = menuButtonRef.current
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    firstElement?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab' || !firstElement || !lastElement) {
        return
      }

      if (!panel.contains(document.activeElement)) {
        event.preventDefault()
        firstElement.focus()
        return
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [menuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    desktop.addEventListener('change', handleChange)

    return () => {
      desktop.removeEventListener('change', handleChange)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-2 px-gutter">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-lg tracking-tight text-ink"
        >
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="text-3xl font-bold tracking-tighter">
            {profile.name
              .split(' ')
              .map((part) => part[0])
              .join('')}
            <span className="text-accent">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={navLinkClass(isActive)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
        <NightModeToggle />
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center text-ink md:hidden"
        >
          <span className="sr-only">Open menu</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" d="M3.5 8h17M3.5 16h17" />
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-paper md:hidden"
        >
          <div className="border-b border-rule">
            <div className="mx-auto flex h-16 max-w-page items-center justify-between px-gutter">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center font-display text-lg tracking-tight text-ink"
              >
                {profile.name}
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center text-ink"
              >
                <span className="sr-only">Close menu</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>

          <nav
            aria-label="Primary"
            className="flex-1 overflow-y-auto px-gutter py-8"
          >
            <ul className="flex flex-col divide-y divide-rule border-y border-rule">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-16 items-center font-display text-4xl tracking-tight text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-rule px-gutter py-6">
            <a
              href={profile.resume.url}
              download
              className="flex min-h-11 w-full items-center justify-center border border-ink px-5 text-label font-medium text-ink uppercase transition-colors hover:bg-ink hover:text-paper"
            >
              {profile.resume.label}
            </a>

            <SocialLinks className="mt-6 flex flex-wrap gap-x-8 gap-y-2" />
          </div>
        </div>
      ) : null}
      <div
        aria-hidden="true"
        className="reading-progress absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent"
      />
    </header>
  )
}
