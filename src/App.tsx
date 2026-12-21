import { useEffect, useRef, useState } from 'react'

const ORG = 'https://github.com/eve-forecasting'

const numeros = [
  { v: '52 mil+', r: 'jogos analisados, 2023 a 2026' },
  { v: '140+', r: 'features testadas, uma a uma' },
  { v: '26', r: 'rodadas de experimento documentadas' },
]

// Conteúdo de info.md (README da organização).
const projetos = [
  {
    nome: 'eve-corners-model',
    mercado: 'Escanteios',
    curva: 'M0 100 C40 100 70 96 100 78 C130 56 150 24 185 22 C225 20 245 62 285 84 C320 98 350 100 400 100',
    url: `${ORG}/eve-corners-model`,
    texto: 'Probabilidades e odds justas para o total de escanteios no tempo regulamentar: coleta (PitchAPI e BetsAPI), dataset point-in-time, LightGBM + Binomial Negativa calibrado e gates de produção.',
  },
  {
    nome: 'eve-soccer-cards',
    mercado: 'Cartões',
    curva: 'M0 100 C30 100 55 94 80 66 C100 40 118 18 148 20 C180 22 196 58 230 80 C262 96 300 99 400 100',
    url: null,
    texto: 'Distribuição de cartões por partida e preço das linhas Over/Under Asian Total Cards da Bet365, com validação point-in-time, backtest com odds reais e recomendações de aposta.',
  },
]

const metodo = [
  { t: 'Point-in-time', d: 'Cada feature usa só o que estava disponível no instante da decisão.' },
  { t: 'Calibração antes de preço', d: 'Probabilidade bem calibrada vem antes de qualquer aposta.' },
  { t: 'Backtest com odds reais', d: 'O modelo é medido contra o preço que a casa oferecia na época.' },
  { t: 'Gates de produção', d: 'Integridade, estabilidade e paridade treino ↔ serving são checadas automaticamente.' },
]

// Conteúdo local: aparece de imediato e continua valendo se a API do GitHub falhar.
const membros = [
  { nome: 'João Claudino', login: 'gottenw', foto: '/equipe/joao.jpg' },
  { nome: 'Thiago Peixoto', login: 'ThiagoPeixoto81', foto: '/equipe/thiago.png' },
  { nome: 'Everton Reis', login: 'evertonreis1', foto: '/equipe/everton.png' },
]

type Perfil = { name: string | null; location: string | null }

const CHAVE_CACHE = 'eve:perfis-github-v2'

// Busca os perfis públicos no GitHub uma vez por sessão do navegador.
// A API sem token permite 60 pedidos por hora por IP; o cache evita repetir.
function usePerfisGithub(logins: string[]) {
  const [perfis, setPerfis] = useState<Record<string, Perfil>>(() => {
    try {
      return JSON.parse(sessionStorage.getItem(CHAVE_CACHE) ?? '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    if (logins.every((l) => perfis[l])) return
    const ctrl = new AbortController()
    Promise.all(
      logins.map(async (login) => {
        const r = await fetch(`https://api.github.com/users/${login}`, { signal: ctrl.signal })
        if (!r.ok) throw new Error(`GitHub ${r.status}`)
        const d = await r.json()
        return [login, { name: d.name, location: d.location }] as const
      }),
    )
      .then((pares) => {
        const novos = Object.fromEntries(pares)
        sessionStorage.setItem(CHAVE_CACHE, JSON.stringify(novos))
        setPerfis(novos)
      })
      .catch(() => {}) // sem rede ou limite estourado: fica o conteúdo local
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return perfis
}

function Membro({ m, perfil }: { m: (typeof membros)[number]; perfil?: Perfil }) {
  const [foto, setFoto] = useState(`https://github.com/${m.login}.png?size=400`)
  const nome = perfil?.name || m.nome
  return (
    <a href={`https://github.com/${m.login}`} className="membro">
      <span className="retrato">
        <img src={foto} onError={() => setFoto(m.foto)} alt={`Foto de ${nome}`} width="400" height="400" loading="lazy" />
      </span>
      <span className="nome">{nome}</span>
      <span className="dados">
        <span className="login mono">@{m.login}</span>
        <span className="ver">Ver no GitHub <Seta /></span>
      </span>
    </a>
  )
}

// Curva de probabilidade em escala de página. A linha de base se estende
// para a esquerda além do viewBox para cobrir telas largas.
function Curva() {
  return (
    <svg className="curva" viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="area" d="M-2400 597 L520 597 C800 597 900 96 1100 96 C1260 96 1330 597 1440 597 L1440 600 L-2400 600 Z" fill="url(#area)" />
      <path className="linha" pathLength={1} d="M-2400 597 L520 597 C800 597 900 96 1100 96 C1260 96 1330 597 1440 597" />
      <line className="guia" x1="1100" y1="96" x2="1100" y2="597" />
      <circle className="ponto" cx="1100" cy="96" r="13" />
      <text className="rot" x="1126" y="84">p = 0,61</text>
    </svg>
  )
}

// Marca a seção como vista quando entra na tela; dispara o desenho da linha.
function useVisto<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setVisto(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, visto] as const
}

function Seta() {
  return (
    <svg className="seta" viewBox="0 0 22 12" aria-hidden="true">
      <path d="M1 6h19M15 1l5 5-5 5" />
    </svg>
  )
}

export default function App() {
  const perfis = usePerfisGithub(membros.map((m) => m.login))
  const [refMetodo, visto] = useVisto<HTMLOListElement>()
  return (
    <>
      <header className="nav">
        <div className="caixa nav-in">
          <a href="#topo" className="marca"><img src="/logo.png" alt="" width="34" height="34" />Eve Forecasting</a>
          <nav aria-label="Principal">
            <a href="#projetos">Projetos</a>
            <a href={ORG}>GitHub</a>
            <a href="#equipe" className="botao pequeno">Equipe</a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="abertura">
          <div className="caixa abertura-texto">
            <h1>Probabilidade é ciência. <span>Honestidade é método.</span></h1>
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

        <section className="eixo" aria-label="Números do projeto">
          <dl className="caixa eixo-in">
            {numeros.map((n) => (
              <div key={n.r}>
                <dt>{n.r}</dt>
                <dd>{n.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projetos" className="caixa projetos">
          <h2>Projetos</h2>
          <ul className="lista-projetos">
            {projetos.map((p) => {
              const corpo = (
                <>
                  <svg className="proj-curva" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">
                    <line x1="0" y1="100" x2="400" y2="100" className="base" />
                    <path d={`${p.curva} L400 100 L0 100 Z`} className="area" />
                    <path d={p.curva} className="linha-curva" pathLength={1} />
                  </svg>
                  <span className="mercado">{p.mercado}</span>
                  <span className="proj-nome">{p.nome}{p.url && <Seta />}</span>
                  <span className="proj-texto">{p.texto}</span>
                  {!p.url && <span className="privado">Repositório privado</span>}
                </>
              )
              return (
                <li key={p.nome}>
                  {p.url ? <a href={p.url} className="projeto">{corpo}</a> : <div className="projeto">{corpo}</div>}
                </li>
              )
            })}
          </ul>
        </section>

        <section className="caixa metodo-bloco">
          <h2>Como trabalhamos</h2>
          <ol className={`metodo${visto ? ' visto' : ''}`} ref={refMetodo}>
            {metodo.map((m, i) => (
              <li key={m.t} style={{ ['--i' as string]: i }}>
                <span className="passo">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="equipe" className="equipe">
          <div className="caixa">
            <h2>Quem faz a Eve.</h2>
            <ul className="membros">
              {membros.map((m) => (
                <li key={m.login}><Membro m={m} perfil={perfis[m.login]} /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="caixa cases">
          <h2>Cases de sucesso</h2>
          <p className="intro">Em breve. Só entra aqui o que passar no teste ao vivo.</p>
          <div className="pendente" aria-hidden="true"><span /><span /><span /></div>
        </section>
      </main>

      <footer className="caixa rodape">
        <div className="marca"><img src="/logo.png" alt="" width="26" height="26" />Eve Forecasting</div>
        <p>Conteúdo de pesquisa. Sem promessa de lucro. Apostas são para maiores de 18 anos: jogue com responsabilidade. © 2026 Eve Forecasting</p>
      </footer>
    </>
  )
}
