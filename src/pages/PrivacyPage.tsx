import { AppLink } from '../components/AppLink'
import { PageHeader } from '../components/PageHeader'
import type { Lang } from '../lib/i18n'
import { getLocale, tr } from '../lib/i18n'

type PrivacyPageProps = {
  lang: Lang
}

export function PrivacyPage({ lang }: PrivacyPageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.privacy

  return (
    <>
      <PageHeader
        title={tr(p.header.title, lang)}
        lead={tr(p.header.lead, lang)}
      />

      <section className="secao">
        <div className="caixa caixa--leitura">
          <p className="politica-data">{tr(p.header.updated, lang)}</p>
          {p.sections.map((section) => (
            <section key={section.title} className="politica-bloco">
              <h2>{tr(section.title, lang)}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{tr(paragraph, lang)}</p>
              ))}
            </section>
          ))}
          <p className="politica-voltar">
            <AppLink to={p.backTo} lang={lang} className="link-acao">
              {tr(p.backLabel, lang)}
            </AppLink>
          </p>
        </div>
      </section>
    </>
  )
}
