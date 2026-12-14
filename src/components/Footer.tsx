import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import logo from '../assets/logo-horizontal.png'
import newsletterPhoto from '../assets/blog-micro-atm.jpg'
import RevealWords from './reveal-words'

const footerGroups = [
  {
    title: 'Services',
    links: [
      ['Assisted banking', '#services'],
      ['Domestic money transfer', '#hero-services'],
      ['Bill payments and recharges', '#hero-services'],
      ['Education fee payments', '#hero-services'],
    ],
  },
  {
    title: 'Quick Links',
    links: [
      ['Home', '#home'],
      ['How digital services work', '#how-to-use-digital-services'],
      ['Practical guides', '#practical-guides'],
      ['Our impact', '#our-impact'],
    ],
  },
] as const

const linkClass = 'rounded-sm text-[#243750] hover:text-[var(--mythri-logo-yellow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mythri-blue)] motion-safe:transition-colors motion-safe:duration-300'
const whatsApp = 'https://wa.me/919030702223'
const socialIconClass = 'grid size-9 place-items-center rounded-full border border-[#112744]/15 text-[var(--mythri-blue)] hover:border-[var(--mythri-logo-yellow)] hover:text-[var(--mythri-logo-yellow)] active:border-[var(--mythri-logo-yellow)] active:text-[var(--mythri-logo-yellow)] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:transition-[color,border-color,translate] motion-safe:duration-300'

const socialIcons = [
  { name: 'Facebook', path: 'M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5H17V4a17 17 0 0 0-2.3-.2C12.4 3.8 11 5.2 11 7.7V10H8.5v3H11v8z' },
  { name: 'Instagram', path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.7a2.8 2.8 0 0 0-2.8 2.8v9a2.8 2.8 0 0 0 2.8 2.8h9a2.8 2.8 0 0 0 2.8-2.8v-9a2.8 2.8 0 0 0-2.8-2.8Zm4.5 2.7a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 1.7a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Zm4.8-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z' },
  { name: 'LinkedIn', path: 'M6.1 8.1a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM4.5 9.5h3.2v10H4.5Zm5.3 0h3.1v1.4h.1a3.4 3.4 0 0 1 3.1-1.7c3.3 0 3.9 2 3.9 4.6v5.7h-3.2v-5c0-1.2 0-2.6-1.7-2.6s-2.1 1.3-2.1 2.5v5.1H9.8Z' },
  { name: 'YouTube', path: 'M21.5 7.8a2.4 2.4 0 0 0-1.7-1.7C18.3 5.7 12 5.7 12 5.7s-6.3 0-7.8.4a2.4 2.4 0 0 0-1.7 1.7A25 25 0 0 0 2 12a25 25 0 0 0 .5 4.2 2.4 2.4 0 0 0 1.7 1.7c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.4 2.4 0 0 0 1.7-1.7A25 25 0 0 0 22 12a25 25 0 0 0-.5-4.2ZM10 9l5.2 3L10 15z' },
  { name: 'X', path: 'M17.3 4H20l-5.9 6.8L21 20h-5.4l-4.2-5.5L6.6 20H4l6.2-7.2L3.6 4h5.5l3.8 5zm-.9 14.5h1.5L8.3 5.5H6.7z' },
]

function NewsletterBanner() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section aria-labelledby="newsletter-heading" data-entrance="up" className="relative isolate overflow-hidden rounded-3xl bg-[#073e79] px-5 py-8 text-white sm:p-8 lg:px-12 lg:py-11">
      <img src={newsletterPhoto} alt="" width={1536} height={1024} loading="lazy" decoding="async" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_35%] lg:w-3/5" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#073e79] via-[#073e79]/95 to-[#005eb9]/75" />
      <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div>
          <h2 id="newsletter-heading" className="home-heading text-balance"><RevealWords text="Keep up with Mythri DigiTech" /></h2>
          <p data-entrance="lines" className="home-copy home-intro max-w-[38ch] text-white/90 [--entrance-delay:200ms]">Service updates and practical tips for everyday digital banking.</p>
        </div>
        <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
          <label htmlFor="footer-newsletter-email" className="sr-only">Email address</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="footer-newsletter-email"
              type="email"
              autoComplete="email"
              required
              aria-describedby="newsletter-status"
              placeholder="Your email address"
              className="home-copy min-h-11 w-full min-w-0 rounded-full bg-white px-4 text-[#112744] placeholder:text-[#52647b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mythri-logo-yellow)]"
            />
            <button type="submit" data-text-control style={{ backgroundColor: 'var(--mythri-logo-yellow)', color: '#000000' }} className="home-button shrink-0 cursor-pointer rounded-full border border-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Subscribe
            </button>
          </div>
          <p id="newsletter-status" role="status" className="mt-3 min-h-5 text-sm leading-snug text-white/90">
            {submitted ? 'Sign-up could not be completed. Your email was not sent.' : ''}
          </p>
        </form>
      </div>
    </section>
  )
}

function FooterLinks({ group, index }: { group: (typeof footerGroups)[number]; index: number }) {
  return (
    <nav aria-label={group.title} data-entrance="up" className={index === 0 ? '[--entrance-delay:90ms]' : '[--entrance-delay:180ms]'}>
      <h2 className="home-subheading text-[var(--mythri-blue)]">{group.title}</h2>
      <ul className="home-copy home-intro space-y-2.5">
        {group.links.map(([label, href]) => (
          <li key={label}><a href={href} className={linkClass}>{label}</a></li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  const footer = useRef<HTMLElement>(null)
  const columns = useRef<HTMLDivElement>(null)
  const footerInView = useInView(footer, { amount: 0.12 })
  const columnsInView = useInView(columns, { amount: 0.12 })

  return (
    <footer ref={footer} className="home-section bg-white py-[50px] text-[#243750]">
      <div className="home-container">
        <div data-entrance-visible={footerInView}>
          <NewsletterBanner />
        </div>
        <div ref={columns} data-entrance-visible={columnsInView} className="home-content grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1.2fr]">
          <div data-entrance="up">
            <a href="#home" aria-label="Mythri DigiTech home" className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mythri-blue)]">
              <img src={logo} alt="Mythri DigiTech Solutions Private Limited" width={2172} height={724} className="h-auto w-44 max-w-full sm:w-52" />
            </a>
            <p className="home-copy home-intro max-w-[30ch]">Explore everyday digital banking and payment services.</p>
            <ul aria-label="Social media and messaging" className="home-intro flex flex-wrap gap-2">
              {socialIcons.map(({ name, path }) => (
                <li key={name}>
                  <span title={name + ' profile link unavailable'} role="img" aria-label={name + ' profile link unavailable'} className={socialIconClass}>
                    <svg aria-hidden="true" className="size-[1.05rem]" fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24"><path d={path} /></svg>
                  </span>
                </li>
              ))}
              <li>
                <a href={whatsApp} aria-label="Contact Mythri DigiTech on WhatsApp" className={socialIconClass + ' focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mythri-blue)]'}>
                  <MessageCircle aria-hidden="true" className="size-[1.05rem]" />
                </a>
              </li>
            </ul>
          </div>

          {footerGroups.map((group, index) => <FooterLinks key={group.title} group={group} index={index} />)}

          <div data-entrance="up" className="[--entrance-delay:270ms]">
            <h2 className="home-subheading text-[var(--mythri-blue)]">Help &amp; Contact</h2>
            <ul className="home-copy home-intro space-y-2.5">
              <li><a href="#faq" className={linkClass}>Frequently asked questions</a></li>
              <li className="flex items-start gap-2">
                <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--mythri-blue)]" />
                <a href="mailto:info@mythridigitech.com" className={linkClass + ' [overflow-wrap:anywhere]'}>info@mythridigitech.com</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--mythri-blue)]" />
                <a href="tel:+919030702223" className={linkClass}>+91 90307 02223</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--mythri-blue)]" />
                <address className="not-italic">4th Floor, H.No. 13-3-9/407, Chaitanyapuri Colony, Hanuman Nagar, Saroornagar, Hyderabad 500060, Telangana</address>
              </li>
            </ul>
          </div>
        </div>

        <div className="home-content grid justify-items-start gap-3 border-t border-[var(--mythri-logo-yellow)] pt-5 text-left text-sm md:grid-cols-3 md:items-center md:justify-items-center md:text-center">
          <p className="md:justify-self-start">© 2026 Mythri DigiTech</p>
          <p>Designed by <a href="https://sunseaz.com" className={linkClass + ' font-semibold'}>sunseaz.com</a></p>
          <a href="#home" style={{ backgroundColor: 'var(--mythri-logo-yellow)', color: '#000000' }} className="group home-button gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mythri-blue)] md:justify-self-end">
            Back to Top <ArrowUp aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  )
}
