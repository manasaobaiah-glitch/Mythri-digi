import { useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useHomepageMotion } from '../components/use-homepage-motion'
import Home from './Home'

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  useHomepageMotion(page)

  return (
    <div ref={page} id="home" className="[&_.hero-logo]:invisible">
      <Header />
      <Home />
      <Footer />
    </div>
  )
}
