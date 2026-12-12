import { useId, useRef, useState } from 'react'
import { Banknote, Building2, CheckCircle2 } from 'lucide-react'
import {
  ALTRA_CONTACT,
  PAYMENT_METHODS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/altra'
import { WhatsAppIcon } from './WhatsAppIcon'

interface PaymentsAndContactSectionProps {
  service: string
  onServiceChange: (val: string) => void
  destination: string
  onDestinationChange: (val: string) => void
}

export function PaymentsAndContactSection({
  service,
  onServiceChange,
  destination,
  onDestinationChange,
}: PaymentsAndContactSectionProps) {
  const [name, setName] = useState('')
  const [dates, setDates] = useState('')
  const [passengers, setPassengers] = useState('2 adultos')
  const [notes, setNotes] = useState('')

  const [nameError, setNameError] = useState('')
  const [destinationError, setDestinationError] = useState('')
  const [submittedMessage, setSubmittedMessage] = useState('')

  const nameInputRef = useRef<HTMLInputElement>(null)
  const destInputRef = useRef<HTMLInputElement>(null)

  const nameHintId = useId()
  const nameErrId = useId()
  const destHintId = useId()
  const destErrId = useId()

  const visibleNameError = name.trim() ? '' : nameError
  const visibleDestinationError = destination.trim() ? '' : destinationError

  const validateName = (val: string) => {
    if (!val.trim()) {
      return 'Ingresá tu nombre para personalizar la atención.'
    }
    return ''
  }

  const validateDestination = (val: string) => {
    if (!val.trim()) {
      return 'Indicá un destino o idea de viaje (ej. Caribe, Bariloche, Europa).'
    }
    return ''
  }

  const buildCustomInquiry = () => {
    const lines = [
      `Hola Altra Viajes, soy ${name.trim()}.`,
      `Quiero consultar por: ${service}.`,
      `Destino o idea: ${destination.trim()}.`,
      dates.trim() ? `Fechas aproximadas: ${dates.trim()}.` : '',
      passengers.trim() ? `Pasajeros: ${passengers.trim()}.` : '',
      notes.trim() ? `Comentarios: ${notes.trim()}` : '',
    ].filter(Boolean)
    return lines.join(' ')
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const nextNameErr = validateName(name)
    const nextDestErr = validateDestination(destination)
    setNameError(nextNameErr)
    setDestinationError(nextDestErr)

    if (nextNameErr) {
      nameInputRef.current?.focus()
      return
    }
    if (nextDestErr) {
      destInputRef.current?.focus()
      return
    }

    const message = buildCustomInquiry()
    setSubmittedMessage(message)
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {/* Formas de pago band (Brief §5) in signature Verde Esmeralda #0D534F */}
      <section
        id="formas-de-pago"
        aria-labelledby="payments-heading"
        className="scroll-mt-28 bg-[#0D534F] text-[#E9E4DA] py-16 sm:py-20 border-b border-[#D6C6AE]/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6C6AE]">
                Formas de pago
              </p>
              <h2
                id="payments-heading"
                className="type-section mt-3 font-medium text-[#E9E4DA]"
              >
                Opciones claras <em className="italic font-normal text-[#D6C6AE]">y flexibles</em>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E9E4DA]/88">
                Coordinamos la modalidad que mejor se adapte a tu viaje con total
                transparencia desde el primer presupuesto.
              </p>
            </div>

            <ul
              role="list"
              className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {PAYMENT_METHODS.map((method, index) => (
                <li
                  key={method.title}
                  className="flex flex-col justify-between border border-[#D6C6AE]/35 bg-[#093d3a]/85 p-6"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xs bg-[#0B1420]/55 text-[#D6C6AE]">
                      {index === 2 ? (
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Banknote className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium text-[#E9E4DA]">
                      {method.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E9E4DA]/82">
                      {method.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contacto: focused centered WhatsApp Consultation Builder */}
      <section
        id="contacto"
        aria-labelledby="contact-heading"
        className="scroll-mt-28 bg-[#F6F3ED] text-[#0B1420] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D534F]">
              Contacto
            </p>
            <h2
              id="contact-heading"
              className="type-section mt-3 font-medium text-[#0B1420]"
            >
              Empecemos a planificar <em className="italic font-normal text-[#0D534F]">tu próximo destino</em>
            </h2>
          </div>

          <div
            id="armar-consulta"
            className="scroll-mt-32 mt-10 border border-[#D6C6AE] bg-[#E9E4DA]/55 p-7 sm:p-10"
          >
            <h3 className="font-display text-3xl font-medium text-[#0B1420]">
              Armá tu consulta rápida
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#45505E]">
              Completá estos datos y abrimos un chat de WhatsApp con tu consulta
              lista para que podamos responderte con opciones reales.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-heading"
              className="mt-7 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consulta-nombre"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Nombre y apellido <span aria-hidden="true">*</span>
                  </label>
                  <p id={nameHintId} className="mt-0.5 text-xs text-[#45505E]">
                    Para dirigirnos a vos al responder.
                  </p>
                  <input
                    ref={nameInputRef}
                    id="consulta-nombre"
                    name="nombre"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (nameError) setNameError('')
                    }}
                    onBlur={(e) => {
                      if (e.target.value || nameError) {
                        setNameError(validateName(e.target.value))
                      }
                    }}
                    aria-describedby={
                      visibleNameError
                        ? `${nameHintId} ${nameErrId}`
                        : nameHintId
                    }
                    aria-invalid={visibleNameError ? 'true' : undefined}
                    className="altra-field-input mt-1.5"
                  />
                  {visibleNameError && (
                    <p
                      id={nameErrId}
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#9e2a2b]"
                    >
                      {visibleNameError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consulta-servicio"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Servicio principal
                  </label>
                  <p className="mt-0.5 text-xs text-[#45505E]">
                    Podés combinar varios servicios luego por chat.
                  </p>
                  <select
                    id="consulta-servicio"
                    name="servicio"
                    value={service}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="altra-field-input mt-1.5"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consulta-destino"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Destino o idea de viaje <span aria-hidden="true">*</span>
                  </label>
                  <p id={destHintId} className="mt-0.5 text-xs text-[#45505E]">
                    Ej: Punta Cana, Río de Janeiro, Patagonia, Europa.
                  </p>
                  <input
                    ref={destInputRef}
                    id="consulta-destino"
                    name="destino"
                    type="text"
                    required
                    enterKeyHint="next"
                    value={destination}
                    onChange={(e) => {
                      onDestinationChange(e.target.value)
                      if (destinationError) setDestinationError('')
                    }}
                    onBlur={(e) => {
                      if (e.target.value || destinationError) {
                        setDestinationError(validateDestination(e.target.value))
                      }
                    }}
                    aria-describedby={
                      visibleDestinationError
                        ? `${destHintId} ${destErrId}`
                        : destHintId
                    }
                    aria-invalid={visibleDestinationError ? 'true' : undefined}
                    className="altra-field-input mt-1.5"
                  />
                  {visibleDestinationError && (
                    <p
                      id={destErrId}
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#9e2a2b]"
                    >
                      {visibleDestinationError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consulta-fechas"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Fechas aproximadas
                  </label>
                  <p className="mt-0.5 text-xs text-[#45505E]">
                    Mes, quincena o cantidad de noches estimadas.
                  </p>
                  <input
                    id="consulta-fechas"
                    name="fechas"
                    type="text"
                    enterKeyHint="next"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    className="altra-field-input mt-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consulta-pasajeros"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Cantidad de pasajeros
                  </label>
                  <select
                    id="consulta-pasajeros"
                    name="pasajeros"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="altra-field-input mt-1.5"
                  >
                    <option value="1 adulto">1 adulto</option>
                    <option value="2 adultos">2 adultos</option>
                    <option value="Familia con menores">
                      Familia con menores
                    </option>
                    <option value="Grupo de amigos">Grupo de amigos</option>
                    <option value="A confirmar">A confirmar</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consulta-notas"
                    className="block text-sm font-semibold text-[#0B1420]"
                  >
                    Preferencias opcionales
                  </label>
                  <input
                    id="consulta-notas"
                    name="notas"
                    type="text"
                    enterKeyHint="done"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="altra-field-input mt-1.5"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-primary inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xs bg-[#0D534F] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#E9E4DA] hover:bg-[#116b66] transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Enviar consulta por WhatsApp</span>
                </button>

                <a
                  href={`mailto:${ALTRA_CONTACT.email}?subject=${encodeURIComponent(
                    `Consulta Altra Viajes — ${service}`
                  )}`}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[#0B1420] underline decoration-[#0D534F]/50 underline-offset-4 hover:text-[#0D534F]"
                >
                  O escribir por correo electrónico
                </a>
              </div>

              <div role="status" aria-live="polite">
                {submittedMessage && (
                  <div className="mt-3 flex items-start gap-3 border border-[#0D534F]/35 bg-[#F6F3ED] p-4 text-sm text-[#0B1420]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0D534F]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Preparamos tu mensaje para WhatsApp.
                      </p>
                      <p className="mt-1 text-xs text-[#45505E]">
                        Si no se abrió la ventana automáticamente,{' '}
                        <a
                          href={buildWhatsAppUrl(submittedMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0D534F] underline"
                        >
                          hacé clic acá para abrir WhatsApp
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
