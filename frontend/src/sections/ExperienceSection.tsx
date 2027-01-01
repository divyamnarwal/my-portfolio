import { experience } from '../data'
export function ExperienceSection() {
  const job = experience[0]
  return (
    <section
      id="experience"
      className="grid gap-6 border-t border-rule py-14 md:grid-cols-2"
    >
      <h2 className="font-display text-title">Experience</h2>
      <div>
        <h3 className="text-xl font-semibold">{job.role}</h3>
        <p className="my-3 text-accent">
          {job.company}, {job.location}, {job.period}
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
          {job.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed">
          <strong>Tech</strong> · {job.technologies.join(' · ')}
        </p>
      </div>
    </section>
  )
}
