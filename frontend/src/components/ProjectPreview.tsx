import { ProjectCaseStudy } from './ProjectInfo'
import { useRef, useState } from 'react'
import type { Project } from '../data'

interface ProjectPreviewProps {
  project: Project
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const [zoomed, setZoomed] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const { title, preview, slug } = project
  const label = project.caseStudy ? 'Preview & case study' : 'Preview'
  const heading = slug + '-preview'
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={label + ' for ' + title}
        onClick={() => {
          dialog.current?.showModal()
          dialog.current?.scrollTo(0, 0)
        }}
        className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-rule bg-surface text-left shadow-sm transition-shadow hover:shadow-lg"
      >
        <span className="flex items-center gap-1.5 px-4 py-3 text-xs text-muted">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          <span aria-hidden className="size-2 rounded-full bg-muted/50" />
          <span aria-hidden className="size-2 rounded-full bg-muted/30" />
          <span className="ml-auto transition-colors group-hover:text-accent">
            {label} <span aria-hidden>⤢</span>
          </span>
        </span>
        <span className="block overflow-hidden">
          <img
            src={preview.src}
            width="1920"
            height="1200"
            alt={preview.alt}
            loading="lazy"
            className="w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        </span>
      </button>
      <dialog
        ref={dialog}
        onClose={() => setZoomed(false)}
        aria-labelledby={heading}
        className="fixed inset-0 m-auto w-[min(94vw,76rem)] max-w-none rounded-xl border border-rule bg-paper text-ink backdrop:bg-black/75 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-paper px-4 py-2 sm:flex-nowrap">
          <div className="w-full sm:w-auto max-sm:landscape:hidden">
            <h4 id={heading} className="font-display text-lg">
              {title}
            </h4>
            <p className="text-sm text-muted">{preview.caption}</p>
          </div>
          <button
            type="button"
            className="ml-auto min-h-11 shrink-0 cursor-pointer text-sm font-semibold text-accent hover:underline"
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? 'Fit image' : 'Zoom in'}
          </button>
          <button
            type="button"
            aria-label="Close preview"
            className="size-11 shrink-0 cursor-pointer rounded-full border border-rule text-2xl transition-colors hover:bg-ink hover:text-paper"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <div
          tabIndex={zoomed ? 0 : undefined}
          role="region"
          aria-label="Screenshot"
          className="max-h-[65svh] overflow-auto"
        >
          <img
            src={preview.src}
            alt={preview.alt}
            width="1920"
            height="1200"
            loading="lazy"
            className={
              zoomed
                ? 'w-[1920px] max-w-none'
                : 'max-h-[65svh] w-full object-contain'
            }
          />
        </div>
        {project.caseStudy && <ProjectCaseStudy project={project} />}
      </dialog>
    </>
  )
}
