import { useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useHomepageMotion } from '../components/use-homepage-motion'
import Home from './Home'

export default function App({ pathname }: { pathname: string }) {
  const page = useRef<HTMLDivElement>(null)
  useHomepageMotion(page)

  return (
    <div ref={page} id="home" className="[&_.hero-logo]:invisible">
      <Header />
      <Home alternateHero={/^\/home-2\/?$/.test(pathname)} />
      <Footer />
    </div>
  )
}
