import { useEffect, useState } from 'react'
import { intro } from '../data/showcase'

const offsets = [
  'motion-safe:-translate-y-4',
  'motion-safe:translate-x-5 motion-safe:-translate-y-1',
  'motion-safe:translate-y-4',
]

const journey = [
  { layer: 0, message: 'React sends a challenge completion request.' },
  { layer: 1, message: 'Spring Boot checks the user’s identity.' },
  { layer: 2, message: 'PostgreSQL saves the completion.' },
  { layer: 1, message: 'Spring Boot returns confirmation.' },
  { layer: 0, message: 'React marks the challenge complete.' },
] as const

const lastStep = journey.length - 1

interface LayerDetailProps {
  layer: number
}

function LayerDetail({ layer }: LayerDetailProps) {
  if (layer === 0)
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <rect x="-45" y="-32" width="90" height="64" rx="6" />
        <path d="M-45 -16H45M-33 5l7 7 13-14M-4 3h35M-4 14h21" />
      </g>
    )
  if (layer === 1)
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M-54 0h23m62 0h23m-9 -9 9 9-9 9M-26 -24L0 -34 26 -24V-4Q26 18 0 34Q-26 18 -26 -4Z" />
        <path d="M-12 -2l9 9 15-17" strokeWidth="5" />
      </g>
    )
  return (
    <g>
      {[-32, 32].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x="-19" y="-29" width="38" height="58" rx="3" />
          <path d="M-19 -12H19M-10 0H9M-10 12H4" />
        </g>
      ))}
      <path d="M-13 0H13" />
      <circle r="4" fill="var(--color-paper)" />
    </g>
  )
}

export function Stack() {
  const [selected, select] = useState<number | null>(null)
  const [hovered, hover] = useState<number | null>(null)
  const [step, setStep] = useState<number | null>(null)
  const running = step !== null && step < lastStep
  const current = step === null ? null : journey[step]
  const expanded = current?.layer ?? selected
  const active = expanded ?? hovered
  const highlighted = active ?? 1

  useEffect(() => {
    if (step === null || step === lastStep) return
    const timer = window.setTimeout(() => setStep(step + 1), 1050)
    return () => window.clearTimeout(timer)
  }, [step])

  function reset() {
    select(null)
    hover(null)
    setStep(null)
  }

  function layerEvents(index: number) {
    return {
      onPointerEnter: (event: React.PointerEvent) => {
        if (event.pointerType !== 'touch') hover(index)
      },
      onPointerLeave: () => hover(null),
      onClick: () => {
        reset()
        if (selected !== index) select(index)
      },
    }
  }

  return (
    <figure
      className="@container relative mx-auto w-full max-w-[510px]"
      onKeyDown={(event) => {
        if (event.key === 'Escape') reset()
      }}
    >
      <svg
        viewBox="0 0 500 420"
        aria-label="Exploded diagram of the Advent Calendar application"
        className="mx-auto w-full max-w-[460px]"
      >
        <defs>
          <pattern
            id="dots"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4" cy="4" r="1" fill="currentColor" opacity=".22" />
          </pattern>
          <pattern
            id="lines"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <path d="M1 0V4" stroke="currentColor" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect width="500" height="420" fill="url(#dots)" />
        <g stroke="currentColor" strokeWidth="1.5">
          {[70, 224, 378].map((x) => (
            <g key={x}>
              <path d={`M${x} 102v208`} strokeDasharray="4 5" />
              {x !== 224 && step === null && (
                <circle
                  key={active}
                  cx={x}
                  cy="102"
                  r="4"
                  fill="var(--color-accent)"
                  stroke="var(--color-paper)"
                  className={
                    x === 70
                      ? 'opacity-0 motion-safe:animate-[packet_2.2s_ease-in-out_2]'
                      : 'opacity-0 motion-safe:animate-[packet_2.2s_ease-in-out_.4s_2_reverse]'
                  }
                />
              )}
            </g>
          ))}
          {[2, 1, 0].map((i) => (
            <g
              key={i}
              transform={`translate(224 ${102 + i * 96})`}
              className="cursor-pointer"
              {...layerEvents(i)}
            >
              {/* Keep hit areas stationary while the plates move. */}
              <path
                d="M-154 0L0 -77 154 0V23L0 100 -154 23Z"
                fill="transparent"
                stroke="none"
              />
              <rect
                x="128"
                y="-69"
                width="110"
                height="52"
                fill="transparent"
                stroke="none"
              />
              <g
                className={`pointer-events-none origin-center transition-[transform,translate,scale,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] transform-fill ${active === i || active === 1 ? offsets[i] : ''} ${expanded === null ? '' : expanded === i ? 'motion-safe:scale-[1.06]' : 'opacity-35 motion-safe:scale-95'}`}
              >
                <g
                  className={
                    i === 0
                      ? 'motion-safe:animate-[drift_4s_ease-in-out_1]'
                      : i === 1
                        ? 'motion-safe:animate-[drift_4s_ease-in-out_.3s_1]'
                        : 'motion-safe:animate-[drift_4s_ease-in-out_.6s_1]'
                  }
                >
                  <path
                    d="M-154 0v23L0 100l154-77V0"
                    fill="var(--color-paper)"
                  />
                  <path d="M0 77v23l154-77V0Z" fill="url(#lines)" />
                  <path
                    d="M0 -77L154 0 0 77 -154 0Z"
                    className="transition-colors duration-300 [[data-mode=night]_&]:data-[lit=true]:drop-shadow-[0_0_8px_#ff906b45]"
                    data-lit={highlighted === i}
                    fill={
                      highlighted === i
                        ? 'var(--color-accent)'
                        : 'var(--color-surface)'
                    }
                  />
                  <g
                    transform="matrix(1 .5 -1 .5 0 0)"
                    fill="none"
                    strokeWidth="3"
                    className="transition-colors duration-300"
                    stroke={
                      highlighted === i ? 'var(--color-paper)' : 'currentColor'
                    }
                  >
                    {step === lastStep && i === 0 ? (
                      <path
                        d="M-34 0L-10 24L36 -23"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : expanded === i ? (
                      <LayerDetail layer={i} />
                    ) : i === 0 ? (
                      <>
                        <rect x="-42" y="-34" width="84" height="68" rx="5" />
                        <path d="M-42 -17H42M-34 -25h4m5 0h4M-10 -4l-12 12 12 12M10 -4L22 8 10 20M5 -7L-5 23" />
                      </>
                    ) : i === 1 ? (
                      <>
                        {[-26, 0, 26].map((y) => (
                          <path
                            key={y}
                            transform={`translate(0 ${y})`}
                            d="M-36 -9H36V9H-36Z M-29 0h5m5 0h5M8 0h20"
                          />
                        ))}
                      </>
                    ) : (
                      <>
                        <ellipse cy="-24" rx="32" ry="13" />
                        <path d="M-32 -24V24a32 13 0 0 0 64 0V-24M-32 0a32 13 0 0 0 64 0" />
                      </>
                    )}
                  </g>
                  <path d="M-136 18l34 17m6 3 6 3m6 3 6 3" strokeWidth="4" />
                  <path d="M110 -22l32 -28h28" fill="none" />
                  <circle cx="110" cy="-22" r="3" fill="currentColor" />
                  {active === i && (
                    <circle
                      cx="110"
                      cy="-22"
                      r="5"
                      fill="none"
                      className="origin-center stroke-accent transform-fill motion-safe:animate-[ping_850ms_ease-out_1_forwards]"
                    />
                  )}
                  <text
                    x="174"
                    y="-46"
                    fill="currentColor"
                    stroke="none"
                    fontFamily="monospace"
                    fontSize="14"
                  >
                    {['UI', 'API', 'DATA'][i]}
                  </text>
                </g>
              </g>
            </g>
          ))}
          {current && (
            <g aria-hidden="true" className="pointer-events-none">
              <path
                d="M70 102V294"
                fill="none"
                stroke="var(--color-accent)"
                strokeDasharray="2 5"
              />
              <g
                className={`motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out ${current.layer === 2 ? 'translate-y-[192px]' : current.layer === 1 ? 'translate-y-[96px]' : ''}`}
              >
                <circle
                  cx="70"
                  cy="102"
                  r="12"
                  fill="var(--color-accent)"
                  stroke="none"
                  opacity=".22"
                />
                <circle
                  cx="70"
                  cy="102"
                  r="6"
                  fill="var(--color-accent)"
                  stroke="var(--color-paper)"
                  strokeWidth="2"
                />
              </g>
            </g>
          )}
        </g>
      </svg>
      <div className="flex items-center justify-center gap-1 font-mono text-xs @min-[380px]:gap-4">
        {intro.layers.map(([name], i) => (
          <button
            type="button"
            className="min-h-11 cursor-pointer rounded-full border border-transparent px-1.5 transition-colors hover:text-accent aria-pressed:border-accent data-[active=true]:text-accent @min-[380px]:px-3"
            data-active={active === i}
            aria-pressed={selected === i}
            key={name}
            {...layerEvents(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <figcaption className="mt-1 flex flex-col items-center justify-between gap-2 border-t border-rule pt-3 text-center @min-[430px]:flex-row @min-[430px]:gap-4 @min-[430px]:text-left">
        <div
          role="status"
          aria-atomic="true"
          className="min-h-16 text-sm leading-5 text-muted"
        >
          <span className="mb-1 block font-mono text-[11px] tracking-widest text-accent uppercase">
            {step !== null
              ? `Demo · 0${step + 1} / 05 · ${step === lastStep ? 'Complete ✓' : intro.layers[journey[step].layer][0]}`
              : selected === null
                ? 'Advent Calendar'
                : 'Advent Calendar · ' + intro.layers[selected][0]}
          </span>
          {current?.message ??
            (selected === null
              ? 'Explore a layer or follow a challenge request.'
              : intro.layers[selected][1])}
        </div>
        <button
          type="button"
          onClick={() => {
            reset()
            if (!running) setStep(0)
          }}
          className="min-h-11 w-36 shrink-0 cursor-pointer rounded-full border border-accent text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-paper"
        >
          {running
            ? 'Stop demo'
            : step === lastStep
              ? 'Replay ↻'
              : 'Run a request →'}
        </button>
      </figcaption>
    </figure>
  )
}
