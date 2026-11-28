# NavBar

Menu principal em pílula de vidro forte, preso a 12px do topo, com o nome Escudo 4.0, os links, o ThemeToggle e a ação principal.

- Links do site: Início, Riscos, Guia, Cartilha, Sobre. O diagnóstico não entra como link porque o `cta` já leva lá. Marque a página atual com `current: true` (vira `aria-current="page"`).
- `cta` é o botão "Fazer o diagnóstico". Tire-o nas telas do próprio diagnóstico.
- `actions` recebe o `<ThemeToggle compact />`.
- Abaixo de 860px, links e CTA vão para uma gaveta de vidro aberta pelo botão de menu (44px, `aria-expanded`). Tocar num link fecha a gaveta.
- O nome não é logo: "Escudo" em `ink` e "4.0" em `accent-ink`, IBM Plex Sans 600.
- O consumidor fornece: `links`, `cta`, `actions`, `homeHref`.
