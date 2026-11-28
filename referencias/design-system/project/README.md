Escudo 4.0 é o site educativo do projeto de extensão da UNIP sobre segurança digital na engenharia e na Indústria 4.0. O site explica os riscos em linguagem simples e leva o visitante a um diagnóstico de 5 minutos para a empresa dele. O estilo é tech sóbrio: muito espaço, vidro fosco sutil sobre um fundo com brilhos suaves, um único destaque ciano e animações discretas. Cada página tem um objetivo, e o ciano aponta para ele.

## Conteúdo e voz

- Escreva em português do Brasil, tratando o leitor por "você". Frases curtas, voz ativa, sem jargão sem explicação: o primeiro uso de CLP, IHM, SCADA, phishing ou ransomware ganha uma explicação de meia linha.
- Informe sem assustar. Nada de "sua empresa vai ser hackeada" nem contagem regressiva. Mostre o risco e a ação que resolve: "Uma senha roubada basta para invadir a conta. Ative a verificação em duas etapas."
- Use maiúscula só no início da frase em títulos, botões e menus: "Fazer o diagnóstico", não "Fazer O Diagnóstico".
- Botões começam com verbo e dizem o que acontece: "Fazer o diagnóstico", "Baixar a cartilha", "Ver minhas prioridades".
- Use números concretos quando houver fonte ("prazo de 3 dias úteis para comunicar à ANPD"). Não invente estatísticas.
- Não use emoji. Ícones só onde ajudam a reconhecer algo (faixas de risco, tema, menu).
- O diagnóstico nunca diz que a empresa está "segura". As faixas são Crítica, Vulnerável, Em evolução e Bem encaminhada.

## Cores e temas

- O site segue o tema do sistema por padrão (`prefers-color-scheme`). O ThemeToggle oferece Sistema, Claro e Escuro e guarda a escolha no `localStorage`; Sistema é o valor inicial.
- O `<html>` sempre recebe `data-theme="light"` ou `data-theme="dark"`. Com Sistema (ou nada salvo), o valor vem de `matchMedia('(prefers-color-scheme: dark)')` e acompanha a mudança do sistema ao vivo.
- Aplique o tema antes da primeira pintura para a tela não piscar: um script inline no `<head>`, antes do CSS, lê o `localStorage` e grava o `data-theme`. A troca de tema não é animada.
- Fundo: `bg` com dois brilhos, `bg-glow-1` (ciano) e `bg-glow-2` (frio), como formas grandes desfocadas com `blur-glow`. Eles existem para o vidro ter o que desfocar; sem eles o vidro parece cinza chapado.
- Texto: `ink` para títulos e corpo, `ink-muted` para apoio, `ink-subtle` só para legendas sobre `bg`, `surface-glass` ou `surface-solid`.
- Ciano: `accent` é preenchimento (botão primário, com texto `on-accent`, nunca branco) e brilho decorativo. Para texto, links, opção selecionada, barra de progresso e qualquer marca com significado, use `accent-ink`. No tema claro, `accent` sobre o fundo tem só 2,2:1 e não pode carregar informação sozinho.
- Use um único botão primário por tela, para o objetivo daquela tela.
- Faixas de risco: `risk-critical`, `risk-vulnerable`, `risk-evolving`, `risk-good`, com fundos `-soft` nos selos. Elas aparecem só no resultado do diagnóstico, sempre com rótulo, ícone e número. O ciano nunca é usado como cor de faixa.

## Tipografia

- IBM Plex Sans para tudo (`--font-sans`), IBM Plex Mono para rótulos técnicos, contadores e notas (`--font-mono`). Carregue do Google Fonts: Sans 400, 500 e 600; Mono 400 e 500.
- Hierarquia: `display-xl` só no título da Home; `display` abre as páginas internas e o resultado; `h1` a `h3` para seções e cards; `body-lg` para o lead; `body` para texto corrido; `small` para notas.
- `label` (mono, caixa alta, 0,08em) para sobrelinhas e chips como "PROTEGER · PR2". `data` para "Pergunta 9 de 24". `score` para a nota geral. Números sempre com `font-variant-numeric: tabular-nums`.
- No celular (abaixo de 640px): `display-xl` 40px, `display` 34px, `h1` 28px. Use `clamp()` entre os dois tamanhos.
- Texto corrido em no máximo `container-text` (720px) de largura.

## Vidro fosco

- Receita: `background: var(--surface-glass)`, `backdrop-filter: blur(var(--blur-md)) saturate(160%)` (com o prefixo `-webkit-`), `border: 1px solid var(--line)`, `box-shadow: var(--shadow-glass)`, cantos `radius-lg`. A classe `esc-glass` do bundle já faz isso.
- Para o que fica por cima do conteúdo (menu fixo, gaveta, diálogos), use `surface-glass-strong` com `blur-lg` (`esc-glass--strong`).
- No máximo dois níveis: vidro dentro de vidro só para controles (botão secundário, ThemeToggle). Nunca um card de vidro dentro de outro.
- Texto sobre vidro é sempre `ink` ou `ink-muted`. Os pares foram medidos com o vidro sobre `bg` e sobre o brilho mais claro, nos dois temas.
- Plano B obrigatório: quando o navegador não suporta `backdrop-filter` (`@supports not`) ou o usuário pede `prefers-reduced-transparency: reduce`, troque o preenchimento por `surface-solid`. O bundle já inclui as duas regras.
- Desempenho: até 6 elementos com blur visíveis ao mesmo tempo. No celular, nada acima de `blur-md`. Nunca anime o valor do blur nem a opacidade de um elemento com blur.

## Movimento

- Anime só `transform` e `opacity`. Hover e pressionar: `duration-fast` com `ease-standard`. Seleções, toggles e o menu: `duration-base` com `ease-out`.
- Seções entram ao rolar uma vez só: opacidade 0 → 1 e `translateY(12px)` → 0, `duration-reveal`, `ease-out`, 60ms de intervalo entre itens (classe `esc-reveal` com `--i` = índice).
- Diagnóstico: a pergunta que sai some e a nova entra deslizando 16px na direção do avanço, `duration-slow`, `ease-in-out`. A barra de progresso avança em `duration-slow`.
- Resultado: as barras de nota crescem a partir de zero em `duration-fill` e a nota geral conta até o valor no mesmo tempo.
- Card clicável no hover: sobe 2px e troca `shadow-glass` por `shadow-raised`. Botão pressionado: `scale(0.98)`.
- Os brilhos do fundo ficam parados. Se tiverem deriva, que seja lenta (30s ou mais) e desligada com movimento reduzido.
- `prefers-reduced-motion: reduce`: sem deslocamento nem escala; entradas viram fade de 150ms ou nada, e as barras aparecem já cheias. O bundle já cobre os componentes.

## Layout e espaçamento

- Grade de 12 colunas em `container-max` (1200px), gutter `space-5`, margens laterais `space-4` no celular e `space-6` a partir de 768px.
- Entre seções: `space-9` no desktop, `space-8` no celular. Dentro de uma seção: `space-6` entre blocos.
- Cards: `space-5` de padding (`esc-glass--pad-md`); o painel do diagnóstico e o do resultado usam `space-7` no desktop e `space-6` no celular, cantos `radius-xl`.
- Menu: barra flutuante em pílula, `nav-height`, presa a `space-3` do topo, largura `container-max`. Abaixo de 860px os links vão para uma gaveta aberta pelo botão de menu.
- Alvos de toque com pelo menos `touch-min` (44px) nos dois eixos.
- Pontos de quebra: 640px (celular), 860px (menu), 1024px (grade cheia).

## Estados e foco

- Foco do teclado em todo elemento interativo: `box-shadow: var(--shadow-focus)` em `:focus-visible` (2px na cor do fundo e 2px em `focus`). Nunca remova o contorno sem pôr o anel no lugar.
- Hover em link e botão ghost: fundo `accent-soft`. Opção de resposta: borda `accent-ink` no hover; selecionada, borda `accent-ink`, fundo `accent-soft` e o ponto preenchido.
- Desabilitado: opacidade 0,5 e `cursor: not-allowed`. O botão "Próxima" fica desabilitado até haver uma resposta.
- Controles usam HTML de verdade: `<button>`, `<a href>`, `<input type="radio">` dentro de `<fieldset>` com `<legend>`. ThemeToggle é um `radiogroup` navegável pelas setas.

## Acessibilidade

- Todo texto tem pelo menos 4,5:1 nos dois temas, medido sobre `bg`, os dois vidros (sobre `bg` e sobre `bg-glow-1`) e `surface-solid`. Bordas de controle (`line-strong`) e o anel de foco têm pelo menos 3:1.
- Faixas de risco nunca dependem só da cor: o selo traz ícone e nome, e a barra traz o número e um `aria-label` como "Proteger: 54 de 100, faixa Vulnerável".
- Respeite `prefers-reduced-motion` e `prefers-reduced-transparency` (seções acima).

## Iconografia

- Ícones de traço em grade de 24px, traço 1,75, cantos e pontas arredondados, `currentColor`, inline no HTML com `aria-hidden="true"`. Tamanhos: 16px em selos e no ThemeToggle, 20px no menu e em botões.
- O bundle traz os ícones de que os componentes precisam (sistema, sol, lua, menu, fechar, seta e os quatro das faixas), em `Escudo.Icon`. Para outros, use Lucide (licença ISC), que tem o mesmo traço.
- Botão só com ícone leva `aria-label`.

## Marca

- O projeto ainda não tem logo. Escreva o nome em texto: "Escudo" em IBM Plex Sans 600 na cor `ink` e "4.0" em `accent-ink`, como no NavBar. Não desenhe escudos, cadeados ou hackers de capuz.
- Nome por extenso no texto: "Escudo 4.0".

## Componentes

- `Button`: primário, secundário (vidro) e ghost; tamanhos md e lg; vira `<a>` quando recebe `href`.
- `GlassPanel`: a superfície de vidro para cards e painéis.
- `ThemeToggle`: Sistema / Claro / Escuro.
- `NavBar`: menu fixo em pílula, com gaveta no celular.
- `QuestionCard`: uma pergunta do diagnóstico com progresso, opções e navegação.
- `ScoreBar` e `RiskBadge`: nota de uma função e selo da faixa, para a tela de resultado.

Os componentes estão em `components/bundle.js` como `window.Escudo`, precisam de React 18 na página e das classes de `components/bundle.css`. Utilitários de layout no mesmo CSS: `esc-ambient` (fundo com os dois brilhos) e `esc-reveal` (entrada ao rolar).
