import type { Project } from '../data'

interface ProjectProps {
  project: Project
}

export function ProjectStack({ project }: ProjectProps) {
  return (
    <dl className="space-y-2">
      {project.stack.map((group) => (
        <div className="flex flex-wrap items-baseline gap-2" key={group.label}>
          <dt className="text-sm font-semibold">{group.label}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-rule bg-surface px-2.5 py-1 text-xs"
              >
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function ProjectLinks({ project }: ProjectProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-accent">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-paper transition-colors hover:bg-ink"
        >
          Live Demo ↗
        </a>
      )}
      {project.links.map((link) => (
        <a
          key={link.url}
          className="inline-flex min-h-11 items-center rounded-full border border-accent px-4 transition-colors hover:bg-accent hover:text-paper"
          href={link.url}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  )
}

export function ProjectCaseStudy({ project }: ProjectProps) {
  const study = project.caseStudy
  if (!study) return null
  return (
    <div className="mx-auto max-w-4xl space-y-4 px-gutter py-8 leading-relaxed text-muted [&_h5]:pt-3 [&_h5]:font-display [&_h5]:text-2xl [&_h5]:text-ink [&_li]:mb-2 [&_li]:marker:text-accent">
      <h5>Project Overview</h5>
      <p>{project.description}</p>
      <h5>Problem Statement</h5>
      <p>{study.problem}</p>
      <h5>Solution and Approach</h5>
      <p>{study.approach}</p>
      <h5>Key Features</h5>
      <ul className="list-disc pl-5">
        {study.features.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h5>System Architecture</h5>
      <ol className="list-decimal pl-5">
        {study.architecture.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <h5>Technology Stack</h5>
      <ProjectStack project={project} />
      <h5>Technical Challenges</h5>
      {project.highlights.map((item) => (
        <p key={item}>{item}</p>
      ))}
      <h5>Future Improvements</h5>
      <p>{study.future}</p>
      <h5>Live Demo and GitHub</h5>
      <ProjectLinks project={project} />
    </div>
  )
}
