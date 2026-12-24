# Plano de design e arquitetura

## Marca

- Logo: `Group.svg` (símbolo + "eve") e `Group-1.svg` (símbolo + "eve.forecasting"), copiados para `src/assets` com preenchimento `currentColor`.
- Paleta oficial: Preto `#0B0D0E`, Branco `#F4F3EF`, Petróleo `#0F8B83`, Grafite `#1C2526`. O tema é escuro do topo ao rodapé; superfícies alternam entre Preto e misturas de Grafite, com texto em Branco e Petróleo claro para contraste AA.
- Tipografia: Plus Jakarta Sans (títulos, números e rótulos funcionais) + DM Sans (texto corrido), hospedadas em `public/fonts` em WOFF2 com `font-display: swap`.
- Grid: 12 colunas, largura máxima 1240px, alinhamento à esquerda, espaçamento em múltiplos de 8px, raios de 0 a 4px, separação por fio de 1px.

## Elemento memorável

O site inteiro mantém o fundo escuro do hero. A lâmpada no topo abre um feixe em petróleo, a lista de sinais do modelo rola com probabilidade, odd e EV, e as seções seguintes surgem no scroll com deslocamento vertical enquanto superfícies alternadas criam ritmo. Os cases usam barras de ROI mensal com os dados reais dos relatórios.

## Efeitos escolhidos (CSS, com fallback sem animação)

- `scroll-driven-animations.style`: borda do cabeçalho ao rolar, barra de progresso, paralaxe da lâmpada/card, desenho do gráfico e surgimento das seções no scroll (`view()`).
- `Magic UI` (recriado em CSS, sem React nem JavaScript): lâmpada com feixe que se dissipa e parallax, lista infinita de probabilidades otimizada com `translate3d` e `contain`, preloader com skeleton e fade cruzado.
- `Codrops`: coluna fixa na seção "Como funciona" em telas largas (`position: sticky`).
- `Uiverse`: estados de foco e hover de botões e links, revisados para teclado e `prefers-reduced-motion`.

## Conteúdo e dados

- `src/content/*.json`: todo o texto, links, números, ligas, equipe, rotas e tokens de tema. Componentes não guardam copy nem cores.
- Posicionamento: probabilidades sob demanda com Machine Learning e AI-Powered; escanteios e cartões são mercados em destaque e novos esportes, ligas e mercados são sob demanda.
- Case consolidado com foco no lucro sobre a banca em %, gráfico acumulado e relatório mensal; sem links para código, sem datas de período e sem divisão por modelo.
- Build: React + Vite em modo multipágina com HTML pré-renderizado por rota e idioma (`pt-BR` na raiz, `en` em `/en/`), sem pacote de JavaScript no cliente.

## Conteúdo e pendências

- A home fala com apostadores e usa EV no card de probabilidades; a página Para bookies usa odds justas de Over e Under somando 100% e vig recomendado.
- O Case informa que as entradas ocorrem entre 6 horas e 30 minutos antes do jogo.
- O conteúdo não usa placeholders visíveis. Permanecem decisões de briefing registradas no README e no CHANGELOG (contato só por Telegram e revisão jurídica da privacidade e dos números publicados).
