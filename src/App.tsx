const ORG = 'https://github.com/eve-forecasting'

const numeros = [
  { v: '52 mil+', r: 'jogos analisados, 2023 a 2026' },
  { v: '140+', r: 'features testadas, uma a uma' },
  { v: '26', r: 'rodadas de experimento documentadas' },
  { v: '8', r: 'casas comparadas 1h antes do jogo' },
]

const membros = [
  { nome: 'João Claudino', login: 'gottenw', foto: '/equipe/joao.jpg', info: 'Python e R, ideias de front-end e estudante de história' },
  { nome: 'Thiago Peixoto', login: 'ThiagoPeixoto81', foto: '/equipe/thiago.png', info: 'UFAL · Campus Arapiraca' },
  { nome: 'Everton Reis', login: 'evertonreis1', foto: '/equipe/everton.png', info: 'Arapiraca, Alagoas' },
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
        <div className="caixa nav-in">
          <a href="#topo" className="marca"><img src="/logo.png" alt="" />Eve Forecasting</a>
          <nav>
            <a href="#equipe">Equipe</a>
            <a href={ORG} className="botao pequeno">GitHub</a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="caixa hero">
          <div className="hero-texto">
            <h1>Probabilidade é ciência.<br /><span>Honestidade é método.</span></h1>
            <p>
              Modelamos futebol como cientistas: probabilidades medidas com rigor, comparadas ao mercado e publicadas com
              honestidade.
            </p>
            <div className="acoes">
              <a href="#equipe" className="botao">Quem somos</a>
              <a href={ORG} className="botao fantasma">Ver no GitHub</a>
            </div>
          </div>
          <Curva />
        </section>

        <section className="caixa">
          <div className="numeros">
            {numeros.map((n) => (
              <div key={n.r}><strong>{n.v}</strong><span>{n.r}</span></div>
            ))}
          </div>
        </section>

        <section id="equipe" className="caixa bloco">
          <div className="kicker">01 · EQUIPE</div>
          <h2>Quem faz a Eve.</h2>
          <div className="grade">
            {membros.map((m) => (
              <a key={m.login} href={`https://github.com/${m.login}`} className="cartao membro">
                <img src={m.foto} alt={`Foto de ${m.nome}`} />
                <div><div className="nome">{m.nome}</div><div className="teal mono">@{m.login}</div></div>
                <p>{m.info}</p>
                <span className="ver">Ver no GitHub →</span>
              </a>
            ))}
          </div>
        </section>

        <section className="caixa bloco">
          <div className="kicker">02 · CASES</div>
          <h2>Cases de sucesso</h2>
          <p className="intro">Em breve. Só entra aqui o que passar no teste ao vivo.</p>
          <div className="grade">
            {['01', '02', '03'].map((n) => (
              <div key={n} className="case"><span className="mono">CASE {n}</span><b>Em breve</b></div>
            ))}
          </div>
        </section>
      </main>

      <footer className="caixa rodape">
        <div className="marca"><img src="/logo.png" alt="" />Eve Forecasting</div>
        <p>Conteúdo de pesquisa. Sem promessa de lucro. Apostas são para maiores de 18 anos: jogue com responsabilidade. © 2026 Eve Forecasting</p>
      </footer>
    </>
  )
}
