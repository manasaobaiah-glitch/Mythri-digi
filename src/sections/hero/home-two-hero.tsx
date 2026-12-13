import type { CSSProperties } from 'react'
import RevealWords from '../../components/reveal-words'
import { homeTwoPhotoColumns } from '../../data/home-two-photos'
import '../../css/home-two-hero.css'

type PhotoColumn = (typeof homeTwoPhotoColumns)[number]

function HeroPhotoColumn({ photos, index }: { photos: PhotoColumn; index: number }) {
  const reverse = index % 2 === 1

  return (
    <div
      className="home-two-rail"
      data-direction={reverse ? 'down' : 'up'}
      style={{
        '--rail-column': index < 2 ? index + 1 : index + 2,
        '--rail-delay': `${-index * 5}s`,
        '--rail-border': reverse ? 'var(--mythri-logo-yellow)' : 'var(--mythri-blue)',
        '--rail-entrance-delay': `${index * 65}ms`,
      } as CSSProperties}
    >
      <div className="home-two-rail-window overflow-hidden">
        <div className="home-two-track">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="home-two-photo-set" data-copy={copy > 0 ? 'duplicate' : undefined}>
              {photos.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={768}
                  height={768}
                  decoding="async"
                  className="block aspect-square w-full rounded-[clamp(0.65rem,1.4vw,1.5rem)] border-2 border-[var(--rail-border)] object-cover"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HomeTwoHero() {
  return (
    <section aria-labelledby="home-two-heading" className="home-two-hero relative grid min-h-svh items-center overflow-hidden bg-[#080b13] text-white [font-family:'Inter_Tight',system-ui,sans-serif]">
      <div className="home-two-layout">
        <div data-hero-intro className="home-two-copy relative z-10 px-2 text-center sm:px-4">
          <h1 id="home-two-heading" className="text-balance text-[clamp(2.4rem,5vw,5.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.045em]">
            <span className="block"><RevealWords text="Everyday banking." /></span>
            <span className="block"><RevealWords text="Closer to you." delay={110} /></span>
          </h1>
          <p data-entrance="lines" className="mx-auto mt-5 max-w-[37ch] text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
            Withdraw cash, send money, and pay bills with help from your neighborhood retailer.
          </p>
          <a href="#services" className="home-button site-button hero-explore mt-8 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Explore Our Services
          </a>
        </div>
        {homeTwoPhotoColumns.map((photos, index) => <HeroPhotoColumn key={photos[0]} photos={photos} index={index} />)}
      </div>
      <span id="hero-services" aria-hidden="true" className="pointer-events-none absolute bottom-0" />
    </section>
  )
}
