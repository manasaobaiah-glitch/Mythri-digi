import HeroSection from '../sections/hero/HeroSection'
import HomeTwoHero from '../sections/hero/home-two-hero'
import CustomerVoicesSection from '../sections/overview/customer-voices-section'
import GuideSection from '../sections/overview/guide-section'
import ImpactSection from '../sections/overview/impact-section'
import { BlogSection } from '../sections/resources/ResourcesSections'
import FaqSection from '../sections/resources/faq-section'
import ServicesSection from '../sections/services/ServicesSection'
import BankingSolutionsStack from '../sections/why-choose-us/banking-solutions-stack'

export default function Home({ alternateHero = false }: { alternateHero?: boolean }) {
  return (
    <main className="homepage">
      {alternateHero ? <HomeTwoHero /> : <HeroSection />}
      <ServicesSection />
      <GuideSection />
      <BankingSolutionsStack />
      <BlogSection />
      <FaqSection />
      <CustomerVoicesSection />
      <ImpactSection />
    </main>
  )
}
