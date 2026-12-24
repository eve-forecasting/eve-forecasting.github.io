import type { Lang } from '../lib/i18n'
import { tr } from '../lib/i18n'
import { AppLink } from './AppLink'

type CtaContent = {
  title: string
  text: string
  button: { label: string; to: string }
  secondaryLabel?: string
  secondaryTo?: string
}

type CtaBlockProps = {
  content: CtaContent
  lang: Lang
}

export function CtaBlock({ content, lang }: CtaBlockProps) {
  return (
    <section className="faixa-cta">
      <div className="caixa faixa-cta-in">
        <div className="faixa-cta-texto">
          <h2>{tr(content.title, lang)}</h2>
          <p>{tr(content.text, lang)}</p>
        </div>
        <div className="faixa-cta-acoes">
          <AppLink to={content.button.to} lang={lang} className="botao botao--primario">
            {tr(content.button.label, lang)}
          </AppLink>
          {content.secondaryLabel && content.secondaryTo ? (
            <AppLink to={content.secondaryTo} lang={lang} className="botao botao--fantasma">
              {tr(content.secondaryLabel, lang)}
            </AppLink>
          ) : null}
        </div>
      </div>
    </section>
  )
}
