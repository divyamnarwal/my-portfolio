import { intro } from '../data/showcase'
import { SkillsSection } from './SkillsSection'

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="grid gap-8 border-t border-rule py-14 md:grid-cols-2"
    >
      <div>
        <h2 id="about-heading" className="font-display text-title">
          About me
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed">{intro.about}</p>
      </div>
      <SkillsSection />
    </section>
  )
}
