import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MapPin, Menu, X } from 'lucide-react'
import { ALTRA_CONTACT, NAV_ITEMS, buildWhatsAppUrl } from '../data/altra'
import { AltraMark } from './AltraMark'
import { WhatsAppIcon } from './WhatsAppIcon'

interface NavbarProps {
  activeSection: string
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [isWide, setIsWide] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  const headerRef = useRef<HTMLElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  // Conditional progressive polyfill load for older browsers lacking Popover API
  useEffect(() => {
    if (
      typeof HTMLElement !== 'undefined' &&
      !Object.hasOwn(HTMLElement.prototype, 'popover')
    ) {
      void import('@oddbird/popover-polyfill')
    }
  }, [])

  // Transparent-over-hero -> solid warm cream on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ResizeObserver measurement per modern-web-guidance `navbar` guide
  useLayoutEffect(() => {
    const header = headerRef.current
    const row = rowRef.current
    const menu = menuRef.current
    if (!header || !row || !menu) return

    let rafId = 0
    let measureRafId = 0
    let lastWidth = header.getBoundingClientRect().width
    let wideState = true
    let disposed = false

    const measure = () => {
      if (disposed) return
      header.classList.add('is-measuring')
      const wasOpen = !wideState && menu.matches(':popover-open')

      header.classList.add('is-wide')
      menu.removeAttribute('popover')

      const fits = row.scrollWidth <= row.clientWidth + 1
      wideState = fits

      if (fits) {
        header.classList.add('is-wide')
        menu.removeAttribute('popover')
        setIsWide(true)
        setMenuOpen(false)
      } else {
        header.classList.remove('is-wide')
        menu.setAttribute('popover', 'auto')
        setIsWide(false)
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover()
          } catch {
            // ignore if already open or polyfill pending
          }
        }
      }

      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    measure()

    void document.fonts?.ready.then(() => {
      measure()
    })

    const observer = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width ?? lastWidth
      if (wideState || nextWidth > lastWidth) {
        lastWidth = nextWidth
        cancelAnimationFrame(measureRafId)
        measureRafId = requestAnimationFrame(measure)
      } else {
        lastWidth = nextWidth
      }
    })

    observer.observe(header)

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent
      setMenuOpen(toggleEvent.newState === 'open')
    }
    menu.addEventListener('toggle', onToggle)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      cancelAnimationFrame(measureRafId)
      observer.disconnect()
      menu.removeEventListener('toggle', onToggle)
    }
  }, [])

  const closePopoverIfNarrow = () => {
    const menu = menuRef.current
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover()
      } catch {
        // ignore if closed
      }
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    'Hola Altra Viajes, quiero asesoramiento para planificar mi próximo viaje.'
  )

  return (
    <header
      ref={headerRef}
      className={`site-header ${
        isWide ? 'is-wide' : ''
      } fixed inset-x-0 top-0 z-40 transition-colors duration-150 ${
        scrolled
          ? 'bg-[#F6F3ED]/98 text-[#0B1420] border-b border-[#D6C6AE]/75 backdrop-blur-md shadow-[0_6px_28px_rgba(11,20,32,0.08)]'
          : 'bg-[#0B1420]/42 text-[#E9E4DA] border-b border-[#E9E4DA]/15 backdrop-blur-xs'
      }`}
    >
      {/* Top utility bar (Scott Dunn / Jacada editorial trust cue) */}
      <div className="bg-[#0B1420] text-[#E9E4DA] border-b border-[#D6C6AE]/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs tracking-wide sm:px-6 lg:px-8">
          <a
            href={ALTRA_CONTACT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#D6C6AE] hover:text-[#E9E4DA] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#198982]" aria-hidden="true" />
            <span className="truncate">{ALTRA_CONTACT.addressShort}</span>
          </a>
          <div className="hidden sm:flex items-center gap-5 text-[#D6C6AE]">
            <span>Atención personalizada</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#E9E4DA] hover:text-[#D6C6AE] transition-colors"
            >
              WhatsApp {ALTRA_CONTACT.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={rowRef}
          className="header-row flex min-h-18 items-center justify-between gap-6 py-2.5"
        >
          <a
            href="#inicio"
            aria-label="Altra Viajes - Ir al inicio"
            className="shrink-0 rounded-sm py-1"
          >
            <AltraMark variant={scrolled ? 'emerald' : 'cream'} size="sm" />
          </a>

          <nav
            aria-label="Principal"
            className="flex items-center gap-4 lg:gap-6"
          >
            <ul ref={menuRef} id="site-menu" className="site-menu">
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeSection === item.id
                return (
                  <li key={item.id} className="list-none">
                    <a
                      href={item.href}
                      onClick={closePopoverIfNarrow}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`nav-link relative inline-flex min-h-11 items-center whitespace-nowrap px-2 text-sm font-medium tracking-wide transition-colors ${
                        isWide
                          ? scrolled
                            ? 'text-[#0B1420] hover:text-[#0D534F]'
                            : 'text-[#E9E4DA] hover:text-[#D6C6AE]'
                          : 'w-full justify-between px-3 py-2 text-base text-[#E9E4DA] hover:bg-[#132033]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isCurrent && (
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-2 bottom-1.5 h-0.5 ${
                            isWide
                              ? scrolled
                                ? 'bg-[#0D534F]'
                                : 'bg-[#D6C6AE]'
                              : 'bg-[#198982]'
                          }`}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
              {!isWide && (
                <li className="mt-2 border-t border-[#D6C6AE]/25 pt-3 list-none">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xs bg-[#0D534F] px-4 py-2.5 text-sm font-semibold text-[#E9E4DA] hover:bg-[#116b66] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Consultanos por WhatsApp</span>
                  </a>
                </li>
              )}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden sm:inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xs bg-[#0D534F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#E9E4DA] border border-[#198982]/40 hover:bg-[#116b66] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Consultanos por WhatsApp</span>
            </a>

            <button
              type="button"
              className={`menu-button inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xs border px-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                scrolled
                  ? 'border-[#0B1420]/30 text-[#0B1420] hover:bg-[#E9E4DA]'
                  : 'border-[#E9E4DA]/40 text-[#E9E4DA] hover:bg-[#0B1420]/40'
              }`}
              aria-controls="site-menu"
              aria-expanded={menuOpen}
              {...({
                popovertarget: 'site-menu',
                popovertargetaction: 'toggle',
              } as Record<string, string>)}
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Menú</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
