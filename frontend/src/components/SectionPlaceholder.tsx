interface SectionPlaceholderProps {
  id: string
  title: string
}

export function SectionPlaceholder({ id, title }: SectionPlaceholderProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto max-w-page px-gutter py-section-sm"
    >
      <h2 id={headingId} className="font-display text-title text-ink">
        {title}
      </h2>
      <p className="mt-stack max-w-measure text-muted">
        Placeholder content for the {title.toLowerCase()} section.
      </p>
    </section>
  )
}
