import { useEffect, useRef } from 'react'

export function useScrollReveal() {
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = main.current
    if (!root || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const target = entry.target as HTMLElement
        observer.unobserve(target)
        if (reduced.matches || target.matches(':focus-within')) continue
        target.animate(
          [
            { opacity: 0, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 550,
            easing: 'cubic-bezier(.22,1,.36,1)',
            delay: Number(target.dataset.revealDelay ?? 0),
            fill: 'backwards',
          },
        )
      }
    })
    root
      .querySelectorAll(
        ':scope > section[id]:not(#projects), #projects > h2, #projects article',
      )
      .forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  return main
}
