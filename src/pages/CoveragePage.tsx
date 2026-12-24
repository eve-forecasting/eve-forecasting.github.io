import { CtaBlock } from '../components/CtaBlock'
import { PageHeader } from '../components/PageHeader'
import type { Lang } from '../lib/i18n'
import { DATA, getLocale, tr } from '../lib/i18n'

type CoveragePageProps = {
  lang: Lang
}

export function CoveragePage({ lang }: CoveragePageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.coverage

  return (
    <>
      <PageHeader title={tr(p.header.title, lang)} lead={tr(p.header.lead, lang)} />

      <section className="secao">
        <div className="caixa">
          <h2>{tr(p.featured.title, lang)}</h2>
          <div className="tabela-rolagem" tabIndex={0}>
            <table className="tabela tabela--duas-colunas">
              <thead>
                <tr>
                  {p.featured.columns.map((column) => (
                    <th key={column} scope="col">
                      {tr(column, lang)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.featured.rows.map((row) => (
                  <tr key={row.market}>
                    <th scope="row">{tr(row.market, lang)}</th>
                    <td>{tr(row.description, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="secao secao--linha">
        <div className="caixa">
          <div className="sob-demanda">
            <div>
              <h2>{tr(p.onDemand.title, lang)}</h2>
              <p>{tr(p.onDemand.text, lang)}</p>
            </div>
            <ul>
              {p.onDemand.items.map((item) => (
                <li key={item}>{tr(item, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="caixa">
          <h2>{tr(p.delivery.title, lang)}</h2>
          <div className="entrega-grade">
            {p.delivery.items.map((item) => (
              <article key={item.title} className="entrega-item">
                <h3>{tr(item.title, lang)}</h3>
                <p>{tr(item.text, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--linha">
        <div className="caixa">
          <h2>{tr(p.leagues.title, lang)}</h2>
          <p className="intro">{tr(p.leagues.intro, lang)}</p>
          <details className="ligas-bloco">
            <summary>
              <span>
                {tr(p.leagues.listLabel, lang)} · {tr(p.leagues.countLabel, lang)}
              </span>
            </summary>
            <ul className="ligas-lista">
              {DATA.catalog.leagues.map((league) => (
                <li key={league}>{league}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <CtaBlock content={p.cta} lang={lang} />
    </>
  )
}
