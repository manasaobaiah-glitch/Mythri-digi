import { useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { bankingProblems } from '../../data/whyChooseUs'
import type { BankingProblem } from '../../types/whyChooseUs'
import RevealWords from '../../components/reveal-words'
import '../../css/problems-section.css'

function ProblemPhoto({ problem, active, first }: { problem: BankingProblem; active: boolean; first: boolean }) {
  return (
    <img
      src={problem.imageSrc}
      alt={problem.imageAlt}
      aria-hidden={!active}
      width={1254}
      height={1254}
      loading={first ? 'eager' : 'lazy'}
      decoding="async"
      className={`absolute inset-0 size-full object-contain motion-safe:transition-[opacity,scale,translate] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] ${active ? 'scale-100 opacity-100' : 'motion-safe:scale-[1.035] motion-safe:translate-x-3 opacity-0'}`}
    />
  )
}

type BankingPanelProps = {
  id: string
  heading: ReactNode
  entries: readonly [BankingProblem, ...BankingProblem[]]
  imageFirst?: boolean
}

export function BankingPanel({ id, heading, entries, imageFirst = false }: BankingPanelProps) {
  const section = useRef<HTMLElement>(null)
  const headingId = useId()
  const imageId = useId()
  const inView = useInView(section, { amount: 0.2 })
  const reducedMotion = Boolean(useReducedMotion())
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      ref={section}
      id={id}
      aria-labelledby={headingId}
      data-entrance-visible={inView}
      className="home-section banking-problems grid w-full scroll-mt-20 items-center overflow-x-clip bg-[#fbf7ee] text-[#112744]"
    >
      <div className="home-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div data-entrance={imageFirst ? 'right' : 'left'} className="min-w-0">
          <h2 id={headingId} className="home-heading max-w-[16ch] border-l-2 border-[var(--mythri-logo-yellow)] pl-4 text-balance">
            {heading}
          </h2>
          <ul className="home-content border-t border-[#112744]/20">
            {entries.map((problem, index) => {
              const active = index === activeIndex

              return (
                <li key={problem.id} data-entrance={imageFirst ? 'right' : 'left'} style={{ '--entrance-delay': `${100 + index * 75}ms` } as CSSProperties} className="relative border-b border-[#112744]/20">
                  <button
                    type="button"
                    data-text-control
                    aria-pressed={active}
                    aria-controls={imageId}
                    onClick={() => setActiveIndex(index)}
                    className="home-button-label block w-full cursor-pointer py-4 text-left font-semibold text-[#112744] transition-colors hover:text-[#005eb9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005eb9] aria-pressed:text-[#005eb9] motion-reduce:transition-none sm:py-5"
                  >
                    {problem.title}
                    <span className="sr-only">. {problem.description}</span>
                  </button>
                  {active && (
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[#005eb9] ${reducedMotion ? '' : inView ? 'banking-problem-progress' : 'scale-x-0'}`}
                      onAnimationEnd={() => {
                        if (inView && !reducedMotion) setActiveIndex((current) => current === index ? (current + 1) % entries.length : current)
                      }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <div id={imageId} data-entrance={imageFirst ? 'mask-left' : 'mask-right'} className={`relative isolate aspect-square w-full max-w-[500px] justify-self-center overflow-hidden rounded-[16px] bg-[#ddd1bd]${imageFirst ? ' lg:order-first' : ''}`}>
          {entries.map((problem, index) => (
            <ProblemPhoto key={problem.id} problem={problem} active={index === activeIndex} first={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function WhyChooseUsSection() {
  return (
    <BankingPanel
      id="what-problems-do-we-solve"
      heading={<><RevealWords text="What Problems Do We" />{' '}<span className="text-[var(--mythri-blue)]"><RevealWords text="Solve?" delay={220} /></span></>}
      entries={bankingProblems}
    />
  )
}
