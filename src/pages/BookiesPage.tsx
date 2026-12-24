import { CtaBlock } from '../components/CtaBlock'
import { PageHeader } from '../components/PageHeader'
import type { Lang } from '../lib/i18n'
import { getLocale, tr } from '../lib/i18n'

type BookiesPageProps = {
  lang: Lang
}

export function BookiesPage({ lang }: BookiesPageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.bookies

  return (
    <>
      <PageHeader title={tr(p.header.title, lang)} lead={tr(p.header.lead, lang)} />

      <section className="secao">
        <div className="caixa">
          <h2>{tr(p.offer.title, lang)}</h2>

          <article className="oferta-bloco" id={p.offer.feed.id}>
            <div className="oferta-intro">
              <h3>{tr(p.offer.feed.title, lang)}</h3>
              <p>{tr(p.offer.feed.text, lang)}</p>
            </div>
            <div className="oferta-detalhe">
              <h4>{tr(p.offer.feed.specsTitle, lang)}</h4>
              <dl className="lista-especificacoes">
                {p.offer.feed.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{tr(spec.label, lang)}</dt>
                    <dd>{tr(spec.value, lang)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <article className="oferta-bloco" id={p.offer.custom.id}>
            <div className="oferta-intro">
              <h3>{tr(p.offer.custom.title, lang)}</h3>
              <p>{tr(p.offer.custom.text, lang)}</p>
            </div>
            <div className="oferta-detalhe">
              <h4>{tr(p.offer.custom.stepsTitle, lang)}</h4>
              <ol className="etapas">
                {p.offer.custom.steps.map((step) => (
                  <li key={step.title}>
                    <h5>{tr(step.title, lang)}</h5>
                    <p>{tr(step.text, lang)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </section>

      <section className="secao secao--linha">
        <div className="caixa">
          <header className="secao-cabeca">
            <h2>{tr(p.sample.title, lang)}</h2>
            <p>{tr(p.sample.intro, lang)}</p>
          </header>

          <div className="amostra">
            <div className="tabela-rolagem" tabIndex={0}>
              <table className="tabela tabela--amostra">
                <thead>
                  <tr>
                    {p.sample.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.sample.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) =>
                        index === 0 ? (
                          <th key={cell} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={`${row[0]}-${index}`}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="caixa caixa--estreita">
          <h2>{tr(p.faq.title, lang)}</h2>
          <div className="faq">
            {p.faq.items.map((item) => (
              <details key={item.q} name="faq">
                <summary>{tr(item.q, lang)}</summary>
                <p>{tr(item.a, lang)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock content={p.cta} lang={lang} />
    </>
  )
}
