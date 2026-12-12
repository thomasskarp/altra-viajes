import { ABOUT_PARAGRAPHS, BRAND_PILLARS, buildWhatsAppUrl } from '../data/altra'
import { WhatsAppIcon } from './WhatsAppIcon'

export function AboutSection() {
  const aboutWhatsappHref = buildWhatsAppUrl(
    'Hola Altra Viajes, quiero hablar con un asesor para empezar a planificar un viaje.'
  )

  return (
    <section
      id="quienes-somos"
      aria-labelledby="about-heading"
      className="scroll-mt-28 bg-[#F6F3ED] text-[#0B1420] py-20 sm:py-28 border-b border-[#D6C6AE]/60"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D534F]">
            Quiénes somos
          </p>
          <h2
            id="about-heading"
            className="type-section mt-3 font-medium text-[#0B1420]"
          >
            Tu viaje, <em className="italic font-normal text-[#0D534F]">como si fuera el nuestro</em>
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-2xl space-y-5 border-t border-[#D6C6AE] pt-10">
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`leading-relaxed ${
                index === 0
                  ? 'text-lg sm:text-xl font-medium text-[#0B1420]'
                  : 'text-base text-[#273446]'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Official Brand Attributes from Manual de Marca */}
        <div className="mx-auto mt-10 max-w-2xl border-t border-[#D6C6AE] pt-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#45505E]">
                Lo que guía cada asesoramiento
              </p>
              <ul
                role="list"
                className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3"
              >
                {BRAND_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0B1420]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[#0D534F]"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <img
              src="./brand/logo-emerald.png"
              alt=""
              width={370}
              height={323}
              loading="lazy"
              className="hidden sm:block h-11 w-auto shrink-0 object-contain opacity-90"
            />
          </div>

          <div className="mt-9">
            <a
              href={aboutWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex min-h-12 items-center gap-2.5 rounded-xs bg-[#0B1420] px-6 py-3 text-sm font-semibold text-[#E9E4DA] hover:bg-[#0D534F] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Hablá con nuestro equipo</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
