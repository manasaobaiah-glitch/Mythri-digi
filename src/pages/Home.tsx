import HeroSection from '../sections/hero/HeroSection'
import CustomerVoicesSection from '../sections/overview/customer-voices-section'
import GuideSection from '../sections/overview/guide-section'
import ImpactSection from '../sections/overview/impact-section'
import { BlogSection } from '../sections/resources/ResourcesSections'
import FaqSection from '../sections/resources/faq-section'
import ServicesSection from '../sections/services/ServicesSection'
import BankingSolutionsStack from '../sections/why-choose-us/banking-solutions-stack'

export default function Home() {
  return (
    <main className="homepage">
      <HeroSection />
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
