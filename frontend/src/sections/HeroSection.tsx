import { profile } from '../data'
import { intro } from '../data/showcase'
import { Stack } from '../components/Stack'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid items-center gap-6 py-12 md:grid-cols-[1.1fr_1fr] md:py-16"
    >
      <div>
        <p className="mb-6 font-mono text-xs tracking-widest text-accent uppercase">
          ● {intro.role} &nbsp; / &nbsp; {intro.location}
        </p>
        <h1
          id="hero-heading"
          className="font-display text-[clamp(4rem,9vw,8rem)] leading-[.91] tracking-[-.055em]"
        >
          {profile.name}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
          {intro.bio}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
          <a
            className="rounded-full bg-ink px-6 py-4 text-paper transition-colors hover:bg-accent"
            href="#projects"
          >
            View Projects ↓
          </a>
          <a
            download={profile.name.replaceAll(' ', '-') + '.pdf'}
            className="transition-colors hover:text-accent"
            href={profile.resume.url}
          >
            {profile.resume.label} ↘
          </a>
        </div>
      </div>
      <Stack />
    </section>
  )
}
