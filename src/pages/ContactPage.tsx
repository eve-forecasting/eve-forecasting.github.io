import { AppLink } from '../components/AppLink'
import { PageHeader } from '../components/PageHeader'
import type { Lang } from '../lib/i18n'
import { getLocale, tr } from '../lib/i18n'

type ContactPageProps = {
  lang: Lang
}

export function ContactPage({ lang }: ContactPageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.contact

  return (
    <>
      <PageHeader title={tr(p.header.title, lang)} lead={tr(p.header.lead, lang)} />

      <section className="secao">
        <div className="caixa contato-grade">
          <article className="canal">
            <h2>{tr(p.telegram.title, lang)}</h2>
            <p className="canal-handle">{tr(p.telegram.handle, lang)}</p>
            <p>{tr(p.telegram.text, lang)}</p>
            <AppLink to={p.telegram.button.to} lang={lang} className="botao botao--primario">
              {tr(p.telegram.button.label, lang)}
            </AppLink>
            <p className="nota">{tr(p.telegram.externalNote, lang)}</p>
          </article>

          <article className="checklist">
            <h2>{tr(p.checklist.title, lang)}</h2>
            <ul>
              {p.checklist.items.map((item) => (
                <li key={item}>{tr(item, lang)}</li>
              ))}
            </ul>
            <p className="contato-privacidade">
              {tr(p.privacy.text, lang)}{' '}
              <AppLink to={p.privacy.to} lang={lang} className="link-acao">
                {tr(p.privacy.label, lang)}
              </AppLink>
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
