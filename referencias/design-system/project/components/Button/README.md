# Button

Botão de ação em pílula, em três variantes: primário (ciano), secundário (vidro com borda) e ghost (texto em `accent-ink`).

- **Primário** uma vez por tela, para o objetivo dela: "Fazer o diagnóstico" na Home, "Próxima" na pergunta, "Baixar a cartilha" na página da cartilha.
- **Secundário** para a segunda ação ao lado do primário ("Ler sobre os riscos").
- **Ghost** para ações de baixo peso: "Voltar", "Ver fontes", links dentro de cards.
- Tamanho `lg` (52px) no hero da Home e no fim de fluxos; `md` (44px) no resto.
- Rótulo começa com verbo, em caixa de frase. Ícone de seta (`iconAfter="arrowRight"`) só em ações que levam a outra tela.
- Com `href`, vira `<a>`. Sem `href`, é `<button type="button">`. Passe `disabled` para bloquear; o primário desabilitado fica com opacidade 0,5.
- O consumidor fornece: `children` (rótulo), `onClick` ou `href`.
