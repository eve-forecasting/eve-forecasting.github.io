import type { Lang, RouteId } from '../lib/i18n'
import { getLocale, SITE, tr } from '../lib/i18n'
import { AppLink } from './AppLink'
import { Logo } from './Logo'

export function Footer({ lang }: { lang: Lang }) {
  const locale = getLocale(lang)
  const f = locale.footer

  return (
    <footer className="rodape">
      <div className="caixa rodape-grade">
        <div className="rodape-marca">
          <Logo variant="full" className="logo logo--rodape" />
          <p>{tr(f.tagline, lang)}</p>
        </div>

        <nav className="rodape-col" aria-label={f.navigationLabel}>
          <h2>{f.siteTitle}</h2>
          <ul>
            {SITE.footerRoutes.map((id) => {
              const routeId = id as RouteId
              return (
                <li key={routeId}>
                  <AppLink to={`route:${routeId}`} lang={lang}>
                    {tr(locale.nav.links[routeId], lang)}
                  </AppLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="rodape-col">
          <h2>{f.contactTitle}</h2>
          <ul>
            <li>
              <AppLink to={locale.common.feedCta.to} lang={lang}>
                {tr(f.telegramLabel, lang)}
              </AppLink>
            </li>
          </ul>
          <h2 className="rodape-subtitulo">{f.legalTitle}</h2>
          <ul>
            <li>
              <AppLink to={f.privacyTo} lang={lang}>
                {tr(f.privacyLabel, lang)}
              </AppLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="caixa rodape-fim">
        <p>{tr(f.noCookies, lang)}</p>
        <p className="rodape-aviso">{tr(f.ageNotice, lang)}</p>
        <p>{tr(f.copyright, lang)}</p>
      </div>
    </footer>
  )
}
