import type { Lang, RouteId } from '../lib/i18n'
import { getLocale, getPath, LANGS, SITE, tr } from '../lib/i18n'
import { AppLink } from './AppLink'
import { Logo } from './Logo'

type HeaderProps = {
  lang: Lang
  currentRouteId?: RouteId
  switchRouteId?: RouteId
}

function LanguageSwitch({ lang, routeId }: { lang: Lang; routeId: RouteId }) {
  const nav = getLocale(lang).nav

  return (
    <div className="idioma" role="group" aria-label={nav.languageLabel}>
      {LANGS.map((code) => {
        const entry = SITE.languages.find((item) => item.code === code)
        const htmlLang = entry?.htmlLang ?? code
        const label = nav.languageNames[code]

        if (code === lang) {
          return (
            <span key={code} className="idioma-atual" lang={htmlLang} aria-current="true">
              {label}
            </span>
          )
        }

        return (
          <a
            key={code}
            href={getPath(routeId, code)}
            lang={htmlLang}
            hrefLang={htmlLang}
            aria-label={nav.switchTo[code]}
          >
            {label}
          </a>
        )
      })}
    </div>
  )
}

export function Header({ lang, currentRouteId, switchRouteId }: HeaderProps) {
  const locale = getLocale(lang)
  const nav = locale.nav
  const targetRoute = switchRouteId ?? currentRouteId ?? 'home'

  const links = SITE.navOrder.map((id) => {
    const routeId = id as RouteId
    return {
      routeId,
      label: tr(nav.links[routeId], lang),
      current: routeId === currentRouteId,
    }
  })

  return (
    <header className="cabecalho">
      <div className="caixa cabecalho-in">
        <AppLink to="route:home" lang={lang} className="marca" aria-label={nav.brandHomeLabel}>
          <Logo variant="short" className="logo logo--cabecalho logo--curto" />
          <Logo variant="full" className="logo logo--cabecalho logo--completo" />
        </AppLink>

        <nav className="nav-desktop" aria-label={nav.primaryLabel}>
          <ul>
            {links.map((link) => (
              <li key={link.routeId}>
                <AppLink
                  to={`route:${link.routeId}`}
                  lang={lang}
                  aria-current={link.current ? 'page' : undefined}
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cabecalho-acoes">
          <LanguageSwitch lang={lang} routeId={targetRoute} />
          <AppLink
            to={locale.common.feedCta.to}
            lang={lang}
            className="botao botao--primario botao--pequeno cabecalho-cta"
          >
            {tr(locale.common.feedCta.label, lang)}
          </AppLink>
        </div>

        <button type="button" className="botao-menu" popoverTarget="menu" aria-controls="menu">
          {nav.mobileMenuLabel}
        </button>
      </div>

      <div className="menu-mobile" popover="auto" id="menu">
        <div className="caixa menu-mobile-topo">
          <span className="menu-titulo">{nav.mobileNavLabel}</span>
          <button type="button" className="botao-fechar" popoverTarget="menu" popoverTargetAction="hide">
            {nav.mobileMenuCloseLabel}
          </button>
        </div>
        <nav className="caixa menu-mobile-nav" aria-label={nav.mobileNavLabel}>
          <ul>
            {links.map((link) => (
              <li key={link.routeId}>
                <AppLink
                  to={`route:${link.routeId}`}
                  lang={lang}
                  aria-current={link.current ? 'page' : undefined}
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="caixa menu-mobile-acoes">
          <LanguageSwitch lang={lang} routeId={targetRoute} />
          <AppLink to={locale.common.feedCta.to} lang={lang} className="botao botao--primario">
            {tr(locale.common.feedCta.label, lang)}
          </AppLink>
        </div>
      </div>
    </header>
  )
}
