# GlassPanel

A superfície de vidro fosco do sistema: cards de conteúdo, o painel do diagnóstico e o do resultado.

- Só funciona bem sobre o fundo com brilhos (`esc-ambient` ou os brilhos da página). Sobre `bg` liso, prefira nenhum card.
- `level="strong"` para o que fica por cima do conteúdo (barras fixas, diálogos). O padrão serve para cards.
- `padding="lg"` (space-7 e radius-xl) para os painéis principais do diagnóstico e do resultado; `md` para cards; `none` quando o conteúdo tem o próprio respiro.
- `interactive` só quando o card inteiro é clicável (por exemplo, um card de tema que leva à página dele). Nesse caso, ponha o link no título e estenda a área clicável com CSS.
- Nunca coloque um GlassPanel dentro de outro.
- O consumidor fornece: `children`, e `as` quando a semântica pede (`section`, `article`, `li`).
- Sem suporte a `backdrop-filter` ou com transparência reduzida, vira `surface-solid` sozinho.
