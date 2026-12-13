import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const easing = 'power3.out'

type RevealGroup = {
  selector: string
  from: gsap.TweenVars
  at?: number
  stagger?: number
}

const words: RevealGroup = { selector: '[data-entrance="word"]', from: { yPercent: 44, clipPath: 'inset(0% 0% 100% 0% round 0px)' }, stagger: 0.055 }
const lines: RevealGroup = { selector: '[data-entrance="lines"]', from: { y: 12, clipPath: 'inset(0% 0% 100% 0% round 0px)' }, at: 0.2, stagger: 0.1 }
const rise = { y: 24, opacity: 0.25 }
const leftMask = { x: -32, scale: 0.97, clipPath: 'inset(0% 13% 0% 0% round 12px)' }
const rightMask = { x: 32, scale: 0.97, clipPath: 'inset(0% 0% 0% 13% round 12px)' }

function addGroups(scope: Element, timeline: gsap.core.Timeline, groups: RevealGroup[], managed: Set<Element>) {
  for (const { selector, from, at = 0, stagger = 0 } of groups) {
    const nodes = scope.querySelectorAll(selector)
    if (!nodes.length) continue
    nodes.forEach((node) => {
      node.classList.add('gsap-managed')
      managed.add(node)
    })

    const to: gsap.TweenVars = { duration: 0.72, ease: easing, stagger }
    for (const key of Object.keys(from)) {
      to[key] = key === 'scale' || key === 'opacity' ? 1 : key === 'clipPath' ? 'inset(0% 0% 0% 0% round 0px)' : 0
    }
    if (from.clipPath) to.clearProps = 'clipPath'
    timeline.fromTo(nodes, from, to, at)
  }
}

export function useHomepageMotion(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const element = root.current
    if (!element) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const managed = new Set<Element>()
      const scene = (selector: string, groups: RevealGroup[], start = 'top 78%') => {
        const section = element.querySelector(selector)
        if (!section) return
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start, toggleActions: 'play none none reverse' },
        })
        addGroups(section, timeline, groups, managed)
        return timeline
      }

      const hero = element.querySelector('.hero, .home-two-hero')
      if (hero) {
        const opening = gsap.timeline()
        addGroups(hero, opening, [
          words,
          lines,
          { selector: '.hero-backdrop', from: { clipPath: 'inset(3% 0% 3% 0% round 0px)' }, at: 0 },
          { selector: '.home-two-rail-window', from: { ...rise, clipPath: 'inset(9% 0% 9% 0% round 0px)' }, at: 0.16, stagger: 0.075 },
        ], managed)

        const alternateLayout = hero.querySelector('.home-two-layout')
        if (alternateLayout) {
          gsap.to(alternateLayout, {
            y: 32,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 },
          })
        }
      }

      scene('#how-to-use-digital-services', [
        words,
        { selector: '[data-entrance="mask-left"]', from: leftMask, at: 0.1 },
        { selector: 'ol > li', from: { x: 24, opacity: 0.35 }, at: 0.16, stagger: 0.11 },
      ])
      scene('#what-problems-do-we-solve', [
        words,
        { selector: '[data-entrance="mask-right"]', from: rightMask, at: 0.08 },
        { selector: 'ul > li', from: { x: -20, opacity: 0.35 }, at: 0.2, stagger: 0.08 },
      ])
      scene('#how-do-we-solve-it', [
        words,
        { selector: '[data-entrance="mask-left"]', from: leftMask, at: 0.08 },
        { selector: 'ul > li', from: { x: 20, opacity: 0.35 }, at: 0.2, stagger: 0.08 },
      ])
      const stackPanel = element.querySelector('#how-do-we-solve-it')
      if (stackPanel) {
        gsap.fromTo(stackPanel, { '--stack-photo-scale': 1.06 }, {
          '--stack-photo-scale': 1,
          ease: 'none',
          scrollTrigger: { trigger: stackPanel, start: 'top bottom', end: 'top top', scrub: 0.35 },
        })
      }

      scene('#practical-guides', [words, { selector: '[data-entrance="up"]', from: { ...rise, clipPath: 'inset(12% 0% 12% 0% round 0px)' }, at: 0.16, stagger: 0.14 }])
      scene('#faq', [
        words, lines,
        { selector: '[role="search"]', from: { ...rise, scale: 0.975 }, at: 0.26 },
        { selector: '[aria-label="FAQ categories"] > li', from: { x: -18, opacity: 0.45 }, at: 0.3, stagger: 0.075 },
        { selector: '[aria-label$="questions"] > li', from: { x: 20, opacity: 0.4 }, at: 0.34, stagger: 0.085 },
      ])
      scene('#customer-voices', [
        words, lines,
        { selector: '[data-entrance="mask-right"]', from: rightMask, at: 0.05 },
        { selector: '[data-entrance="up"]:is(li)', from: { ...rise, scale: 0.92 }, at: 0.28, stagger: 0.09 },
      ])
      scene('#our-impact', [
        words,
        { selector: 'dd > [data-entrance="scale"]', from: { y: 15, scale: 0.86, opacity: 0.25 }, at: 0.16, stagger: 0.09 },
        { selector: 'dt, dd > [data-entrance="up"]', from: rise, at: 0.25, stagger: 0.05 },
      ])
      const impact = element.querySelector('#our-impact')
      const impactPhoto = impact?.querySelector('[data-impact-photo]')
      if (impact && impactPhoto) {
        gsap.fromTo(impactPhoto, { y: -20 }, {
          y: 20,
          ease: 'none',
          scrollTrigger: { trigger: impact, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        })
      }
      scene('#newsletter-heading', [words], 'top 90%')
      scene('footer', [
        { selector: '[aria-labelledby="newsletter-heading"]', from: { ...rise, scale: 0.98, clipPath: 'inset(4% 0% 4% 0% round 24px)' } },
        lines,
        { selector: '.home-content > [data-entrance="up"]', from: rise, at: 0.28, stagger: 0.1 },
      ], 'top 72%')

      return () => managed.forEach((node) => node.classList.remove('gsap-managed'))
    }, element)

    return () => media.revert()
  }, [root])
}
