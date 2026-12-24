import type { Lang } from '../lib/i18n'
import { tr } from '../lib/i18n'

type SignalItem = {
  market: string
  probability: string
  odd: string
  ev: string
}

type Signals = {
  ariaLabel: string
  labels: {
    probability: string
    odd: string
    ev: string
  }
  items: SignalItem[]
}

type SignalListProps = {
  signals: Signals
  lang: Lang
}

function SignalRow({ item, labels, clone }: { item: SignalItem; labels: Signals['labels']; clone?: boolean }) {
  return (
    <div className={clone ? 'sinal sinal-clone' : 'sinal'} aria-hidden={clone ? true : undefined}>
      <span className="sinal-indicador" aria-hidden="true" />
      <div className="sinal-conteudo">
        <p className="sinal-mercado">{item.market}</p>
        <dl className="sinal-metricas">
          <div>
            <dt>{labels.probability}</dt>
            <dd>{item.probability}</dd>
          </div>
          <div>
            <dt>{labels.odd}</dt>
            <dd>{item.odd}</dd>
          </div>
          <div>
            <dt>{labels.ev}</dt>
            <dd>{item.ev}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export function SignalList({ signals, lang }: SignalListProps) {
  return (
    <aside className="sinais" aria-label={tr(signals.ariaLabel, lang)}>
      <div className="sinais-lista">
        <div className="sinais-trilho">
          {signals.items.map((item, index) => (
            <SignalRow key={`item-${index}`} item={item} labels={signals.labels} />
          ))}
          {signals.items.map((item, index) => (
            <SignalRow key={`clone-${index}`} item={item} labels={signals.labels} clone />
          ))}
        </div>
      </div>
    </aside>
  )
}
