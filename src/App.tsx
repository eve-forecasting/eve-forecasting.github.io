import { Layout } from './components/Layout'
import { Logo } from './components/Logo'
import type { Lang, RouteId } from './lib/i18n'
import { BookiesPage } from './pages/BookiesPage'
import { CasesPage } from './pages/CasesPage'
import { ContactPage } from './pages/ContactPage'
import { CoveragePage } from './pages/CoveragePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'

type AppProps = {
  lang: Lang
  routeId: RouteId
  notFound?: boolean
}

function renderPage(routeId: RouteId, lang: Lang, notFound: boolean) {
  if (notFound) return <NotFoundPage lang={lang} />

  switch (routeId) {
    case 'bookies':
      return <BookiesPage lang={lang} />
    case 'coverage':
      return <CoveragePage lang={lang} />
    case 'cases':
      return <CasesPage lang={lang} />
    case 'contact':
      return <ContactPage lang={lang} />
    case 'privacy':
      return <PrivacyPage lang={lang} />
    case 'home':
    default:
      return <HomePage lang={lang} />
  }
}

export function App({ lang, routeId, notFound = false }: AppProps) {
  return (
    <>
      <div className="preloader" aria-hidden="true">
        <div className="preloader-conteudo">
          <Logo variant="full" className="logo logo--preloader" />
          <div className="preloader-esqueleto">
            <span />
            <span />
            <span />
            <span className="curto" />
          </div>
        </div>
      </div>
      <div className="site">
        <Layout
          lang={lang}
          currentRouteId={notFound ? undefined : routeId}
          switchRouteId={notFound ? 'home' : routeId}
        >
          {renderPage(routeId, lang, notFound)}
        </Layout>
      </div>
    </>
  )
}
