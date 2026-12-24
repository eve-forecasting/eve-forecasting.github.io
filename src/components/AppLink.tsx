import type { AnchorHTMLAttributes, ReactNode } from 'react'
import type { Lang } from '../lib/i18n'
import { getLocale, resolveHref, tr } from '../lib/i18n'

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  lang: Lang
  children: ReactNode
}

export function AppLink({ to, lang, children, ...rest }: AppLinkProps) {
  const { href, external } = resolveHref(to, lang)
  const locale = getLocale(lang)

  return (
    <a
      href={href}
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external ? (
        <span className="sr-only"> ({tr(locale.common.externalLabel, lang)})</span>
      ) : null}
    </a>
  )
}
