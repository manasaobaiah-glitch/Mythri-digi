import ServiceShowcase from '../../components/service-showcase'
import { services } from '../../data/services'

export default function ServicesSection() {
  return (
    <section id="services" className="home-section w-full bg-black py-0" aria-label="Mythri DigiTech financial services">
      <ServiceShowcase slides={services} />
    </section>
  )
}
