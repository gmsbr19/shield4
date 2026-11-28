# ScoreBar

Nota de 0 a 100 de uma função do NIST CSF 2.0 na tela de resultado: nome, número, barra na cor da faixa e o selo da faixa.

- Use uma ScoreBar por função (Governar, Identificar, Proteger, Detectar, Responder, Recuperar), dentro de um GlassPanel, em duas colunas no desktop e uma no celular.
- A faixa sai da nota: 0–39 Crítica, 40–59 Vulnerável, 60–79 Em evolução, 80–100 Bem encaminhada (`Escudo.bandFor`). Passe `band` só se a regra mudar.
- A barra cresce do zero ao aparecer (`duration-fill`); com movimento reduzido, aparece cheia.
- A barra tem `aria-label` completo ("Proteger: 54 de 100, faixa Vulnerável"); a cor nunca é a única pista.
- O consumidor fornece: `label`, `score`.
