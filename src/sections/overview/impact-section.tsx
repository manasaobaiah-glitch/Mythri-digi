import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import bankingPhoto from '../../assets/hero-counter-payments.jpg'
import { impactStats } from '../../data/impact'

const headingWords = ['Our', 'Impact', 'in', 'Numbers']
const numberFormat = new Intl.NumberFormat('en-IN')

function formatImpactValue(value: number, abbreviate: boolean) {
  if (abbreviate && value >= 1_000_000) return `${value / 1_000_000}M`
  if (abbreviate && value >= 1_000) return `${Math.floor(value / 1_000)}K`
  return numberFormat.format(value)
}

function ImpactCounter({ stat, index, progress, reducedMotion }: {
  stat: (typeof impactStats)[number]
  index: number
  progress: MotionValue<number>
  reducedMotion: boolean
}) {
  const { icon: Icon, label, target } = stat
  const abbreviate = target >= 1_000_000
  const finalValue = `${formatImpactValue(target, abbreviate)}+`
  const displayValue = useTransform(progress, (value) => (
    value >= 1 ? finalValue : formatImpactValue(Math.floor(value * target), abbreviate)
  ))

  return (
    <div className="flex min-w-0 flex-col px-1.5 text-center even:border-l even:border-white/45 sm:px-3 lg:border-l lg:border-white/45 lg:first:border-l-0">
      <dt data-entrance="up" style={{ '--entrance-delay': `${100 + index * 90}ms` } as CSSProperties} className="home-copy order-last mt-2 text-pretty">
        {label}
      </dt>
      <dd>
        <div data-entrance="scale" aria-hidden="true" style={{ '--entrance-delay': `${index * 90}ms` } as CSSProperties}>
          <Icon strokeWidth={1.6} className="mx-auto mb-3 size-8 text-white sm:size-10" />
        </div>
        <div data-entrance="up" style={{ '--entrance-delay': `${100 + index * 90}ms` } as CSSProperties} className="text-[clamp(1.5rem,5vw,4.25rem)] leading-none font-bold tracking-tight text-[var(--mythri-logo-yellow)] tabular-nums">
          <span className="sr-only">{finalValue}</span>
          {reducedMotion
            ? <span aria-hidden="true">{finalValue}</span>
            : <motion.span aria-hidden="true">{displayValue}</motion.span>}
        </div>
      </dd>
    </div>
  )
}

export default function ImpactSection() {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.25 })
  const reducedMotion = Boolean(useReducedMotion())
  const progress = useMotionValue(0)

  useEffect(() => {
    progress.set(0)
    if (!inView || reducedMotion) return

    const counting = animate(progress, 1, { duration: 1.8, ease: 'easeOut' })
    return () => counting.stop()
  }, [inView, progress, reducedMotion])

  return (
    <section
      ref={section}
      id="our-impact"
      aria-labelledby="impact-heading"
      aria-describedby="impact-figures-note"
      data-entrance-visible={inView}
      className="home-section relative isolate overflow-hidden bg-[#112744] text-white"
    >
      <div aria-hidden="true" data-impact-photo className="pointer-events-none absolute inset-x-0 -inset-y-6">
        <img src={bankingPhoto} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-[center_43%]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#081a32]/85" />

      <div className="home-container relative">
        <h2 id="impact-heading" aria-label="Our Impact in Numbers" className="home-heading text-balance text-center">
          {headingWords.map((word, index) => (
            <span key={word} aria-hidden="true" className={`inline-block overflow-hidden align-bottom ${index === 3 ? 'text-[var(--mythri-logo-yellow)]' : ''}`}>
              <span data-entrance="word" className="inline-block" style={{ '--entrance-delay': `${index * 65}ms` } as CSSProperties}>{word}</span>
              {index < headingWords.length - 1 && '\u00a0'}
            </span>
          ))}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-14 bg-[var(--mythri-logo-yellow)]" />
        <dl className="home-content grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {impactStats.map((stat, index) => <ImpactCounter key={stat.label} stat={stat} index={index} progress={progress} reducedMotion={reducedMotion} />)}
        </dl>
        <p id="impact-figures-note" className="mt-7 text-center text-xs text-white/80">Illustrative figures</p>
      </div>
    </section>
  )
}
