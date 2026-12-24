import type { CSSProperties } from 'react'
import { CtaBlock } from '../components/CtaBlock'
import { PageHeader } from '../components/PageHeader'
import type { Lang } from '../lib/i18n'
import { DATA, formatMonth, formatMonthShort, formatNumber, getLocale, tr } from '../lib/i18n'

type CasesPageProps = {
  lang: Lang
}

export function CasesPage({ lang }: CasesPageProps) {
  const locale = getLocale(lang)
  const p = locale.pages.cases
  const results = DATA.results

  const points = results.monthly.map((month, index) => {
    const cumulative = results.monthly
      .slice(0, index + 1)
      .reduce((total, item) => total + item.profitPct, 0)
    return {
      month: month.month,
      profitPct: month.profitPct,
      cumulative: Number(cumulative.toFixed(1)),
    }
  })

  const width = 1000
  const height = 340
  const padX = 44
  const padY = 36
  const maxCumulative = Math.max(...points.map((point) => point.cumulative), 1)
  const stepX = (width - padX * 2) / (points.length - 1)
  const coords = points.map((point, index) => ({
    ...point,
    x: padX + index * stepX,
    y: height - padY - (point.cumulative / maxCumulative) * (height - padY * 2),
  }))
  const linePath = coords
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ')
  const areaPath = `${linePath} L ${width - padX} ${height - padY} L ${padX} ${height - padY} Z`
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(
    (ratio) => height - padY - ratio * (height - padY * 2),
  )
  const maxMonth = Math.max(...results.monthly.map((month) => month.profitPct), 1)

  return (
    <>
      <PageHeader title={tr(p.header.title, lang)} lead={tr(p.header.lead, lang)} />

      <section className="secao">
        <div className="caixa">
          <div className="case-destaque-painel">
            <div className="case-destaque">
              <p className="case-lucro">{tr(p.summary.profitValue, lang)}</p>
              <p className="case-lucro-rotulo">{tr(p.summary.profitLabel, lang)}</p>
            </div>
            <dl className="case-metricas">
              {p.summary.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{tr(metric.label, lang)}</dt>
                  <dd>{tr(metric.value, lang)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="secao secao--linha">
        <div className="caixa">
          <header className="secao-cabeca secao-cabeca--simples">
            <h2>{tr(p.profit.title, lang)}</h2>
            <p>{tr(p.profit.caption, lang)}</p>
          </header>

          <figure className="grafico">
            <svg
              className="grafico-svg"
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={tr(p.profit.ariaLabel, lang)}
            >
              {gridLines.map((y) => (
                <line
                  key={y}
                  className="grafico-grade"
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                />
              ))}
              <path className="grafico-area" d={areaPath} />
              <path className="grafico-linha" d={linePath} pathLength={1} />
              {coords.map((point, index) => (
                <circle
                  key={point.month}
                  className={
                    index === coords.length - 1
                      ? 'grafico-ponto grafico-ponto--fim'
                      : 'grafico-ponto'
                  }
                  cx={point.x}
                  cy={point.y}
                  r={index === coords.length - 1 ? 8 : 4}
                />
              ))}
            </svg>
            <div className="grafico-meses" aria-hidden="true">
              {coords.map((point) => (
                <span key={point.month}>{formatMonthShort(point.month, lang)}</span>
              ))}
            </div>
          </figure>

          <details className="relatorio-lucro">
            <summary>{tr(p.profit.tableTitle, lang)}</summary>
            <div className="tabela-rolagem" tabIndex={0}>
              <table className="tabela tabela--relatorio">
                <thead>
                  <tr>
                    {p.profit.columns.map((column) => (
                      <th key={column} scope="col">
                        {tr(column, lang)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.monthly.map((month) => {
                    const barWidth = `${Math.max((month.profitPct / maxMonth) * 100, 2)}%`
                    return (
                      <tr key={month.month}>
                        <th scope="row">{formatMonth(month.month, lang)}</th>
                        <td>
                          <span className="barra-celula" aria-hidden="true">
                            <span
                              className="barra-mes"
                              style={{ '--barra': barWidth } as CSSProperties}
                            />
                          </span>
                          +{formatNumber(month.profitPct, lang)}%
                        </td>
                      </tr>
                    )
                  })}
                  <tr className="relatorio-total">
                    <th scope="row">{tr(p.profit.totalLabel, lang)}</th>
                    <td>+{formatNumber(results.profitPct, lang)}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <CtaBlock content={p.cta} lang={lang} />
    </>
  )
}
