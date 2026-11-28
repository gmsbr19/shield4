# QuestionCard

Uma pergunta do diagnóstico: chip com a função e o ID, contador, barra de progresso, a pergunta, uma dica opcional, as opções de resposta e os botões Voltar e Próxima.

- Opções fixas: Sim, Parcial ("Existe, mas não cobre tudo"), Não, Não sei ("Conta como ponto cego"). `allowNA` acrescenta "Não se aplica", só nas perguntas marcadas (N/A) no banco de perguntas.
- `functionName` e `id` vêm do banco de perguntas ("Proteger", "PR2"). Nas perguntas do perfil (P1 a P4), omita os dois.
- `hint` explica termos técnicos em uma frase. Use quando a pergunta tiver CLP, IHM, SCADA, BIM ou siglas.
- "Próxima" fica desabilitado até haver resposta. Na última pergunta, `nextLabel="Ver resultado"`.
- Entre perguntas, a página troca o card com o movimento descrito em Movimento (saída e entrada de 16px, `duration-slow`).
- Opções são `<input type="radio">` reais dentro de `<fieldset>` com `<legend>`: o teclado funciona sem código extra.
- O consumidor fornece: `question`, `value`/`onChange`, `step`/`total`, `onBack`/`onNext`.
