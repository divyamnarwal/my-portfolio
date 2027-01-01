import { useEffect, useState } from 'react'

const sectionIds = [
  'projects',
  'experience',
  'education',
  'about',
  'contact',
] as const
export type SectionId = (typeof sectionIds)[number]

export function useActiveSection(): SectionId | null {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null)

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) {
      return
    }

    const handleScroll = () => {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 100)
        .pop()
      setActiveSection(atEnd ? 'contact' : ((current?.id as SectionId) ?? null))
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])
  return activeSection
}
