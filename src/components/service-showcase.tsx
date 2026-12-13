import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import type { KeyboardEvent } from 'react'
import type { ServiceSlide } from '../types/services'
import RevealWords from './reveal-words'

type ServiceShowcaseProps = {
  slides: readonly [ServiceSlide, ...ServiceSlide[]]
}

const pill = 'home-button rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'

function ServiceVideo({ slide, active, preload, play, stationary }: {
  slide: ServiceSlide
  active: boolean
  preload: boolean
  play: boolean
  stationary: boolean
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [hasFrame, setHasFrame] = useState(false)

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (play) {
      void element.play().catch(() => {})
    } else {
      element.pause()
    }
  }, [play, preload])

  return (
    <div aria-hidden="true" className={'absolute inset-0 bg-black motion-safe:transition-opacity motion-safe:duration-500 ' + (active ? 'z-10 opacity-100' : 'opacity-0 motion-safe:delay-300')}>
      <img src={slide.posterSrc} alt="" width={960} height={540} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      <video
        ref={video}
        src={preload ? slide.videoSrc : undefined}
        poster={slide.posterSrc}
        preload={preload ? (active ? 'auto' : 'metadata') : 'none'}
        muted
        autoPlay={play}
        loop
        playsInline
        onPlaying={() => setHasFrame(true)}
        onError={() => setHasFrame(false)}
        className={'absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-300 ' + (hasFrame && !stationary ? 'opacity-100' : 'opacity-0')}
      />
    </div>
  )
}

export default function ServiceShowcase({ slides }: ServiceShowcaseProps) {
  const showcase = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const instanceId = useId()
  const reducedMotion = Boolean(useReducedMotion())
  const isVisible = useInView(showcase, { amount: 0.12 })
  const nearViewport = useInView(showcase, { margin: '350px 0px', once: true })
  const activeSlide = slides[activeIndex]

  useLayoutEffect(() => {
    const panel = panelRefs.current[activeIndex]
    if (!panel || !isVisible || reducedMotion) return

    const elements = Array.from(panel.querySelectorAll('[data-entrance]'))
    elements.forEach((node) => node.classList.add('gsap-managed'))
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } })
      timeline
        .fromTo('[data-entrance="word"]', { yPercent: 42, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.045 })
        .fromTo('[data-entrance="lines"]', { y: 12, clipPath: 'inset(0 0 100% 0)' }, { y: 0, clipPath: 'inset(0 0 0% 0)', clearProps: 'clipPath' }, 0.14)
        .fromTo('[data-entrance="up"]', { y: 10, scale: 0.97, opacity: 0.35 }, { y: 0, scale: 1, opacity: 1 }, 0.24)
    }, panel)
    return () => {
      context.revert()
      elements.forEach((node) => node.classList.remove('gsap-managed'))
    }
  }, [activeIndex, isVisible, reducedMotion])

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = {
      ArrowLeft: (index - 1 + slides.length) % slides.length,
      ArrowRight: (index + 1) % slides.length,
      Home: 0,
      End: slides.length - 1,
    }[event.key]

    if (nextIndex === undefined) return
    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div ref={showcase} className="relative isolate flex min-h-[max(39rem,96svh)] w-full flex-col overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {slides.map((slide, index) => (
          <ServiceVideo
            key={slide.id}
            slide={slide}
            active={index === activeIndex}
            preload={nearViewport && !reducedMotion}
            play={index === activeIndex && isVisible && nearViewport && !reducedMotion}
            stationary={reducedMotion}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-b from-black/90 via-transparent to-black/70" />
      <div
        role="tablist"
        aria-label="Financial services"
        className="home-container relative z-30 order-last mt-auto flex flex-wrap justify-center gap-2 pb-[clamp(1.5rem,6svh,3.5rem)]"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            ref={(element) => { tabRefs.current[index] = element }}
            id={instanceId + '-tab-' + slide.id}
            role="tab"
            type="button"
            data-text-control
            aria-selected={index === activeIndex}
            aria-controls={instanceId + '-panel-' + slide.id}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            className={pill + ' relative isolate cursor-pointer border border-white/80 bg-black/35 text-white backdrop-blur-sm aria-selected:text-[var(--mythri-blue)] hover:bg-[var(--mythri-logo-yellow)] hover:text-[#112744] motion-safe:transition-colors'}
          >
            {index === activeIndex && <motion.span aria-hidden="true" layoutId={reducedMotion ? undefined : instanceId + '-active-tab'} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-white" />}
            {slide.tab}
          </button>
        ))}
      </div>
      <div className="home-container relative z-20 grid pt-[clamp(5.25rem,9svh,7rem)]">
        {slides.map((slide, index) => {
          const active = index === activeIndex

          return (
            <div
              key={slide.id}
              ref={(element) => { panelRefs.current[index] = element }}
              id={instanceId + '-panel-' + slide.id}
              role="tabpanel"
              aria-labelledby={instanceId + '-tab-' + slide.id}
              aria-hidden={!active}
              inert={!active}
              className={'col-start-1 row-start-1 ' + (active ? '' : 'pointer-events-none')}
            >
              <motion.div
                data-entrance-visible={active && isVisible}
                initial={false}
                animate={{ opacity: active ? 1 : 0, y: reducedMotion || active ? 0 : 8 }}
                transition={{ duration: reducedMotion ? 0 : 0.36, ease: 'easeOut' }}
                className="mx-auto max-w-3xl text-center"
              >
                <h2 className="home-heading text-balance"><RevealWords text={slide.title} /></h2>
                <p data-entrance="lines" className="home-copy home-intro text-balance [--entrance-delay:145ms]">{slide.description}</p>
                <button
                  type="button"
                  data-entrance="up"
                  className={pill + ' home-content cursor-pointer [--entrance-delay:220ms]'}
                  aria-haspopup="dialog"
                  onClick={() => dialog.current?.showModal()}
                >
                  {slide.action}
                </button>
              </motion.div>
            </div>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={instanceId + '-dialog-title'}
        className="fixed inset-0 m-auto w-[min(34rem,calc(100%-2rem))] rounded-3xl bg-[#f3f6f8] p-6 text-[#17191b] backdrop:bg-black/65 sm:p-8"
      >
        <h3 id={instanceId + '-dialog-title'} className="home-subheading">{activeSlide.tab}</h3>
        <ul className="home-copy home-intro list-disc space-y-2 pl-5">
          {activeSlide.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <form method="dialog">
          <button className={pill + ' home-content cursor-pointer focus-visible:outline-black'}>Close</button>
        </form>
      </dialog>
    </div>
  )
}
