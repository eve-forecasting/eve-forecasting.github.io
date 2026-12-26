# eve-forecasting.github.io

Site institucional da Eve Forecasting, feito com React + Vite em modo multipágina. O build pré-renderiza cada rota e idioma em HTML estático (pt-BR na raiz, inglês em `/en/`), sem pacote de JavaScript no cliente. Cada push na `main` publica `dist/` no GitHub Pages.

## Rodar localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # gera dist/ com HTML pré-renderizado, CSS, fontes e sitemap
npm run preview  # serve o dist/ localmente
npm run typecheck
npm run lint
```

## Onde editar o conteúdo

Nenhum texto, número, link, cor ou rota fica dentro dos componentes React.

| Arquivo | O que contém |
|---|---|
| `src/content/site.json` | URL base, idiomas, rotas por idioma, ordem do menu, links externos e caminhos dos assets |
| `src/content/theme.json` | Paleta, famílias tipográficas, espaçamento, raios, layout e tempos de movimento; gera as variáveis CSS |
| `src/content/data.json` | Números dos cases, ligas do catálogo, equipe e datas de atualização |
| `src/content/pt.json` | Textos e tabelas em português |
| `src/content/en.json` | Textos e tabelas em inglês |
| `src/assets/logo-*.svg` | Logotipos da marca (preenchimento `currentColor`) |
| `public/fonts/` | Plus Jakarta Sans e DM Sans em WOFF2 com as licenças |

Modelos de texto aceitam tokens: `{{studies.corners.roiPct}}` formata o número conforme o idioma, `{{studies.corners.avgOdds|3}}` define casas decimais, `{{date:studies.corners.periodStart}}` formata data e `{{catalog.leagues.length}}` usa a contagem real da lista de ligas.

## Como o build funciona

1. `src/render.tsx` renderiza cada página com `react-dom/server` e monta o `<head>` (title, description, canonical, hreflang, Open Graph, JSON-LD `Organization`).
2. `vite build` gera o bundle SSR em `.ssr/render.js` e `scripts/prerender.mjs` escreve os HTMLs em `dist/`, além de `assets/site.css`, `sitemap.xml`, `robots.txt` e `404.html`.
3. `npm run dev` usa o mesmo renderizador no middleware do Vite, então o ambiente local e o build são iguais.

## Pendências e decisões

- Contato apenas pelo Telegram (`t.me/eveforecasting`): sem formulário, e-mail, telefone ou endereço, por decisão do briefing.
- A política de privacidade cobre o site estático e o contato via Telegram; recomenda-se revisão jurídica, inclusive para o canal do encarregado de dados.
- Os números do Case consolidam os três modelos (escanteios, total de cartões e handicap asiático de cartões), com odds reais de mercado registradas no período. Não são resultados ao vivo nem promessa de lucro; recomenda-se parecer jurídico antes de publicar chamadas para o público brasileiro, considerando a MP 1.394/2026.
- O preloader tem atraso forçado de 2,35s em CSS, com fade do overlay e entrada do site; em `prefers-reduced-motion` o shimmer é desligado e o fade é mantido.
- A limpeza dos dados removeu todos os placeholders `[PREENCHER]` do conteúdo: formatos de entrega são apresentados como possibilidades (API, WebSocket, arquivo, webhook).

## Efeitos e tema

- Tema escuro contínuo: o fundo do hero segue por todas as seções, com superfícies alternadas em grafite e conteúdo que surge no scroll (`animation-timeline: view()`).
- Preloader com logo da Eve, skeleton e fade cruzado na entrada do site.
- Parallax na lâmpada, no feixe e no card de probabilidades do hero; brilho da chamada final também reage ao scroll.
- Barra de progresso de leitura no topo, desenho do gráfico de lucro no scroll e coluna fixa em "Como funciona".
- Lista animada de probabilidades (probabilidade, odd e EV) em CSS otimizada com `translate3d` e `contain`, sem blur no movimento, com pausa no hover e respeito a `prefers-reduced-motion`.
- Patterns de baixo contraste próprios para cada seção da home e para cada página.
- Home usa EV no card de probabilidades; a página Para bookies mostra odds justas de Over e Under somando 100% e vig recomendado. O Case informa entradas entre 6h e 30min antes do jogo.
