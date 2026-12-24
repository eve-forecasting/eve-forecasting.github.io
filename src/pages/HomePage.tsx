import { AppLink } from '../components/AppLink'
import { CtaBlock } from '../components/CtaBlock'
import { SignalList } from '../components/SignalList'
import type { Lang } from '../lib/i18n'
import { DATA, getLocale, tr } from '../lib/i18n'

type HomePageProps = {
  lang: Lang
}

export function HomePage({ lang }: HomePageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.home

  return (
    <>
      <section className="hero">
        <div className="hero-lamp" aria-hidden="true">
          <span className="hero-lamp-brilho" />
          <span className="hero-lamp-feira" />
        </div>
        <div className="caixa hero-grade">
          <div className="hero-texto">
            <h1>{tr(p.hero.title, lang)}</h1>
            <p className="lead">{tr(p.hero.lead, lang)}</p>
            <div className="acoes">
              <AppLink to={locale.common.feedCta.to} lang={lang} className="botao botao--primario">
                {tr(locale.common.feedCta.label, lang)}
              </AppLink>
              <AppLink to={p.hero.secondary.to} lang={lang} className="botao botao--fantasma">
                {tr(p.hero.secondary.label, lang)}
              </AppLink>
            </div>
          </div>
          <SignalList signals={p.hero.signals} lang={lang} />
        </div>
      </section>

      <section className="faixa-numeros" aria-label={tr(p.stats.ariaLabel, lang)}>
        <div className="caixa">
          <ul className="numeros">
            {p.stats.items.map((item) => (
              <li key={item.label}>
                <p className="numero-valor">{tr(item.value, lang)}</p>
                <p className="numero-rotulo">{tr(item.label, lang)}</p>
                <p className="numero-detalhe">{tr(item.detail, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao secao-solucoes">
        <div className="caixa">
          <header className="secao-cabeca">
            <h2>{tr(p.solutions.title, lang)}</h2>
            <p>{tr(p.solutions.intro, lang)}</p>
          </header>
          <div className="entrega-grade">
            {p.solutions.items.map((item) => (
              <article key={item.id} className="entrega-item">
                <h3>{tr(item.title, lang)}</h3>
                <p>{tr(item.text, lang)}</p>
                <AppLink to={item.linkTo} lang={lang} className="link-acao">
                  {tr(item.linkLabel, lang)}
                </AppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--escura validacao">
        <div className="caixa validacao-grade">
          <header className="validacao-cabeca">
            <h2>{tr(p.how.title, lang)}</h2>
            <p>{tr(p.how.intro, lang)}</p>
          </header>
          <div className="validacao-itens">
            {p.how.items.map((item) => (
              <article key={item.title}>
                <h3>{tr(item.title, lang)}</h3>
                <p>{tr(item.text, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao-case-home">
        <div className="caixa">
          <header className="secao-cabeca secao-cabeca--simples">
            <h2>{tr(p.cases.title, lang)}</h2>
          </header>
          <div className="case-destaque-home">
            <div className="case-destaque">
              <p className="case-lucro">{tr(p.cases.profitValue, lang)}</p>
              <p className="case-lucro-rotulo">{tr(p.cases.profitLabel, lang)}</p>
            </div>
            <dl className="case-metricas">
              {p.cases.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{tr(metric.label, lang)}</dt>
                  <dd>{tr(metric.value, lang)}</dd>
                </div>
              ))}
            </dl>
            <AppLink to={p.cases.linkTo} lang={lang} className="link-acao">
              {tr(p.cases.linkLabel, lang)}
            </AppLink>
          </div>
          <p className="case-entradas">{tr(p.cases.note, lang)}</p>
        </div>
      </section>

      <section className="secao secao--linha secao-acompanhar">
        <div className="caixa">
          <div className="acompanhar">
            <h2>{tr(p.followers.title, lang)}</h2>
            <div className="acompanhar-texto">
              <p>{tr(p.followers.text, lang)}</p>
              <p className="acompanhar-aviso">{tr(p.followers.notice, lang)}</p>
              <AppLink to={p.followers.linkTo} lang={lang} className="link-acao">
                {tr(p.followers.linkLabel, lang)}
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="secao secao--equipe">
        <div className="caixa">
          <header className="secao-cabeca">
            <h2>{tr(p.team.title, lang)}</h2>
            <p>{tr(p.team.intro, lang)}</p>
          </header>
          <ul className="equipe">
            {DATA.team.map((member) => (
              <li key={member.id} className="membro">
                <img
                  src={member.photo}
                  alt={member.name}
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className="membro-nome">{member.name}</p>
                  <p className="membro-cargo">{tr(p.team.role, lang)}</p>
                  <p className="membro-login">@{member.handle}</p>
                  <AppLink
                    to={member.github}
                    lang={lang}
                    className="link-acao"
                    aria-label={tr(p.team.githubLabel.replace('{{name}}', member.name), lang)}
                  >
                    {tr(p.team.githubLinkLabel, lang)}
                  </AppLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBlock content={p.contact} lang={lang} />
    </>
  )
}
