import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Search } from 'lucide-react'
import { faqCategories, faqItems } from '../../data/faq'
import type { FaqCategory, FaqItem } from '../../types/faq'

const headingWords = ['Have', 'questions?', 'We', 'have', 'answers.']

function FaqQuestion({ item, index, expanded, onToggle }: {
  item: FaqItem
  index: number
  expanded: boolean
  onToggle: () => void
}) {
  const questionId = `faq-question-${item.id}`
  const answerId = `faq-answer-${item.id}`

  return (
    <li data-entrance="right" style={{ '--entrance-delay': `${index * 85}ms` } as CSSProperties} className="border-b border-white/15">
      <h3>
        <button
          id={questionId}
          type="button"
          data-text-control
          aria-expanded={expanded}
          aria-controls={answerId}
          onClick={onToggle}
          className="home-button-label group flex w-full cursor-pointer items-center justify-between gap-4 border-l-2 border-transparent py-4 pl-3 text-left font-semibold text-white hover:text-[var(--mythri-logo-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mythri-logo-yellow)] aria-expanded:border-[var(--mythri-logo-yellow)] aria-expanded:text-[var(--mythri-logo-yellow)] motion-safe:transition-colors motion-safe:duration-300 sm:py-5"
        >
          <span>{item.question}</span>
          <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center">
            <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
            <span className="absolute h-3.5 w-0.5 rounded-full bg-current group-aria-expanded:rotate-90 group-aria-expanded:opacity-0 motion-safe:transition-[rotate,opacity] motion-safe:duration-300" />
          </span>
        </button>
      </h3>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!expanded}
        className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-[350ms] motion-safe:ease-out ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className={`home-copy max-w-[65ch] pb-5 pl-3 pr-7 text-[#ccd6e4] motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${expanded ? 'opacity-100' : 'opacity-0 motion-safe:translate-y-2'}`}>
            {item.answer}
          </p>
        </div>
      </div>
    </li>
  )
}

export default function FaqSection() {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.15 })
  const reducedMotion = useReducedMotion()
  const [category, setCategory] = useState<FaqCategory>('General')
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  function matchingItems(group: FaqCategory) {
    return faqItems[group].filter(({ question, answer }) => {
      const searchableText = `${group} ${question} ${answer}`.toLowerCase()
      return searchTerms.every((term) => searchableText.includes(term))
    })
  }

  const visibleItems = matchingItems(category)

  return (
    <section
      ref={section}
      id="faq"
      aria-labelledby="faq-heading"
      data-entrance-visible={inView}
      className="home-section scroll-mt-20 overflow-x-clip bg-[#112744] text-white"
    >
      <div className="home-container">
        <header className="mx-auto max-w-3xl text-center">
          <h2 id="faq-heading" aria-label="Have questions? We have answers." className="home-heading text-balance">
            {headingWords.map((word, index) => (
              <span key={word} aria-hidden="true" className={`inline-block overflow-hidden align-bottom ${index > 1 ? 'text-[var(--mythri-logo-yellow)]' : ''}`}>
                <span data-entrance="word" className="inline-block pb-[0.08em]" style={{ '--entrance-delay': `${index * 55}ms` } as CSSProperties}>{word}</span>
                {index < headingWords.length - 1 && '\u00a0'}
              </span>
            ))}
          </h2>
          <p data-entrance="lines" className="home-copy home-intro mx-auto max-w-lg text-pretty text-[#ccd6e4] [--entrance-delay:160ms]">
            Find answers to common questions about Mythri DigiTech’s banking and payment services.
          </p>
          <div role="search" aria-label="Frequently asked questions" data-entrance="up" className="home-content relative mx-auto max-w-lg [--entrance-delay:220ms]">
            <label htmlFor="faq-search" className="sr-only">Search questions and answers</label>
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#ccd6e4]" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setExpandedId(null)
              }}
              placeholder="Search questions"
              className="w-full rounded-lg border border-white/30 bg-transparent py-3 pr-3 pl-10 text-white placeholder:text-[#ccd6e4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mythri-logo-yellow)]"
            />
          </div>
        </header>

        <div className="home-content grid gap-6 md:grid-cols-[minmax(9rem,1fr)_3fr] md:gap-12">
          <ul aria-label="FAQ categories" data-entrance="left" className="flex flex-wrap items-start gap-2 md:flex-col md:gap-1">
            {faqCategories.map((group) => (
              <li key={group} className="md:w-full">
                <button
                  type="button"
                  data-text-control
                  aria-pressed={category === group}
                  onClick={() => {
                    setCategory(group)
                    setExpandedId(null)
                  }}
                  className="home-button-label flex cursor-pointer items-center gap-2 border-b-2 border-transparent px-2.5 py-2 text-left font-semibold text-[#ccd6e4] hover:text-[var(--mythri-logo-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mythri-logo-yellow)] aria-pressed:border-[var(--mythri-logo-yellow)] aria-pressed:text-[var(--mythri-logo-yellow)] motion-safe:transition-colors motion-safe:duration-300 md:w-full md:justify-between md:border-b-0 md:border-l-2 md:px-3 md:py-3"
                >
                  {group}
                  {searchTerms.length > 0 && <span className="text-xs tabular-nums">({matchingItems(group).length})</span>}
                </button>
              </li>
            ))}
          </ul>

          <div className="min-w-0">
            <p role="status" className="sr-only">{visibleItems.length} {visibleItems.length === 1 ? 'question' : 'questions'} in {category}</p>
            <motion.ul
              key={category}
              aria-label={`${category} questions`}
              initial={inView && !reducedMotion ? { opacity: 0.45, x: 12 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeOut' }}
              className="border-t border-white/15"
            >
              {visibleItems.map((item, index) => (
                <FaqQuestion
                  key={item.id}
                  item={item}
                  index={index}
                  expanded={expandedId === item.id}
                  onToggle={() => setExpandedId((current) => current === item.id ? null : item.id)}
                />
              ))}
            </motion.ul>
            {visibleItems.length === 0 && <p className="home-copy py-5 text-[#ccd6e4]">No matches in {category}. Try another category or search term.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
