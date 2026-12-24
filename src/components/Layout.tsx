import type { ReactNode } from 'react'
import type { Lang, RouteId } from '../lib/i18n'
import { getLocale } from '../lib/i18n'
import { Footer } from './Footer'
import { Header } from './Header'

type LayoutProps = {
  lang: Lang
  currentRouteId?: RouteId
  switchRouteId?: RouteId
  children: ReactNode
}

export function Layout({ lang, currentRouteId, switchRouteId, children }: LayoutProps) {
  const nav = getLocale(lang).nav

  return (
    <>
      <div className="progresso" aria-hidden="true" />
      <a className="pular" href="#conteudo">
        {nav.skipLink}
      </a>
      <Header lang={lang} currentRouteId={currentRouteId} switchRouteId={switchRouteId} />
      <main id="conteudo" className={currentRouteId ? `pagina pagina--${currentRouteId}` : 'pagina pagina--notfound'} tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} />
    </>
  )
}
