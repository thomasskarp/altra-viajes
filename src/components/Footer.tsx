import { Mail, MapPin } from 'lucide-react'
import {
  ALTRA_CONTACT,
  NAV_ITEMS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/altra'
import { AltraMark } from './AltraMark'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './WhatsAppIcon'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const footerWhatsappHref = buildWhatsAppUrl(
    'Hola Altra Viajes, quiero asesoramiento para mi próximo viaje.'
  )

  return (
    <footer
      id="site-footer"
      className="bg-[#0B1420] text-[#E9E4DA] border-t border-[#D6C6AE]/20"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AltraMark variant="cream" showSlogan size="lg" />
            <p className="font-display mt-6 text-2xl sm:text-3xl font-medium leading-snug text-[#E9E4DA]">
              Organizamos tu viaje <em className="italic font-normal text-[#D6C6AE]">como si fuera el nuestro.</em>
            </p>
            <p className="prose-limit mt-4 text-sm leading-relaxed text-[#B8B4AC]">
              Agencia de viajes con asesoría personalizada desde Resistencia,
              Chaco, acompañándote antes, durante y después de cada experiencia.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={footerWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex min-h-11 items-center gap-2 rounded-xs bg-[#0D534F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E9E4DA] border border-[#198982]/45 hover:bg-[#116b66] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Consultanos por WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C6AE]">
              Secciones
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#B8B4AC] hover:text-[#E9E4DA] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C6AE]">
              Servicios
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#B8B4AC]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicios"
                    className="hover:text-[#E9E4DA] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C6AE]">
              Resistencia, Chaco
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#B8B4AC]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#198982]"
                  aria-hidden="true"
                />
                <a
                  href={ALTRA_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E9E4DA] transition-colors"
                >
                  {ALTRA_CONTACT.addressFull}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#198982]" />
                <a
                  href={footerWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E9E4DA] transition-colors"
                >
                  {ALTRA_CONTACT.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#198982]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${ALTRA_CONTACT.email}`}
                  className="hover:text-[#E9E4DA] transition-colors"
                >
                  {ALTRA_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#198982]" />
                <a
                  href={ALTRA_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E9E4DA] transition-colors"
                >
                  Instagram: {ALTRA_CONTACT.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FacebookIcon className="h-4 w-4 shrink-0 text-[#198982]" />
                <a
                  href={ALTRA_CONTACT.facebookSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E9E4DA] transition-colors"
                >
                  Facebook: {ALTRA_CONTACT.facebookName}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#D6C6AE]/15 pt-7 text-xs text-[#B8B4AC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CURRENT_YEAR} {ALTRA_CONTACT.brandName} · {ALTRA_CONTACT.slogan}
          </p>
          <p>{ALTRA_CONTACT.addressFull}</p>
        </div>
      </div>
    </footer>
  )
}
