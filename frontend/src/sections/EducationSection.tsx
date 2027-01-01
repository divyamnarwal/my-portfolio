import { education, certifications } from '../data'

export function EducationSection() {
  const [degree, ...schools] = education
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="grid gap-8 border-t border-rule py-14 md:grid-cols-2"
    >
      <h2 id="education-heading" className="font-display text-title">
        Education
      </h2>
      <div>
        <div className="border-b border-rule pb-5">
          <p className="mb-2 font-mono text-sm text-accent">
            {degree.startYear}–{degree.endYear}
            {degree.score && (
              <strong>
                {' '}
                · {degree.score.scale} {degree.score.value}
              </strong>
            )}
          </p>
          <h3 className="text-xl font-semibold">{degree.qualification}</h3>
          <p className="mt-1 text-muted">{degree.institution}</p>
        </div>
        <ul className="mb-5 divide-y divide-rule border-b border-rule">
          {schools.map((school) => (
            <li
              key={school.institution}
              className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3 text-sm"
            >
              <span>
                <strong>{school.qualification}</strong> ·{' '}
                <span className="text-muted">{school.institution}</span>
              </span>
              <span className="font-mono text-muted">
                {school.startYear}–{school.endYear}
              </span>
            </li>
          ))}
        </ul>
        <details>
          <summary className="cursor-pointer font-semibold transition-colors hover:text-accent">
            Certifications ({certifications.length})
          </summary>
          <ul className="mt-4 space-y-3 text-sm">
            {certifications.map((c) => (
              <li key={c.title}>
                {c.title}{' '}
                <span className="text-muted">
                  · {c.issuer} {c.note}
                </span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
