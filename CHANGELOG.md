# Changelog

## 2026-12-24

### Site institucional multipágina

- Reestruturado o site de uma página única em React para um site institucional multipágina em pt-BR e inglês: Home, Para bookies, Cobertura, Cases, Contato, Política de privacidade e 404.
- Mantido React + Vite, agora em modo multipágina com HTML pré-renderizado por rota e idioma no build (`src/render.tsx` + `scripts/prerender.mjs`), sem pacote de JavaScript no cliente.
- Todo o conteúdo foi tirado dos componentes e passou para `src/content/*.json`: textos, links, rotas, números, ligas, equipe e tabelas. Cores e tokens ficam em `src/content/theme.json` e viram variáveis CSS no build.
- Nova identidade aplicada com a paleta fornecida (Preto `#0B0D0E`, Branco `#F4F3EF`, Petróleo `#0F8B83`, Grafite `#1C2526`, com tom derivado para texto pequeno) e os arquivos de logo `Group.svg` e `Group-1.svg` recoloridos via `currentColor`.
- Tipografia trocada para Plus Jakarta Sans e DM Sans, hospedadas localmente em WOFF2 com licenças em `public/fonts/`.
- Ação principal única e repetida com o mesmo nome: "Solicitar acesso ao feed" / "Request feed access", apontando para o Telegram.
- Home com proposta de valor no primeiro viewport, números dos estudos de validação, oferta (feed + modelos sob medida), cobertura, método com coluna fixa, resumo dos cases, bloco discreto "Para quem acompanha futebol" (sem casas, links ou chamadas para apostar), equipe e chamada final.
- Página Para bookies com especificações do feed (placeholders pendentes), etapas de projeto, tabela de exemplo de odds marcada como "Exemplo" (sem nomes de casas, links ou códigos) e FAQ.
- Página Cobertura com mercados, base de validação, lista das 77 ligas e competições e condições de atualização.
- Página Cases com os dois estudos públicos (Escanteios, jul–dez/2026; Cartões, 2026), métricas, ROI mensal em tabela com barras, resultado por lado de cartões, método, links para os repositórios e disclaimer de estudo histórico.
- Página Contato somente com Telegram, página de Política de privacidade (site estático sem cookies/analytics; contato via Telegram) e 404 útil com links nas duas línguas.
- SEO e compartilhamento: title e description por página, canonical, hreflang, Open Graph, imagem OG, favicon, JSON-LD `Organization`, `sitemap.xml` e `robots.txt`.
- SEO técnico e acessibilidade revisados: skip link, foco visível, navegação por teclado, menu mobile com Popover API sem JavaScript, `prefers-reduced-motion`, tabelas com rolagem focável, contraste AA e alvos de toque mínimos de 24px.
- Efeitos em CSS: desenho da curva no hero, borda do cabeçalho com `scroll()`, coluna fixa na validação e respostas de foco/hover.

### Pendências e decisões registradas

- `[PREENCHER: ...]` / `[TO FILL: ...]` visíveis para especificações do feed, frequência/cobertura do feed ao vivo e cases de clientes sob NDA.
- Contato apenas pelo Telegram, sem formulário, e-mail, telefone ou endereço (exceção ao checklist do skill).
- Números apresentados como estudos históricos de validação, com odds registradas no período e disclaimer, sem promessa de lucro nem apresentação como apostas ao vivo.
- Política de privacidade e atuação em mercados regulamentados recomendadas para revisão jurídica (incluindo MP 1.394/2026 e canal do encarregado de dados).

## 2026-12-24 — Ajuste de posicionamento, copy e efeitos

- Reposicionada a oferta como probabilidades sob demanda com Machine Learning e AI-Powered; escanteios e cartões passaram a ser cases em destaque, e a página de cobertura ganhou o bloco "Novos mercados sob demanda".
- Copy enxugada: removidos termos técnicos e acadêmicos do site (LightGBM, distribuição, calibração, walk-forward, point-in-time, CLV, gates, EV mínimo etc.) e a palavra "estudo" do conteúdo público. Métricas dos cases reduzidas ao essencial: apostas, ROI, P/L, odd média e acerto.
- Adicionados ao hero: fundo de lâmpada com feixe em petróleo e lista animada de sinais do modelo com probabilidade, odd e EV, tudo em CSS, sem JavaScript, com pausa no hover e fallback para `prefers-reduced-motion`.
- Substituída a curva animada do hero pela lista de sinais; removidos o componente `HeroCurve` e os estilos associados.
- Aviso curto de risco mantido no rodapé e nos pontos de resultado, sem afirmar que são apostas ao vivo.
- README e PLANO atualizados com o novo posicionamento, fontes, efeitos e pendências.

## 2026-12-24 — Tema escuro contínuo, nova headline e limpeza de rótulos

- Headline alterada para "Transforme dados de esportes em probabilidades com especialistas em Machine Learning e AI." e subtítulo reescrito para não repetir a promessa.
- CTA principal trocado de "Solicitar acesso ao feed" para "Entre em contato" em todas as páginas e idiomas.
- Removidos todos os rótulos e avisos curtos do site (nota do hero, selos "Exemplo", etiquetas de categoria, notas de risco e legendas soltas) e o texto "Alguns dos cases que podemos mostrar...".
- Removidos os campos de nota, selo, tag e legenda do conteúdo em `pt.json` e `en.json`; componentes e CSS limpos para não renderizar mais esses elementos.
- Tema claro substituído por tema escuro contínuo: o fundo do hero segue por todas as seções, com superfícies alternadas em grafite, tabelas e cartões escuros e contraste AA revisado.
- Adicionado surgimento das seções no scroll com `animation-timeline: view()` (somente deslocamento, sem perda de contraste), além da lâmpada e da lista animada de sinais já existentes.
- Ajustado o tamanho do hero para manter a ação principal visível no primeiro viewport em 1366x768 e 1440x900.
- `theme.json` reduzido à paleta oficial; tokens semânticos de superfície, linha, texto suave e petróleo claro passam a ser derivados no CSS.

## 2026-12-24 — Preloader, parallax e Case consolidado

- Fotos da equipe atualizadas com os avatares atuais do GitHub (`gottenw`, `ThiagoPeixoto81`, `evertonreis1`).
- Headline da hero reduzida (tamanho máximo 3,55rem, largura maior) para liberar espaço e manter a ação principal no primeiro viewport.
- Título do card de probabilidades alterado de "Sinais do modelo" para "Exemplo de probabilidades".
- Removidos os dois cases separados: o conteúdo virou um único **Case** consolidado com lucro sobre a banca em % (+462,5%), 4.999 apostas, ROI +9,25% e odd média 1,89, além de gráfico acumulado e relatório mensal de lucro.
- Removidos links para GitHub, datas de período, separação por modelo e o bloco "Outros cases sob NDA" da página Case; rota alterada de `/cases/` para `/case/` e `/en/case/`.
- Especificações do feed deixaram de ser placeholders e passaram a listar possibilidades de entrega (API REST, WebSocket, arquivo JSON/CSV, webhook, lote sob demanda). Removida a menção a calibração no processo.
- Adicionado preloader com logo da Eve, skeleton com shimmer e atraso forçado de 2,35s com fade cruzado antes de revelar o site; inclui fallback para `prefers-reduced-motion`.
- Adicionados parallax na lâmpada, feixe e card do hero, parallax no brilho da chamada final, barra de progresso de scroll e animação de desenho do gráfico de lucro.
- Removidos todos os placeholders `[PREENCHER]` / `[TO FILL]` e o helper de pendências.

## 2026-12-24 — Vig recomendado, EV na home, padrões e ajustes do hero

- Headline encurtada para "Transforme dados esportivos em probabilidades." e subtítulo reduzido, com fonte menor; lâmpada reposicionada acima do texto, com feixe dissipando em gradiente e sem filtros pesados.
- Removido o título do card de probabilidades do hero; card ajustado para começar direto nas linhas.
- Lista de probabilidades otimizada: `translate3d`, `will-change`, `contain: layout paint`, remoção de `mask-image` e sombra, fades estáticos nas bordas; duração de 26s.
- Home volta a usar **EV** no card de probabilidades e nos textos de soluções/entrega.
- Página Para bookies passa a usar **vig recomendado**; a amostra mostra probabilidades e odds justas de Over e Under somando 100%, mais a coluna de vig recomendado para a bookie aplicar.
- Case consolidado informa que as entradas foram feitas entre 6 horas e 30 minutos antes do início de cada jogo (também na home).
- Removida a seção "Mercados em destaque" da home.
- Criados patterns distintos em baixo contraste para cada seção da home e para cada página (bookies, cobertura, case, contato, privacidade e 404).

## 2026-12-26 — Resultados do eve-soccer-handicap-cards no Case consolidado

- Incorporados os resultados do modelo de handicap asiático de cartões (`eve-soccer-handicap-cards`, política principal Kelly 1/8 em degraus 1u/1,25u/1,5u, base 100u): +175,0% de lucro sobre a banca e 1.615 apostas.
- Case consolidado atualizado: +637,5% de lucro sobre a banca, 6.614 apostas, ROI +8,95% e odd média 1,89, com o gráfico e o relatório mensal somando os três modelos.
- Adicionado "Cartões · Handicap asiático" aos mercados em destaque na página Cobertura e uma linha de exemplo de handicap no card de probabilidades da home.
- Texto da home atualizado com os novos números consolidados.
