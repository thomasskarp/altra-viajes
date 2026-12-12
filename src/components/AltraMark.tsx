interface AltraMarkProps {
  variant?: 'cream' | 'emerald' | 'navy'
  showSlogan?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const LOGO_SRC = {
  cream: './brand/logo-cream.png',
  emerald: './brand/logo-emerald.png',
  navy: './brand/logo-navy.png',
} as const

export function AltraMark({
  variant = 'cream',
  showSlogan = false,
  size = 'md',
}: AltraMarkProps) {
  const isLightText = variant === 'cream'
  const imgSize =
    size === 'lg'
      ? 'h-12 w-auto'
      : size === 'sm'
        ? 'h-8 w-auto'
        : 'h-10 w-auto'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src={LOGO_SRC[variant]}
        alt=""
        width={370}
        height={323}
        className={`${imgSize} shrink-0 object-contain`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase ${
            isLightText ? 'text-[#E9E4DA]' : 'text-[#0B1420]'
          }`}
        >
          Altra Viajes
        </span>
        <span
          className={`mt-1 text-[0.65rem] font-medium tracking-[0.22em] uppercase ${
            isLightText ? 'text-[#D6C6AE]' : 'text-[#0D534F]'
          }`}
        >
          {showSlogan ? 'El mundo en tus manos' : 'Travel Experts'}
        </span>
      </span>
    </span>
  )
}
