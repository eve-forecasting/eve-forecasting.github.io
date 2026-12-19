const REPO = 'https://github.com/eve-forecasting/dupla-chance-backtest'
const ORG = 'https://github.com/eve-forecasting'

const numeros = [
  { valor: '52 mil+', rotulo: 'jogos analisados (2023–2026)' },
  { valor: '8', rotulo: 'casas comparadas 1h antes' },
  { valor: '140+', rotulo: 'features testadas uma a uma' },
  { valor: '1h', rotulo: 'antes do jogo: a hora da decisão' },
]

const principios = [
  { t: 'Só o passado', d: 'Cada previsão usa apenas dados anteriores ao jogo. Testamos isso apagando o futuro e conferindo se nada muda.' },
  { t: 'Contra o mercado', d: 'O modelo precisa ganhar da Pinnacle 1h antes em Log Loss e CLV. ROI sozinho engana: tem variância demais.' },
  { t: 'Feature só entra se provar', d: 'Cada variável passa por blocos que só andam para frente, com controle positivo. Não melhorou, sai.' },
  { t: 'Teste cego', d: 'O ano de prova só é aberto depois que as regras estão fechadas, e o resultado vai a público, bom ou ruim.' },
  { t: 'Sem promessa de lucro', d: 'Backtest é o que aconteceu no passado, sempre com intervalo de confiança. Não é garantia de nada.' },
]

const etapas = [
  { n: '01', t: 'Dados', d: 'Partidas, xG e odds históricas de 3 casas, mais 5 casas coletadas pela BetsAPI.' },
  { n: '02', t: 'Preço 1h antes', d: 'Último preço de cada casa até 60 min do início, sem a margem da casa.' },
  { n: '03', t: 'Modelo', d: 'LightGBM que parte da Pinnacle e testa correções: movimento, diferença entre casas, liga.' },
  { n: '04', t: 'Valor', d: 'EV = probabilidade × odd − 1, no melhor preço entre as casas. Filtro para erros de cotação.' },
  { n: '05', t: 'Auditoria', d: 'Testes de vazamento e skew: horário dos preços, resultado embaralhado, replay ao vivo.' },
  { n: '06', t: 'Ao vivo', d: 'Regras congeladas com hash SHA-256 desde 19/12/2026. O placar real decide.' },
]

const resultados = [
  { periodo: 'Validação 2023–2025', apostas: '1.589', roi: '+7,7%', ic: '+0,1 a +15,5', tom: 'pos' },
  { periodo: 'Teste cego 2026', apostas: '335', roi: '−15,6%', ic: '−31,0 a +0,8', tom: 'neg' },
]

const familias = [
  'Forma recente', 'xG e xGOT', 'Elo', 'Descanso e calendário', 'Elenco e desfalques', 'Motivação na tabela',
  'Over/Under e handicap', 'Taxa de empate da liga', 'Dia, hora e mês', 'Sobre/subdesempenho de xG',
]

function Curva() {
  return (
    <svg className="curva" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path className="area" d="M30 250 C110 250 140 50 200 50 C260 50 290 250 370 250 Z" fill="url(#g)" />
      <path className="linha" d="M30 250 C110 250 140 50 200 50 C260 50 290 250 370 250" />
      <line x1="200" y1="50" x2="200" y2="250" className="guia" />
      <circle cx="200" cy="50" r="11" className="ponto" />
      <text x="214" y="44" className="rot">p = 0,61</text>
    </svg>
  )
}

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#topo" className="marca">
          <img src="/logo.png" alt="" width={32} height={32} />
          <span>Eve Forecasting</span>
        </a>
        <nav>
          <a href="#metodo">Método</a>
          <a href="#resultados">Resultados</a>
          <a href="#projetos">Projetos</a>
          <a href={ORG} className="botao pequeno">GitHub</a>
        </nav>
      </header>

      <main id="topo">
        <section className="hero">
          <div className="hero-texto">
            <span className="selo">Pesquisa aberta · futebol</span>
            <h1>
              Probabilidades de futebol, <em>medidas com honestidade.</em>
            </h1>
            <p>
              Modelos para 1X2 e Dupla Chance, decididos 1h antes do jogo, auditados contra vazamento de dados e sempre
              comparados ao melhor preço do mercado.
            </p>
            <div className="acoes">
              <a href={REPO} className="botao">Ver o backtest</a>
              <a href="#metodo" className="botao fantasma">Como medimos</a>
            </div>
          </div>
          <Curva />
        </section>

        <section className="numeros">
          {numeros.map((n) => (
            <div key={n.rotulo}>
              <strong>{n.valor}</strong>
              <span>{n.rotulo}</span>
            </div>
          ))}
        </section>

        <section id="metodo" className="bloco">
          <h2>Como trabalhamos</h2>
          <p className="intro">Cinco regras que valem para tudo o que publicamos.</p>
          <div className="cartoes">
            {principios.map((p, i) => (
              <article key={p.t} className="cartao">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bloco">
          <h2>Do dado à decisão</h2>
          <ol className="etapas">
            {etapas.map((e) => (
              <li key={e.n}>
                <span className="num">{e.n}</span>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="resultados" className="bloco">
          <h2>Resultados, sem maquiagem</h2>
          <p className="intro">Apostas 1X2 com EV ≥ 5%, 1 unidade cada, no melhor preço das 8 casas. Intervalo de confiança de 95%.</p>
          <div className="tabela">
            <div className="linha-t cab">
              <span>Período</span><span>Apostas</span><span>ROI</span><span>IC 95%</span>
            </div>
            {resultados.map((r) => (
              <div key={r.periodo} className="linha-t">
                <span>{r.periodo}</span>
                <span>{r.apostas}</span>
                <span className={r.tom}>{r.roi}</span>
                <span className="mudo">{r.ic}</span>
              </div>
            ))}
          </div>
          <div className="achados">
            <div className="achado">
              <h3>O que os dados dizem</h3>
              <p>
                A vantagem de preço aparece só nas casas que limitam quem ganha. Com execução realista (Betfair com
                comissão e casas sem limite) o CLV fica negativo. Publicamos isso porque é o que aconteceu.
              </p>
            </div>
            <div className="achado">
              <h3>O mercado é eficiente</h3>
              <p>
                Mais de 140 variáveis testadas, uma a uma, contra a Pinnacle e contra a média das casas. Nenhuma passou
                com folga: o preço já carrega essa informação.
              </p>
              <div className="chips">
                {familias.map((f) => (
                  <span key={f} className="chip">{f}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="bloco">
          <h2>Projetos</h2>
          <a href={REPO} className="projeto">
            <div>
              <span className="selo">Teste ao vivo desde 19/12/2026</span>
              <h3>dupla-chance-backtest</h3>
              <p>Pipeline de dados, modelo e backtest auditado de probabilidades para 1X2 e Dupla Chance. Código, regras congeladas e todas as rodadas de teste.</p>
            </div>
            <span className="seta" aria-hidden="true">→</span>
          </a>
        </section>
      </main>

      <footer className="rodape">
        <div className="marca">
          <img src="/logo.png" alt="" width={24} height={24} />
          <span>Eve Forecasting</span>
        </div>
        <p>Conteúdo de pesquisa. Sem promessa de lucro. Apostas são para maiores de 18 anos: jogue com responsabilidade.</p>
        <p className="mudo">© 2026 Eve Forecasting</p>
      </footer>
    </>
  )
}
