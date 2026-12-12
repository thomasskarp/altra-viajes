import { useCallback, useEffect, useState } from 'react'
import { NAV_ITEMS } from './data/altra'
import { IntroSequence } from './components/IntroSequence'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { DestinationsSection } from './components/DestinationsSection'
import { PaymentsAndContactSection } from './components/PaymentsAndContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [activeSection, setActiveSection] = useState<string>('inicio')
  const [selectedService, setSelectedService] = useState<string>('Paquetes turísticos')
  const [selectedDestination, setSelectedDestination] = useState<string>('')

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[#F6F3ED] text-[#0B1420]">
      {!introDone && <IntroSequence onComplete={handleIntroComplete} />}

      <a href="#contenido-principal" className="skip-link visually-hidden">
        Ir al contenido principal
      </a>

      <Navbar activeSection={activeSection} />

      <main id="contenido-principal" tabIndex={-1}>
        <Hero introDone={introDone} />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <DestinationsSection onSelectDestination={setSelectedDestination} />
        <PaymentsAndContactSection
          service={selectedService}
          onServiceChange={setSelectedService}
          destination={selectedDestination}
          onDestinationChange={setSelectedDestination}
        />
      </main>

      <Footer />
    </div>
  )
}
