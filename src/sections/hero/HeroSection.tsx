import { useEffect, useRef } from 'react'
import RevealWords from '../../components/reveal-words'
import logo from '../../assets/logo.png'
import heroPhoto from '../../assets/hero-merchant-portrait.jpg'
import transferPhoto from '../../assets/hero-counter-payments.jpg'
import educationPhoto from '../../assets/hero-local-finance.jpg'
import '../../css/Hero.css'

function easeRange(progress: number, start: number, end: number) {
  const position = Math.max(0, Math.min(1, (progress - start) / (end - start)))
  return position * position * (3 - 2 * position)
}

export default function HeroSection() {
  const hero = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = hero.current
    const stickyStage = stage.current
    if (!section || !stickyStage) return

    let frame = 0
    let start = 0
    let distance = 0
    let previousProgress = -1

    function update() {
      frame = 0
      if (!section) return

      const progress = distance > 0
        ? Math.max(0, Math.min(1, (window.scrollY - start) / distance))
        : 0

      if (progress === previousProgress) return
      previousProgress = progress

      section.style.setProperty('--hero-progress', String(easeRange(progress, 0, 1)))
      section.style.setProperty('--departure', String(easeRange(progress, 0.04, 0.62)))
      section.style.setProperty('--panel-rise', String(easeRange(progress, 0.06, 0.72)))
      section.style.setProperty('--panel-expand', String(easeRange(progress, 0.28, 0.96)))
      section.style.setProperty('--arrival', String(easeRange(progress, 0.47, 0.97)))
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function measure() {
      if (!section || !stickyStage) return
      const { paddingTop, paddingBottom } = window.getComputedStyle(section)
      const topInset = parseFloat(paddingTop)
      const bottomInset = parseFloat(paddingBottom)
      start = section.getBoundingClientRect().top + window.scrollY + topInset
      distance = section.offsetHeight - stickyStage.offsetHeight - topInset - bottomInset
      scheduleUpdate()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(section)
    observer.observe(stickyStage)
    measure()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
    }
  }, [])

  return (
    <section ref={hero} className="hero" aria-labelledby="hero-heading">
      <div id="hero-services" className="hero-scroll-target" aria-hidden="true" />
      <div ref={stage} className="hero-stage">
        <img className="hero-backdrop" src={heroPhoto} alt="" fetchPriority="high" />
        <div className="hero-opening">
          <img className="hero-logo" src={logo} alt="Mythri DigiTech Solutions" width={859} height={585} />
          <div className="hero-copy" data-hero-intro>
            <h1 id="hero-heading"><RevealWords text="Everyday banking." /><br /> <RevealWords text="Closer to you." delay={110} /></h1>
            <p data-entrance="lines">Send money, pay bills and access Aadhaar-enabled banking at participating local stores.</p>
            <a className="hero-button site-button hero-explore" href="#hero-services">Explore services</a>
          </div>
        </div>

        <div className="hero-panel" aria-hidden="true" />
        <div className="hero-service-heading">
          <h2>Digital banking for everyday needs</h2>
          <p>From sending money home to paying school fees, take care of the essentials in one place.</p>
        </div>

        <div className="hero-cards" aria-label="Mythri DigiTech services">
          <article className="hero-card hero-card-side">
            <img src={transferPhoto} alt="" width={1024} height={1536} />
            <div className="hero-card-label">
              <h3>Domestic Money Transfer</h3>
              <p>Aadhaar Enabled Payment System</p>
            </div>
          </article>
          <article className="hero-card hero-card-main">
            <img src={heroPhoto} alt="" width={1536} height={1024} />
            <div className="hero-card-label">
              <h3>Digital Banking Services</h3>
              <p>At your neighborhood store</p>
            </div>
          </article>
          <article className="hero-card hero-card-side">
            <img src={educationPhoto} alt="" width={1024} height={1536} />
            <div className="hero-card-label">
              <h3>Bill Payments &amp; Recharges</h3>
              <p>Education Fee Payment</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
