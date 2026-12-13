import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { MapPin, Smartphone, Store, UsersRound } from 'lucide-react'
import indiaMap from '../../assets/india-state-boundaries.svg'
import { sampleLocations } from '../../data/customer-voices'
import '../../css/customer-voices.css'

const headingLines = [
  ['Voices', 'from', 'Every'],
  ['Corner', 'We', 'Serve'],
]

const descriptionLines = [
  'Explore everyday banking through the experiences',
  'of customers, retailers, and communities across India.',
]

const features = [
  { label: 'Communities Empowered', icon: UsersRound },
  { label: 'Local Businesses Growing', icon: Store },
  { label: 'Digital Inclusion', icon: Smartphone },
]

type Location = (typeof sampleLocations)[number]

function LocationPreview({ location }: { location: Location }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
      style={{ '--marker-x': location.x + '%', '--marker-y': location.y + '%' } as CSSProperties}
      data-placement={location.y < 40 ? 'below' : 'above'}
      className="voices-location-preview pointer-events-none z-20 grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border-2 border-[var(--mythri-logo-yellow)] bg-white p-2.5 shadow-lg shadow-[#112744]/15"
    >
      <img src={location.photo} alt="" width={96} height={96} className="size-16 rounded-lg object-cover sm:size-24" />
      <div>
        <p className="home-card-heading flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-[var(--mythri-logo-yellow)]" />
          {location.state}
        </p>
        <p className="mt-1.5 text-sm leading-snug text-[#33465d]">{location.description}</p>
      </div>
    </motion.div>
  )
}

function VoicesMap() {
  const artwork = useRef<HTMLDivElement>(null)
  const nearMap = useInView(artwork, { margin: '320px 0px', once: true })
  const reducedMotion = useReducedMotion()
  const [outline, setOutline] = useState('')
  const [selected, setSelected] = useState<Location | null>(sampleLocations[0])
  const [hovered, setHovered] = useState<Location | null>(null)
  const active = hovered ?? selected

  useEffect(() => {
    if (!nearMap || reducedMotion) return
    const abort = new AbortController()
    // Only the bundled boundary asset is loaded into the drawing layer.
    void fetch(indiaMap, { signal: abort.signal }).then(async (response) => {
      if (response.ok) {
        const svg = await response.text()
        if (!abort.signal.aborted && svg.includes('<svg')) setOutline(svg.slice(svg.indexOf('<svg')))
      }
    }).catch(() => {})
    return () => abort.abort()
  }, [nearMap, reducedMotion])

  useLayoutEffect(() => {
    const map = artwork.current
    if (!outline || !map || reducedMotion) return
    const paths = Array.from(map.querySelectorAll('path'))
    const lengths = paths.map((path) => path.getTotalLength())
    const context = gsap.context(() => {
      gsap.fromTo(paths, {
        fillOpacity: 0.16,
        strokeDasharray: (index) => lengths[index],
        strokeDashoffset: (index) => lengths[index],
      }, {
        fillOpacity: 1, strokeDashoffset: 0, duration: 0.95, stagger: 0.008, ease: 'power2.inOut',
        scrollTrigger: { trigger: map, start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, map)
    return () => context.revert()
  }, [outline, reducedMotion])

  return (
    <div data-entrance="mask-right" className="min-w-0" onKeyDown={(event) => {
      if (event.key === 'Escape') {
        setSelected(null)
        setHovered(null)
      }
    }}>
      <figure className="relative isolate">
        <div className="relative aspect-[10/11]">
          <div aria-hidden="true" className="absolute inset-[11%] rounded-full border border-[var(--mythri-logo-yellow)]/35 bg-[#fff9ec]" />
          <div ref={artwork} className="relative size-full">
            {outline && !reducedMotion
              ? <div role="img" aria-label="India with state and union territory boundaries" data-map-artwork className="size-full [&_svg]:block [&_svg]:size-full" dangerouslySetInnerHTML={{ __html: outline }} />
              : <img src={indiaMap} width={1000} height={1100} loading="lazy" alt="India with state and union territory boundaries" className="block size-full" />}
          </div>
          {sampleLocations.map((location, index) => (
            <button
              key={location.state}
              type="button"
              data-text-control
              aria-label={'Show sample story for ' + location.state}
              aria-controls="voices-location-details"
              aria-pressed={selected === location}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(location) }}
              onPointerLeave={() => setHovered(null)}
              onClick={() => { setSelected(location); setHovered(null) }}
              style={{ left: location.x + '%', top: location.y + '%' }}
              className="absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#112744] sm:size-9"
            >
              <span aria-hidden="true" className="voices-marker-pulse absolute size-4 rounded-full bg-[var(--mythri-logo-yellow)] sm:size-5" style={{ animationDelay: (-0.27 * index) + 's' }} />
              <span aria-hidden="true" className={'relative grid size-3.5 place-items-center rounded-full bg-[var(--mythri-logo-yellow)] shadow-[0_0_0_4px_#f0aa2f35] sm:size-5' + (active === location ? ' ring-2 ring-white' : '')}>
                <span className="size-1 rounded-full bg-white sm:size-1.5" />
              </span>
            </button>
          ))}
        </div>
        <div id="voices-location-details" aria-live="polite" aria-atomic="true" className="pointer-events-none mt-3 min-h-28 lg:absolute lg:inset-0 lg:z-20 lg:mt-0">
          {active && <LocationPreview key={active.state} location={active} />}
        </div>
      </figure>
    </div>
  )
}

export default function CustomerVoicesSection() {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.15 })

  return (
    <section
      ref={section}
      id="customer-voices"
      aria-labelledby="customer-voices-heading"
      data-entrance-visible={inView}
      className="home-section overflow-x-clip bg-white text-[#112744]"
    >
      <div className="home-container grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div data-entrance="left" className="min-w-0">
          <h2 id="customer-voices-heading" aria-label="Voices from Every Corner We Serve" className="home-heading text-[var(--mythri-blue)]">
            {headingLines.map((line, lineIndex) => (
              <span key={line[0]} aria-hidden="true" className="block">
                {line.map((word, wordIndex) => (
                  <span key={word} className="inline-block overflow-hidden align-bottom">
                    <span data-entrance="word" className={'inline-block pb-[0.08em]' + (lineIndex === 1 && wordIndex > 0 ? ' text-[var(--mythri-logo-yellow)]' : '')} style={{ '--entrance-delay': ((lineIndex * 3 + wordIndex) * 55) + 'ms' } as CSSProperties}>
                      {word}
                    </span>
                    {wordIndex < line.length - 1 && '\u00a0'}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <div aria-hidden="true" className="mt-2 h-1 w-24 rounded-full bg-[var(--mythri-logo-yellow)]" />
          <p className="home-copy home-intro text-pretty">
            {descriptionLines.map((line, index) => <span key={line} data-entrance="lines" className="block" style={{ '--entrance-delay': (270 + index * 75) + 'ms' } as CSSProperties}>{line}{' '}</span>)}
          </p>
          <ul className="home-content grid grid-cols-3 divide-x divide-[#112744]/20 text-center">
            {features.map(({ icon: Icon, label }, index) => (
              <li key={label} data-entrance="up" className="min-w-0 px-1.5 text-[0.6875rem] font-semibold leading-tight [overflow-wrap:anywhere] sm:px-3 sm:text-sm" style={{ '--entrance-delay': (340 + index * 85) + 'ms' } as CSSProperties}>
                <Icon aria-hidden="true" strokeWidth={1.7} className={'mx-auto mb-2 size-7 sm:size-9 ' + (index === 1 ? 'text-[var(--mythri-logo-yellow)]' : 'text-[var(--mythri-blue)]')} />
                {label}
              </li>
            ))}
          </ul>
          <p className="home-intro text-sm text-[#475970]">Sample locations and stories. Mythri DigiTech service coverage is unverified.</p>
        </div>
        <VoicesMap />
      </div>
    </section>
  )
}
