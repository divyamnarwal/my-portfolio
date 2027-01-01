import { skills } from '../data'

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="font-display text-xl font-semibold text-ink"
      >
        Technical skills
      </h2>

      <dl className="mt-4 divide-y divide-rule border-y border-rule">
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-y-2 py-4 lg:grid-cols-[1fr_2fr] lg:items-baseline lg:gap-x-4"
          >
            <dt className="font-display text-lg tracking-tight text-ink">
              {group.category}
            </dt>
            <dd className="text-sm leading-relaxed text-muted tabular-nums">
              {group.items.map((item, index) => (
                <span key={item}>
                  {index > 0 ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="sr-only">{', '}</span>
                    </>
                  ) : null}
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
