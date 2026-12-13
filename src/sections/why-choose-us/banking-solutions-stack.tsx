import { useLayoutEffect, useRef } from 'react'
import { bankingSolutions } from '../../data/banking-solutions'
import RevealWords from '../../components/reveal-words'
import WhyChooseUsSection, { BankingPanel } from './WhyChooseUsSection'

export default function BankingSolutionsStack() {
  const stack = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = stack.current
    const firstPanel = container?.firstElementChild
    if (!container || !firstPanel) return

    const updatePanelHeight = () => {
      const height = firstPanel.getBoundingClientRect().height
      container.style.setProperty('--banking-panel-height', `${height}px`)
    }

    updatePanelHeight()
    const observer = new ResizeObserver(updatePanelHeight)
    observer.observe(firstPanel)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={stack} className="banking-panel-stack">
      <WhyChooseUsSection />
      <BankingPanel
        id="how-do-we-solve-it"
        heading={<><RevealWords text="How Do We" />{' '}<span className="text-[var(--mythri-blue)]"><RevealWords text="Solve It?" delay={165} /></span></>}
        entries={bankingSolutions}
        imageFirst
      />
    </div>
  )
}
