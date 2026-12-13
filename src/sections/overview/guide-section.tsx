import { useId, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { BatteryFull, ChevronLeft, ChevronRight, CircleCheck, Signal, Wifi } from 'lucide-react'
import logo from '../../assets/logo.png'
import { guideSteps } from '../../data/guide-steps'
import RevealWords from '../../components/reveal-words'

type GuideStep = (typeof guideSteps)[number]

const arrowClass = 'grid size-10 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-12'

function GuidePhone({ step, reducedMotion }: { step: GuideStep; reducedMotion: boolean }) {
  const Icon = step.id === 'receipt' ? CircleCheck : step.icon

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-[10/20.4] w-full max-w-[17.5rem] rounded-[2.35rem] border border-[#52535a] bg-[#090a0d] p-[5px] ring-1 ring-black shadow-[0_26px_55px_#06070a95,inset_0_1px_2px_#ffffff55] sm:rounded-[2.7rem] sm:p-[7px] lg:max-w-[18.25rem]"
    >
      <span className="absolute top-[25%] -left-[3px] h-[8%] w-[2px] rounded-l bg-[#52535a]" />
      <span className="absolute top-[35%] -left-[3px] h-[8%] w-[2px] rounded-l bg-[#52535a]" />
      <span className="absolute top-[32%] -right-[3px] h-[13%] w-[2px] rounded-r bg-[#52535a]" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#f6f8fc] text-[#101d32] sm:rounded-[2.2rem]">
        <div className="relative flex h-[9%] shrink-0 items-center justify-between bg-white px-[7%] text-[9px] font-semibold sm:text-[11px]">
          <span>9:41</span>
          <span className="absolute top-[21%] left-1/2 h-[48%] w-[29%] -translate-x-1/2 rounded-full bg-[#08090b] after:absolute after:top-1/2 after:right-[13%] after:size-[5px] after:-translate-y-1/2 after:rounded-full after:bg-[#263453]" />
          <span className="flex items-center gap-0.5"><Signal size={10} /><Wifi size={10} /><BatteryFull size={13} /></span>
        </div>
        <div className="flex h-[12%] shrink-0 items-center border-b border-[#e3e8ef] bg-white px-[7%]">
          <img src={logo} alt="" className="h-[90%] w-auto object-contain" />
        </div>
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: reducedMotion ? 0 : 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reducedMotion ? 0 : -15 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
              className="absolute inset-0 flex flex-col px-[7%] pt-[7%]"
            >
              <div className={`grid size-[clamp(1.9rem,4vw,2.85rem)] place-items-center rounded-xl ${step.id === 'receipt' ? 'bg-[#e4f5eb] text-[#087146]' : 'bg-[#dceaff] text-[#155ab5]'}`}>
                <Icon className="size-[52%]" />
              </div>
              <p className="mt-[6%] text-[clamp(0.92rem,2vw,1.35rem)] leading-tight font-semibold tracking-tight">{step.previewTitle}</p>
              <ul className="mt-[6%] divide-y divide-[#e3e8ef] rounded-xl bg-white px-[5%] shadow-sm">
                {step.previewItems.map((item, index) => (
                  <li key={item} className="flex items-center justify-between gap-1.5 py-[7%] text-[clamp(0.52rem,1.2vw,0.78rem)] leading-tight font-medium">
                    <span>{item}</span>
                    {step.id === 'choose'
                      ? <ChevronRight className="size-3 shrink-0 text-[#155ab5]" />
                      : <span className={`h-1.5 shrink-0 rounded-full bg-[#d7e1ef] ${index === 1 ? 'w-[19%]' : 'w-[24%]'}`} />}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="absolute bottom-[2%] left-1/2 h-[3px] w-[34%] -translate-x-1/2 rounded-full bg-[#101218]" />
      </div>
    </div>
  )
}

export default function GuideSection() {
  const indicatorId = useId()
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.12 })
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = Boolean(useReducedMotion())
  const step = guideSteps[activeIndex]

  function move(offset: number) {
    setActiveIndex((index) => (index + offset + guideSteps.length) % guideSteps.length)
  }

  return (
    <section ref={section} id="how-to-use-digital-services" aria-labelledby="digital-guide-heading" data-entrance-visible={inView} className="home-section scroll-mt-24 overflow-x-clip bg-[#252830] text-white">
      <div className="home-container">
        <h2 id="digital-guide-heading" className="home-heading text-balance">
          <RevealWords text="How to Use Digital Services" />
        </h2>

        <div className="home-content grid items-center gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
          <div data-entrance="mask-left" className="mx-auto grid w-full max-w-[34rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-6">
            <button type="button" aria-label="Previous step" onClick={() => move(-1)} className={arrowClass}>
              <ChevronLeft aria-hidden="true" size={32} strokeWidth={1.5} />
            </button>
            <GuidePhone step={step} reducedMotion={reducedMotion} />
            <button type="button" aria-label="Next step" onClick={() => move(1)} className={arrowClass}>
              <ChevronRight aria-hidden="true" size={32} strokeWidth={1.5} />
            </button>
          </div>

          <ol aria-label="Guide steps" className="space-y-2 sm:space-y-3">
            {guideSteps.map(({ id, icon: Icon, title, description }, index) => (
              <li key={id} data-entrance="right" style={{ '--entrance-delay': `${120 + index * 90}ms` } as CSSProperties}>
                <button
                  type="button"
                  aria-current={activeIndex === index ? 'step' : undefined}
                  onClick={() => setActiveIndex(index)}
                  className="relative grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-5 sm:p-6"
                >
                  {activeIndex === index && <motion.span aria-hidden="true" layoutId={reducedMotion ? undefined : indicatorId} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute inset-0 rounded-2xl inset-ring-2 inset-ring-white" />}
                  <Icon aria-hidden="true" size={24} className="mt-0.5 shrink-0" />
                  <span>
                    <span className="home-subheading block">{title}</span>
                    <span className="home-copy home-intro block">{description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="sr-only" aria-live="polite">Step {activeIndex + 1} of {guideSteps.length}. {step.title}</p>
      </div>
    </section>
  )
}
