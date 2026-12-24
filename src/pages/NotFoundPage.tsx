import { AppLink } from '../components/AppLink'
import type { Lang } from '../lib/i18n'
import { getLocale, tr } from '../lib/i18n'

type NotFoundPageProps = {
  lang: Lang
}

export function NotFoundPage({ lang }: NotFoundPageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.notFound

  return (
    <section className="nao-encontrado">
      <div className="caixa">
        <h1>{tr(p.title, lang)}</h1>
        <p className="lead">{tr(p.lead, lang)}</p>
        <ul className="nao-encontrado-links">
          {p.links.map((link) => (
            <li key={`${link.to}-${link.lang ?? lang}`}>
              <AppLink to={link.to} lang={(link.lang as Lang | undefined) ?? lang} className="link-acao">
                {tr(link.label, lang)}
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
