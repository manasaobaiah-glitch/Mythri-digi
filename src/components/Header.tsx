import { useEffect, useRef } from 'react'
import { ChevronDown, Menu } from 'lucide-react'
import logo from '../assets/logo-horizontal.png'
import { navigationItems, type NavigationItem } from '../data/navigation'

const destinations: Record<string, string> = {
  Home: '#home',
  'Utility Bill Payments': '#hero-services',
  'Education Fee Payment': '#hero-services',
  'Domestic Money Transfer (DMT)': '#hero-services',
  'Micro ATM (mATM)': '#services',
  'Aadhaar Enabled Payment System (AePS)': '#hero-services',
  'Bharat Bill Payment System (BBPS)': '#hero-services',
  Recharge: '#hero-services',
  'Contact Us': 'mailto:info@mythridigitech.com',
}

const navItem = 'flex min-h-10 items-center gap-1 rounded-lg text-left font-semibold leading-tight focus-visible:outline-2 focus-visible:outline-offset-2'
const navBlue = ' text-[var(--mythri-blue)]'
const activeItem = ' hover:text-[var(--mythri-logo-yellow)] motion-safe:transition-colors motion-safe:duration-200'
const compactItem = ' whitespace-nowrap px-1.5 text-[13px]'
const panelItem = ' px-3 py-2 text-sm'
const disclosure = 'mythri-disclosure motion-safe:[&::details-content]:opacity-0 motion-safe:open:[&::details-content]:opacity-100 motion-safe:[&::details-content]:transition-[opacity,content-visibility] motion-safe:[&::details-content]:[transition-behavior:allow-discrete] motion-safe:[&::details-content]:duration-200'
const summaryClass = ' cursor-pointer list-none [&::-webkit-details-marker]:hidden'
const dropdownPanel = 'absolute top-full mt-2 max-h-[min(70svh,calc(100svh-var(--nav-height)-2rem))] overflow-auto overscroll-contain rounded-2xl border border-black/10 bg-white p-2 shadow-lg shadow-black/10'

function closeMenus(nav: HTMLElement | null) {
  nav?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((menu) => {
    menu.open = false
  })
}

function MenuItem({ item, desktop = false, alignRight = false }: {
  item: NavigationItem
  desktop?: boolean
  alignRight?: boolean
}) {
  const href = destinations[item.label]
  const itemClass = navItem + (desktop ? compactItem : panelItem) + navBlue

  if (!item.children) {
    return (
      <li>
        {href
          ? <a className={itemClass + activeItem} href={href}>{item.label}</a>
          : <span className={itemClass} aria-disabled="true">{item.label}</span>}
      </li>
    )
  }

  return (
    <li>
      <details className={disclosure + (desktop ? ' relative' : '')} name={desktop ? 'mythri-desktop-navigation' : undefined}>
        <summary className={'group ' + itemClass + activeItem + summaryClass}>
          {item.label}
          <ChevronDown aria-hidden="true" size={13} className="shrink-0 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200" />
        </summary>
        <ul className={desktop
          ? dropdownPanel + ' w-72 ' + (alignRight ? 'right-0' : 'left-0')
          : 'ml-3 border-l border-black/10 pb-1 pl-1'}>
          {href && <li><a className={navItem + navBlue + panelItem + activeItem} href={href}>{item.label}</a></li>}
          {item.children.map((child) => <MenuItem key={child.label} item={child} />)}
        </ul>
      </details>
    </li>
  )
}

function LoginButton() {
  return (
    <button
      type="button"
      data-text-control
      disabled
      title="Mythri DigiTech login is not yet available"
      className="inline-flex min-h-10 shrink-0 cursor-default items-center justify-center rounded-full bg-[var(--mythri-logo-yellow)] px-4 text-sm font-semibold text-[#112744]"
    >
      Login
    </button>
  )
}

export default function Header() {
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        closeMenus(nav.current)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [])

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0 [--nav-height:clamp(3.5rem,8vh,4.5rem)] [font-family:'Inter_Tight',system-ui,sans-serif]">
      <nav
        ref={nav}
        aria-label="Main navigation"
        className="pointer-events-auto relative mx-auto flex h-[var(--nav-height)] w-[calc(100%-1.5rem)] max-w-[86rem] translate-y-2.5 items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white px-2.5 shadow-sm motion-safe:animate-[homepage-nav-entrance_480ms_ease-out_both] sm:w-[calc(100%-2.5rem)] sm:translate-y-3 sm:gap-5 sm:px-4"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) closeMenus(nav.current)
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus(nav.current)
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !(event.target instanceof Element)) return
          const menu = event.target.closest<HTMLDetailsElement>('details[open]')
          if (!menu) return
          menu.open = false
          menu.querySelector<HTMLElement>(':scope > summary')?.focus()
        }}
      >
        <a className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 min-[84rem]:translate-x-1" href="#home" aria-label="Mythri DigiTech home">
          <img className="block h-auto max-h-[calc(var(--nav-height)-0.5rem)] w-36 object-contain sm:w-44 min-[84rem]:w-48" src={logo} width={2172} height={724} alt="Mythri DigiTech Solutions" />
        </a>
        <ul className="hidden items-center gap-1.5 min-[84rem]:flex [&>li:first-child]:mr-2 [&>li:not(:last-child)]:-translate-x-[clamp(16px,calc(40vw-521.6px),44px)]">
          {navigationItems.map((item, index) => <MenuItem key={item.label} item={item} desktop alignRight={index >= 6} />)}
          <li className="ml-2"><LoginButton /></li>
        </ul>
        <details className={disclosure + ' min-[84rem]:hidden'}>
          <summary className={navItem + navBlue + activeItem + summaryClass + ' px-2.5'} aria-label="Toggle navigation">
            <Menu aria-hidden="true" size={23} />
          </summary>
          <ul className={dropdownPanel + ' right-0 w-[min(20rem,100%)]'}>
            {navigationItems.map((item) => <MenuItem key={item.label} item={item} />)}
            <li className="px-3 pt-2"><LoginButton /></li>
          </ul>
        </details>
      </nav>
    </header>
  )
}
