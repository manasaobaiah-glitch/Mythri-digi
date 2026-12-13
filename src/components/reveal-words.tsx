import type { CSSProperties } from 'react'

export default function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, index) => (
          <span key={index}>
            {index > 0 && ' '}
            <span data-entrance="word" className="inline-block" style={{ '--entrance-delay': `${delay + 55 * index}ms` } as CSSProperties}>{word}</span>
          </span>
        ))}
      </span>
    </>
  )
}
