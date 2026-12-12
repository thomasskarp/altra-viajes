import { useEffect, useState } from 'react'
import { ALTRA_CONTACT } from '../data/altra'

interface IntroSequenceProps {
  onComplete: () => void
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      onComplete()
      return
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 2650)
    const doneTimer = window.setTimeout(() => onComplete(), 3300)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  const handleSkip = () => {
    setLeaving(true)
    window.setTimeout(() => onComplete(), 250)
  }

  return (
    <div
      aria-label="Presentación de marca Altra Viajes"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1420] text-[#E9E4DA] px-6 select-none ${
        leaving ? 'intro-stage-leaving pointer-events-none' : ''
      }`}
    >
      {/* Subtle ambient deep emerald radial depth behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,83,79,0.28)_0%,rgba(11,20,32,0.94)_62%,#0B1420_100%)]"
      />

      <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-9">
        {/* Animated Altra "A" Mark: White triangle enters first, plane flies up & brakes midway */}
        <div className="intro-mark-shift relative shrink-0">
          <svg
            viewBox="0 0 356 311"
            className="h-32 w-auto sm:h-40 md:h-44 drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            role="img"
            aria-label="Logo Altra Viajes"
          >
            <defs>
              <mask id="altra-intro-mask">
                <rect x="0" y="0" width="356" height="311" fill="white" />
                <g className="intro-plane-carve">
                  <path
                    fill="black"
                    d="M 178 82
                       C 182 88 186 100 187 126
                       L 227 148
                       L 227 154
                       L 189 158
                       C 198 208 220 264 276 300
                       L 276 580
                       L 80 580
                       L 80 300
                       C 136 264 158 208 167 158
                       L 131 154
                       L 131 148
                       L 170 126
                       C 171 100 174 88 178 82 Z"
                  />
                </g>
              </mask>

              <linearGradient id="altra-jet-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#198982" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#D6C6AE" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0B1420" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Stage 1: Cream-white truncated A-triangle */}
            <path
              className="intro-triangle-enter"
              mask="url(#altra-intro-mask)"
              fill="#F6F3ED"
              d="M 135 16 L 221 16 L 347 298 L 9 298 Z"
            />

            {/* Stage 2: Subtle emerald-sand contrail shimmering while plane ascends & brakes */}
            <g className="intro-jet-trail" style={{ pointerEvents: 'none' }}>
              <path
                fill="url(#altra-jet-grad)"
                d="M 176 164 L 180 164 L 194 295 L 162 295 Z"
              />
            </g>
          </svg>
        </div>

        {/* Vertical divider */}
        <div
          aria-hidden="true"
          className="intro-divider-line hidden h-24 w-px bg-[#D6C6AE]/50 sm:block"
        />

        {/* Stage 3: Brand wordmark + Eslogan alongside the formed A */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <p className="intro-wordmark-enter font-display text-4xl font-semibold uppercase tracking-[0.18em] text-[#F6F3ED] sm:text-5xl md:text-6xl">
            {ALTRA_CONTACT.brandName}
          </p>
          <p className="intro-slogan-enter mt-2.5 text-xs font-medium uppercase tracking-[0.28em] text-[#D6C6AE] sm:text-sm">
            {ALTRA_CONTACT.slogan}
          </p>
          <span
            aria-hidden="true"
            className="intro-slogan-enter mt-4 h-0.5 w-14 bg-[#198982]"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 z-10 inline-flex min-h-11 items-center rounded-xs border border-[#D6C6AE]/35 bg-[#0B1420]/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#D6C6AE] hover:border-[#D6C6AE] hover:text-[#F6F3ED] transition-colors cursor-pointer"
      >
        Saltar intro
      </button>
    </div>
  )
}
