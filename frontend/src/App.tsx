import { useScrollReveal } from './hooks/useScrollReveal'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SkipLink } from './components/SkipLink'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { EducationSection } from './sections/EducationSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'

export function App() {
  const main = useScrollReveal()
  return (
    <div id="top" className="min-h-screen">
      <SkipLink />
      <SiteHeader />
      <main
        ref={main}
        id="main-content"
        className="mx-auto max-w-page px-gutter"
      >
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
