import { useEffect, useState } from 'react'
import { ArrowDownRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { ALTRA_CONTACT, HERO_SLIDES, buildWhatsAppUrl } from '../data/altra'
import { WhatsAppIcon } from './WhatsAppIcon'

interface HeroProps {
  introDone: boolean
}

export function Hero({ introDone }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const totalSlides = HERO_SLIDES.length
  const currentSlide = HERO_SLIDES[activeIndex]
  const nextIndex = (activeIndex + 1) % totalSlides
  const prevIndex = (activeIndex - 1 + totalSlides) % totalSlides

  useEffect(() => {
    if (!introDone || paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [introDone, paused, totalSlides])

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }

  const heroWhatsappHref = buildWhatsAppUrl(
    `Hola Altra Viajes, vi su web y quiero consultar para viajar a ${currentSlide.destination} (${currentSlide.travelStyle.toLowerCase()}).`
  )

  return (
    <section
      id="inicio"
      className="relative bg-[#0B1420] text-[#E9E4DA]"
      aria-labelledby="hero-heading"
    >
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Destinos por el mundo"
        className="relative min-h-[92svh] flex items-end overflow-hidden"
      >
        {/* Render only active + adjacent slides to keep initial LCP fast while crossfading smoothly */}
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex
          const isAdjacent = idx === nextIndex || idx === prevIndex || idx === 0
          if (!isCurrent && !isAdjacent) return null

          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              width={1344}
              height={756}
              {...(idx === 0
                ? ({ fetchpriority: 'high' } as Record<string, string>)
                : { loading: 'lazy' })}
              decoding="async"
              aria-hidden={!isCurrent}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          )
        })}

        {/* Calibrated Azul Noche directional scrim preserving bright destination details on center-right */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 z-1
            bg-gradient-to-t from-[#0B1420]/95 via-[#0B1420]/55 to-[#0B1420]/25
            lg:bg-[linear-gradient(75deg,rgba(11,20,32,0.92)_0%,rgba(11,20,32,0.64)_38%,rgba(11,20,32,0.18)_74%,rgba(11,20,32,0.12)_100%)]
          "
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-40 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            {/* Left primary copy */}
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6C6AE]">
                {ALTRA_CONTACT.brandName} · Destinos en todo el mundo
              </p>

              <h1
                id="hero-heading"
                className="type-hero mt-3 font-medium text-[#E9E4DA]"
              >
                El mundo <em className="italic font-normal text-[#D6C6AE]">en tus manos</em>
              </h1>

              <p className="prose-limit mt-5 text-base sm:text-lg leading-relaxed text-[#E9E4DA]/92">
                Organizamos tu viaje como si fuera el nuestro: vuelos, hoteles,
                paquetes, traslados, asistencia y asesoramiento real para viajar
                en pareja, en familia, con amigos o por tu cuenta.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={heroWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xs bg-[#0D534F] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#E9E4DA] border border-[#198982]/55 hover:bg-[#116b66] transition-colors shadow-[0_10px_30px_rgba(11,20,32,0.4)]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Consultanos por WhatsApp</span>
                </a>

                <a
                  href="#servicios"
                  className="btn-outline inline-flex min-h-13 items-center justify-center gap-2 rounded-xs border border-[#E9E4DA]/75 bg-[#0B1420]/45 px-6 py-3.5 text-sm font-medium tracking-wide text-[#E9E4DA] backdrop-blur-xs hover:bg-[#E9E4DA] hover:text-[#0B1420] transition-colors"
                >
                  <span>Ver servicios</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right discrete carousel controls & live destination tag */}
            <div className="flex flex-col items-start lg:items-end gap-3">
              <div
                aria-live="off"
                className="border border-[#D6C6AE]/35 bg-[#0B1420]/75 px-4 py-2.5 backdrop-blur-sm"
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D6C6AE]">
                  {String(activeIndex + 1).padStart(2, '0')} / {totalSlides} · {currentSlide.travelStyle}
                </p>
                <p className="mt-0.5 font-display text-xl font-medium text-[#E9E4DA]">
                  {currentSlide.destination}{' '}
                  <span className="text-sm font-sans font-normal text-[#B8B4AC]">
                    — {currentSlide.country}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Destino anterior"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xs border border-[#D6C6AE]/40 bg-[#0B1420]/75 text-[#E9E4DA] hover:border-[#D6C6AE] hover:bg-[#0D534F] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                  className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xs border border-[#D6C6AE]/40 bg-[#0B1420]/75 px-3 text-xs font-medium uppercase tracking-wider text-[#E9E4DA] hover:border-[#D6C6AE] hover:bg-[#0D534F] transition-colors cursor-pointer"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {paused ? 'Reanudar' : 'Pausar'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente destino"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xs border border-[#D6C6AE]/40 bg-[#0B1420]/75 text-[#E9E4DA] hover:border-[#D6C6AE] hover:bg-[#0D534F] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* 20-step progress bar selector */}
          <div
            className="mt-7 grid grid-cols-10 sm:grid-cols-20 gap-1.5"
            role="group"
            aria-label="Seleccionar destino del carrusel"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver ${slide.destination} (${slide.travelStyle})`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="group relative flex h-6 items-center cursor-pointer focus-visible:outline-offset-2"
                >
                  <span
                    className={`block h-0.5 w-full transition-colors ${
                      isCurrent
                        ? 'h-1 bg-[#D6C6AE]'
                        : 'bg-[#E9E4DA]/30 group-hover:bg-[#E9E4DA]/65'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
