import { ProjectStack, ProjectLinks } from '../components/ProjectInfo'
import { ProjectPreview } from '../components/ProjectPreview'
import { projects } from '../data'

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-rule py-12">
      <h2 className="mb-8 font-display text-title">Selected projects</h2>
      <div className="grid gap-9 md:grid-cols-2 md:gap-y-0">
        {projects.map((p, index) => (
          <article
            className={`min-w-0 md:row-span-8 md:grid md:grid-rows-subgrid md:items-start ${
              p.slug === 'carbon-neutrality'
                ? '[--color-accent:#086954] [[data-mode=night]_&]:[--color-accent:#63dbc0]'
                : ''
            }`}
            key={p.slug}
            data-reveal-delay={index * 100}
          >
            <div>
              <ProjectPreview project={p} />
            </div>

            <p className="mt-5 font-mono text-xs leading-relaxed text-accent">
              {p.category}
            </p>
            <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
            <p className="my-3 text-muted">{p.description}</p>
            <p className="mb-4 border-l-2 border-accent pl-3 text-sm leading-relaxed">
              {p.engineeringPoint}
            </p>
            <ProjectStack project={p} />
            <details className="my-4">
              <summary className="cursor-pointer transition-colors hover:text-accent">
                Engineering details
              </summary>
              <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                {p.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            <ProjectLinks project={p} />
          </article>
        ))}
      </div>
    </section>
  )
}
