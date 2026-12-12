import { ArrowUpRight } from 'lucide-react'
import { SERVICES, buildWhatsAppUrl, type ServiceItem } from '../data/altra'

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void
}

function ServiceIcon({ item }: { item: ServiceItem }) {
  if (item.iconPath) {
    return (
      <img
        src={item.iconPath}
        alt=""
        width={64}
        height={64}
        loading="lazy"
        className="h-7 w-7 object-contain"
      />
    )
  }

  // Solid-silhouette inline SVGs matched to Altra's Drive PNG iconography weight
  if (item.lucideIcon === 'shield') {
    return (
      <svg
        className="h-7 w-7 text-[#E9E4DA]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2 4 5.2v6.1c0 5.1 3.4 9.8 8 10.9 4.6-1.1 8-5.8 8-10.9V5.2L12 2Zm-1.1 13.6-3.2-3.2 1.4-1.4 1.8 1.8 4-4 1.4 1.4-5.4 5.4Z" />
      </svg>
    )
  }

  return (
    <svg
      className="h-7 w-7 text-[#E9E4DA]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6Zm7 1.5L18.5 9H13V3.5ZM8 12h8v1.8H8V12Zm0 3.6h8v1.8H8v-1.8Zm0-7.2h3.5v1.8H8V8.4Z" />
    </svg>
  )
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="scroll-mt-28 bg-[#0B1420] text-[#E9E4DA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#D6C6AE]/20 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6C6AE]">
              Nuestros servicios
            </p>
            <h2
              id="services-heading"
              className="type-section mt-3 font-medium text-[#E9E4DA]"
            >
              Acompañamiento integral <em className="italic font-normal text-[#D6C6AE]">en cada tramo</em>
            </h2>
          </div>
          <p className="prose-limit text-sm sm:text-base text-[#B8B4AC] md:max-w-md">
            Resolvemos cada pieza de tu viaje para que solo te dediques a
            disfrutar, tanto en escapadas nacionales como en rutas internacionales.
          </p>
        </div>

        {/* 7 official services with authentic Drive iconography */}
        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service, idx) => {
            const isFeaturedWide = idx === SERVICES.length - 1
            return (
              <li
                key={service.id}
                className={`group flex flex-col justify-between border border-[#D6C6AE]/22 bg-[#132033]/75 p-7 transition-colors hover:border-[#D6C6AE]/60 hover:bg-[#132033] ${
                  isFeaturedWide
                    ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10'
                    : ''
                }`}
              >
                <div
                  className={
                    isFeaturedWide
                      ? 'flex flex-col sm:flex-row sm:items-start gap-6'
                      : ''
                  }
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xs bg-[#0D534F] border border-[#198982]/45">
                      <ServiceIcon item={service} />
                    </div>
                    {!isFeaturedWide && (
                      <span className="text-xs font-medium tracking-[0.2em] text-[#B8B4AC]">
                        0{idx + 1}
                      </span>
                    )}
                  </div>

                  <div className={isFeaturedWide ? '' : 'mt-6'}>
                    <h3 className="type-card-serif font-medium text-[#E9E4DA]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#B8B4AC]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-6 flex flex-wrap items-center gap-4 border-t border-[#D6C6AE]/15 pt-4 ${
                    isFeaturedWide
                      ? 'lg:mt-0 lg:border-t-0 lg:pt-0 lg:shrink-0'
                      : ''
                  }`}
                >
                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D6C6AE] hover:text-[#E9E4DA] transition-colors"
                  >
                    <span>Consultar por WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {onSelectService && (
                    <a
                      href="#armar-consulta"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex min-h-11 items-center text-xs font-medium text-[#B8B4AC] underline decoration-[#D6C6AE]/40 underline-offset-4 hover:text-[#E9E4DA] transition-colors"
                    >
                      Sumar a mi consulta
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
