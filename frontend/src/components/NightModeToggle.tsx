import { useLayoutEffect, useState } from 'react'

export function NightModeToggle() {
  const [night, setNight] = useState(() => {
    try {
      return localStorage.getItem('portfolio-mode') === 'night'
    } catch {
      return false
    }
  })

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.mode = night ? 'night' : 'day'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        getComputedStyle(root).getPropertyValue('--color-paper').trim(),
      )
    try {
      localStorage.setItem('portfolio-mode', root.dataset.mode)
    } catch {
      // The toggle still works when browser storage is disabled.
    }
  }, [night])

  return (
    <button
      type="button"
      role="switch"
      aria-label="Night mode"
      aria-checked={night}
      title={night ? 'Switch to day mode' : 'Switch to night mode'}
      onClick={() => setNight((current) => !current)}
      className="group flex h-11 cursor-pointer items-center rounded-full focus-visible:outline-offset-2"
    >
      <span
        aria-hidden="true"
        className="relative flex h-9 w-18 items-center justify-between rounded-full border border-rule bg-surface px-2 text-muted transition-colors duration-300 group-hover:border-accent"
      >
        <span className="absolute top-0.5 left-0.5 size-[30px] rounded-full bg-accent shadow-sm transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-aria-checked:translate-x-9 motion-safe:group-hover:scale-105" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="relative size-[18px] text-paper transition duration-500 group-aria-checked:text-muted motion-safe:group-hover:rotate-45"
        >
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className="relative size-[18px] transition duration-500 group-aria-checked:text-paper motion-safe:group-hover:-rotate-12"
        >
          <path d="M20.8 14.1A9.2 9.2 0 0 1 9.9 3.2 9.2 9.2 0 1 0 20.8 14.1Z" />
        </svg>
      </span>
    </button>
  )
}
