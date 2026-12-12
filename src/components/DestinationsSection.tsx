import { ArrowUpRight } from 'lucide-react'
import {
  DESTINATION_COLLECTIONS,
  PLANNING_STEPS,
  buildWhatsAppUrl,
} from '../data/altra'

interface DestinationsSectionProps {
  onSelectDestination?: (destinationTitle: string) => void
}

export function DestinationsSection({
  onSelectDestination,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinos"
      aria-labelledby="destinations-heading"
      className="scroll-mt-28 bg-[#E9E4DA] text-[#0B1420] py-20 sm:py-28 border-b border-[#D6C6AE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Curated Destination Collections (Black Tomato + Thinking Traveller tall portrait cards) */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D534F]">
              Inspiración de viaje
            </p>
            <h2
              id="destinations-heading"
              className="type-section mt-3 font-medium text-[#0B1420]"
            >
              Destinos pensados <em className="italic font-normal text-[#0D534F]">a tu ritmo</em>
            </h2>
          </div>
          <p className="prose-limit text-sm sm:text-base text-[#45505E] md:max-w-md">
            Cada propuesta se diseña desde cero según tus fechas, ciudad de
            salida y estilo de viaje. Elegí una idea o proponenos tu propio
            rumbo.
          </p>
        </div>

        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DESTINATION_COLLECTIONS.map((dest) => (
            <li
              key={dest.id}
              className="photo-card group flex flex-col bg-[#F6F3ED] border border-[#D6C6AE]"
            >
              <div className="relative overflow-hidden bg-[#0B1420]">
                <img
                  src={dest.image}
                  alt={dest.alt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom aspect-[3/4] w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-[#0B1420]/85 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#E9E4DA]">
                  {dest.region}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="type-card-serif font-medium text-[#0B1420]">
                    {dest.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#45505E]">
                    {dest.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#D6C6AE]/70 pt-4">
                  <a
                    href={buildWhatsAppUrl(dest.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D534F] hover:text-[#0B1420] transition-colors"
                  >
                    <span>Consultar</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {onSelectDestination && (
                    <a
                      href="#armar-consulta"
                      onClick={() => onSelectDestination(dest.title)}
                      className="inline-flex min-h-11 items-center text-xs font-medium text-[#45505E] underline decoration-[#D6C6AE] underline-offset-4 hover:text-[#0B1420]"
                    >
                      Cotizar a medida
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* 4-Step Bespoke Advisory Flow (Scott Dunn rhythm + Altra Flecha detail) */}
        <div className="mt-20 border border-[#D6C6AE] bg-[#F6F3ED] p-8 sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-[#D6C6AE] pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D534F]">
                Cómo trabajamos
              </p>
              <h3 className="type-section mt-2 font-medium text-[#0B1420]">
                Cuatro pasos para <em className="italic font-normal text-[#0D534F]">viajar tranquilo</em>
              </h3>
            </div>
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0D534F]">
              <img
                src="./brand/icon-flecha.png"
                alt=""
                width={56}
                height={66}
                loading="lazy"
                className="h-8 w-8 object-contain"
              />
            </div>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PLANNING_STEPS.map((item) => (
              <li key={item.step} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1420] text-xs font-semibold tracking-wider text-[#E9E4DA]">
                    {item.step}
                  </span>
                  <div className="h-px flex-1 bg-[#D6C6AE]" aria-hidden="true" />
                </div>
                <h4 className="mt-5 font-display text-2xl font-medium text-[#0B1420]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#45505E]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
