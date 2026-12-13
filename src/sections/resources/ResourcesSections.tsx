import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { blogGuides } from '../../data/resources'
import RevealWords from '../../components/reveal-words'
import '../../css/blog-guides.css'

type BlogGuide = (typeof blogGuides)[number]

function BlogCard({ guide, repeated }: { guide: BlogGuide; repeated: boolean }) {
  return (
    <li className="w-[var(--blog-card-width)] shrink-0">
      <article
        tabIndex={repeated ? undefined : 0}
        aria-label={guide.title}
        className="group @container relative block h-[calc(var(--blog-card-base-width)*0.625)] overflow-hidden rounded-xl bg-[#313438] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#146ef5]"
      >
        <img
          src={guide.image}
          alt={guide.alt}
          width={1536}
          height={1024}
          decoding="async"
          className="block size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
        <div className="blog-guide-overlay absolute inset-0 flex flex-col items-center justify-center gap-[15px] bg-white p-[25px] text-center text-[#252b33] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-300">
          <h3 className="home-card-heading tracking-tight @max-[22rem]:text-[clamp(0.9375rem,5.4cqw,1.25rem)] text-[var(--mythri-blue)]">{guide.title}</h3>
          <p className="text-[clamp(0.75rem,5cqw,0.8125rem)] leading-tight @min-[22rem]:hidden">{guide.shortDescription}</p>
          <p className="home-copy hidden @max-[25rem]:text-sm @min-[22rem]:block">{guide.description}</p>
        </div>
      </article>
    </li>
  )
}

function BlogRow({ guides, reverse = false }: { guides: readonly BlogGuide[]; reverse?: boolean }) {
  return (
    <div className="blog-guide-row overflow-hidden" data-direction={reverse ? 'reverse' : 'normal'}>
      <div className="blog-guide-track flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
            className="blog-guide-sequence flex shrink-0 gap-[var(--blog-gap)] pr-[var(--blog-gap)]"
          >
            {guides.map((guide) => <BlogCard key={guide.title} guide={guide} repeated={copy > 0} />)}
          </ul>
        ))}
      </div>
    </div>
  )
}

export function BlogSection() {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.12 })

  return (
    <section
      ref={section}
      id="practical-guides"
      aria-labelledby="practical-guides-heading"
      data-entrance-visible={inView}
      className="home-section scroll-mt-20 overflow-hidden bg-[#1f2225] text-white [--blog-card-base-width:clamp(17rem,34vw,42rem)] [--blog-card-width:calc(var(--blog-card-base-width)*0.85)] [--blog-gap:clamp(0.75rem,1.5vw,1.5rem)]"
    >
      <h2 id="practical-guides-heading" className="home-container home-heading text-center text-balance">
        <RevealWords text="Practical Guides to Digital Finance" />
      </h2>
      <div className="home-content space-y-[var(--blog-gap)]">
        <div data-entrance="up" className="[--entrance-delay:110ms]">
          <BlogRow guides={blogGuides.slice(0, 2)} />
        </div>
        <div data-entrance="up" className="[--entrance-delay:220ms]">
          <BlogRow guides={blogGuides.slice(2)} reverse />
        </div>
      </div>
    </section>
  )
}
