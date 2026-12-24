import logoEve from '../assets/logo-eve.svg?raw'
import logoFull from '../assets/logo-eve-forecasting.svg?raw'
import logoSymbol from '../assets/logo-symbol.svg?raw'

const SVGS = {
  full: logoFull,
  short: logoEve,
  symbol: logoSymbol,
} as const

type LogoProps = {
  variant?: keyof typeof SVGS
  className?: string
  label?: string
}

export function Logo({ variant = 'full', className = 'logo', label }: LogoProps) {
  return (
    <span
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: SVGS[variant] }}
    />
  )
}
