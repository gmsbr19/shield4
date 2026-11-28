# Diagnóstico de Cibersegurança — Banco de perguntas

Nov 28, 2026 · @Thiago

## Como funciona

O representante da empresa responde de 17 a 24 perguntas em cerca de 5 minutos e recebe uma nota de 0 a 100 em cada uma das seis funções do NIST CSF 2.0, uma nota geral e as 3 lacunas mais urgentes, cada uma com uma ação recomendada.

1. Perfil (4 perguntas, sem nota): define qual bloco extra aparece.
2. Perguntas gerais: 17, para todas as empresas.
3. Bloco do segmento: +7 para Indústria ou +4 para Construção civil e projetos. Cada pergunta do bloco soma na função indicada.
4. Resultado na tela e PDF para baixar, gerado no próprio navegador.
5. Feedback opcional (3 perguntas).

Total por segmento: 17 (comércio, escritório e serviços, outros), 21 (construção), 24 (indústria).

### Escala de resposta

| Resposta | Valor | Observação |
| --- | --- | --- |
| Sim | 1 |  |
| Parcial | 0,5 | Existe, mas não cobre tudo ou não é feito sempre |
| Não | 0 |  |
| Não sei | 0 | Conta como lacuna e entra na contagem de pontos cegos |
| Não se aplica | — | Sai do cálculo; só aparece nas perguntas marcadas com (N/A) |

Peso de cada pergunta: 1 = boa prática; 2 = importante; 3 = crítica, ligada às falhas mais exploradas em ataques reais (phishing, ransomware, senha padrão).

### Cálculo

Nota de cada função, onde p é o peso e v o valor da resposta, considerando só as perguntas da função que não foram marcadas como Não se aplica:

```latex
N_f = \frac{\sum_i p_i \, v_i}{\sum_i p_i} \times 100
```

- Nota geral = média simples das seis notas de função.
- Prioridade de cada lacuna = peso × (1 − valor). As 3 maiores viram o top 3; em empate, vence a de maior peso e depois a que vem primeiro no questionário.
- Pontos cegos: o resultado mostra "Você respondeu Não sei em X perguntas. Descobrir essas respostas é o primeiro passo."

### Faixas do resultado

| Nota | Faixa | Mensagem na tela |
| --- | --- | --- |
| 0–39 | Crítica | Exposição alta. Comece pelas 3 ações abaixo ainda esta semana. |
| 40–59 | Vulnerável | Base frágil: há lacunas que ataques comuns exploram. |
| 60–79 | Em evolução | Boa base; falta consistência em algumas áreas. |
| 80–100 | Bem encaminhada | Mantenha a rotina e refaça o diagnóstico a cada 6 meses. |

Aviso fixo na tela de resultado: "Este diagnóstico é educativo e não substitui uma auditoria de segurança." Nenhuma faixa usa a palavra "segura", porque um questionário não comprova segurança.

## Perfil da empresa

Quatro perguntas sem nota abrem o teste: P1 decide qual bloco extra aparece, e as outras adaptam o texto das ações e alimentam as estatísticas do relatório.

| ID | Pergunta | Opções | Uso |
| --- | --- | --- | --- |
| P1 | Qual é o segmento da empresa? | Indústria · Construção civil e projetos · Comércio · Escritório e serviços · Outro | Indústria abre o bloco TO; Construção abre o bloco CC |
| P2 | Quantas pessoas trabalham na empresa? | 1–9 · 10–49 · 50–99 · 100–499 · 500 ou mais | Estatística; até 49 pessoas, as ações citam as regras de pequeno porte da ANPD |
| P3 | Quem cuida da TI da empresa? | Equipe própria · Empresa terceirizada · Uma pessoa que acumula a função · Ninguém | Ajusta o texto das ações ("peça ao seu fornecedor de TI...") |
| P4 | Qual é o seu papel na empresa? | Dono(a) ou sócio(a) · Gestor(a) · TI · Outro | Estatística |

Porte legal não depende só do número de pessoas (faturamento também conta), então P2 serve de aproximação e o texto deve dizer "se a sua empresa for de pequeno porte".

## Perguntas gerais (todas as empresas)

São 17 perguntas, de 2 a 6 por função do NIST CSF 2.0. Cada função tem uma página de conteúdo no site, e as ações do resultado levam até ela.

### Governar: quem decide e responde pela segurança

Página do site: Governança e LGPD.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| GV1 | Existe uma pessoa responsável pela segurança da informação, mesmo que acumule outra função? | 2 | Ninguém define prioridades nem responde quando algo dá errado. | Nomeie um responsável. Pela LGPD, a empresa também precisa de um encarregado de dados ou, se for de pequeno porte, ao menos de um canal de contato para os titulares. |
| GV2 | A empresa tem regras escritas sobre o uso de computadores, e-mail, senhas e celulares? | 2 | Cada pessoa age do seu jeito, e não há base para orientar nem cobrar. | Escreva uma política de 1 a 2 páginas com base no checklist da ANPD e colete a ciência de todos. |
| GV3 | A empresa sabe quais dados pessoais guarda (de clientes, funcionários e fornecedores), para quê e onde? | 2 | Não dá para proteger, apagar ou informar o titular sobre o que não se conhece. | Monte uma planilha com: dado, finalidade, onde fica, quem acessa e por quanto tempo. |

### Identificar: o que a empresa tem e o que é crítico

Página do site: Riscos e ativos.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| ID1 | Existe uma lista atualizada dos equipamentos e sistemas da empresa (computadores, celulares, servidores, serviços em nuvem)? | 2 | Equipamentos esquecidos ficam sem atualização e viram porta de entrada. | Liste tudo numa planilha com responsável e data da última atualização; revise a cada 6 meses. |
| ID2 | A empresa sabe quais sistemas e informações parariam a operação se ficassem fora do ar? | 2 | O esforço vai para o lugar errado, e o essencial fica sem proteção extra. | Escolha os 3 a 5 itens críticos e priorize backup e acesso restrito para eles. |

### Proteger: as barreiras do dia a dia

Página do site: Boas práticas (senhas, golpes e acessos); PR6 aponta para Backup e continuidade.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| PR1 | Cada pessoa usa o próprio usuário e senha, sem logins compartilhados? | 2 | Não dá para saber quem fez o quê, e uma senha vazada abre tudo. | Crie um usuário por pessoa e adote um gerenciador de senhas. |
| PR2 | O e-mail e os sistemas importantes exigem verificação em duas etapas? | 3 | Uma senha roubada por phishing basta para invadir a conta. | Ative a verificação em duas etapas primeiro no e-mail, depois no banco e nos sistemas de gestão. |
| PR3 | Os funcionários recebem orientação sobre golpes (phishing, boleto falso, falso suporte técnico) pelo menos uma vez por ano? | 3 | O golpe mais comum entra pelo e-mail ou pelo WhatsApp, não por falha técnica. | Faça uma conversa de 30 minutos com exemplos reais, usando os materiais do site e a Cartilha do CERT.br. |
| PR4 | Os computadores e sistemas são atualizados com regularidade e têm antivírus ativo? | 2 | Falhas já conhecidas e corrigidas pelo fabricante continuam abertas. | Ative as atualizações automáticas e confira todo mês se o antivírus está ligado. |
| PR5 | Quando alguém sai da empresa, os acessos dessa pessoa são removidos no mesmo dia? | 2 | Ex-funcionários e ex-fornecedores continuam entrando nos sistemas. | Tenha uma lista de desligamento: e-mail, sistemas, nuvem, Wi-Fi, chaves e crachás. |
| PR6 | Há backup automático dos dados importantes, com uma cópia fora do escritório ou desconectada da rede? | 3 | Um ransomware ou um disco queimado apaga anos de trabalho. | Siga a regra 3-2-1: 3 cópias, em 2 tipos de mídia, com 1 fora da empresa ou desconectada. |

### Detectar: perceber que algo está errado

Página do site: Sinais de ataque.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| DE1 | Alguém acompanha os alertas de segurança (antivírus, e-mail, login feito de lugar estranho)? | 2 | Um invasor pode ficar semanas na rede sem ser notado. | Defina quem recebe os alertas e reserve 15 minutos por semana para revisá-los. |
| DE2 | Os funcionários sabem a quem avisar quando clicam num link suspeito ou notam algo estranho? | 2 | Por medo ou desconhecimento, o problema só aparece quando já está grande. | Divulgue um contato único e deixe claro que avisar rápido nunca gera punição. |

### Responder: o que fazer no dia do ataque

Página do site: Incidentes e LGPD.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| RS1 | Existe um plano simples para um ataque (ransomware, conta invadida, vazamento) que diga quem chamar, o que desligar e quem decide? | 2 | Decisões no improviso aumentam o estrago e o tempo parado. | Escreva uma página com os contatos (TI, banco, seguradora, advogado) e os primeiros passos. |
| RS2 | A empresa sabe que um incidente com dados pessoais que possa causar risco ou dano relevante precisa ser comunicado à ANPD e aos titulares? | 2 | Sanções e dano à reputação por comunicar tarde ou não comunicar. | Registre no plano o prazo de 3 dias úteis a partir do conhecimento do incidente (o dobro para pequeno porte) e o link do formulário da ANPD. |

### Recuperar: voltar a operar

Página do site: Backup e continuidade.

| ID | Pergunta | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- |
| RC1 | A restauração do backup foi testada nos últimos 12 meses? | 2 | Muitas empresas só descobrem que o backup falha no dia em que precisam dele. | A cada 6 meses, restaure uma pasta e um sistema de teste e anote quanto tempo levou. |
| RC2 | A empresa sabe por quanto tempo aguenta ficar sem os sistemas principais e como voltaria a operar? | 2 | A parada se estende porque ninguém sabe o que religar primeiro. | Defina a ordem de retorno dos sistemas e uma forma manual de trabalhar enquanto isso. |

## Bloco Indústria: chão de fábrica (TO)

Aparece quando P1 = Indústria e é o diferencial do teste: 7 perguntas sobre a tecnologia de operação (TO), as máquinas e redes da produção, que testes genéricos de TI ignoram. No site, cada termo técnico (CLP, IHM, SCADA) ganha uma explicação curta ao passar o mouse ou tocar.

Página do site: Segurança na Indústria 4.0.

| ID | Pergunta | Função | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- | --- |
| TO1 | As máquinas conectadas (CLPs, IHMs, supervisório/SCADA, robôs) ficam numa rede separada da rede do escritório? | Proteger | 3 | Um vírus que chega por e-mail no escritório alcança a linha de produção. | Separe as redes com firewall ou VLAN e libere só a comunicação necessária (zonas e conduítes da IEC 62443). |
| TO2 | A senha de fábrica dos equipamentos industriais e IoT (CLPs, IHMs, câmeras, roteadores, sensores) foi trocada? | Proteger | 3 | Senhas padrão são públicas e testadas automaticamente por atacantes. | Troque todas e registre as novas num local de acesso restrito. |
| TO3 (N/A) | O acesso remoto de fornecedores e integradores às máquinas só é liberado quando necessário, com login individual e registro? | Proteger | 3 | Um programa de acesso remoto sempre ligado é uma porta aberta permanente. | Desligue o acesso quando não estiver em uso e libere sob pedido, com data e responsável. |
| TO4 | Os computadores do chão de fábrica usam sistemas que ainda recebem atualizações do fabricante, ou os antigos ficam isolados da rede? | Identificar | 2 | Sistemas sem suporte, como versões antigas do Windows, têm falhas que nunca serão corrigidas. | Liste esses computadores e isole da rede os que não podem ser trocados. |
| TO5 | O uso de pendrives e notebooks externos nas máquinas é controlado? | Proteger | 2 | Mídia removível é uma via clássica de infecção em redes industriais, como no caso Stuxnet. | Bloqueie as portas USB sem uso e passe arquivos por um computador com antivírus antes. |
| TO6 | Existe cópia dos programas das máquinas (lógica dos CLPs, receitas, parâmetros) guardada fora delas? | Recuperar | 3 | Se a máquina for apagada ou trocada, a produção para até alguém reprogramar do zero. | Guarde cópias com data e versão num local que tenha backup. |
| TO7 | A equipe saberia operar em modo manual ou seguro se a rede ou o supervisório parassem? | Responder | 2 | Uma queda de rede vira parada total da fábrica. | Escreva e treine o procedimento manual das linhas críticas. |

## Bloco Construção civil e projetos

Aparece quando P1 = Construção civil e projetos: 4 perguntas sobre arquivos de projeto, equipamentos de campo e dados de trabalhadores, que cobrem a parte de Engenharia Civil do grupo.

Página do site: Segurança em projetos e obras.

| ID | Pergunta | Função | Peso | Risco se a resposta for Não | Ação recomendada |
| --- | --- | --- | --- | --- | --- |
| CC1 | Os arquivos de projeto (BIM, CAD, memoriais) ficam num local central, com controle de acesso e histórico de versões? | Proteger | 2 | Versões espalhadas em pendrives e e-mails se perdem, vazam ou levam à obra executada com o projeto errado. | Centralize num servidor ou numa nuvem com permissão por pasta e histórico ativado. |
| CC2 | Os projetos são enviados a clientes e parceiros por links com senha ou prazo de validade, e não como anexos ou links abertos? | Proteger | 2 | Um link aberto encaminhado expõe o projeto a qualquer pessoa. | Use links com senha e validade e revogue o acesso quando o trabalho acabar. |
| CC3 (N/A) | Os equipamentos de obra conectados (drones, câmeras, estações totais, tablets de campo) têm senha trocada e software atualizado? | Proteger | 2 | Equipamentos de campo viram acesso fácil à rede ou aos dados da obra. | Inclua esses equipamentos na lista de ativos (ID1) e troque as senhas padrão. |
| CC4 | Os dados pessoais coletados na obra (documentos de trabalhadores, fotos, biometria de acesso ao canteiro) ficam com acesso restrito e só pelo tempo necessário? | Governar | 2 | Biometria é dado pessoal sensível pela LGPD, e um vazamento gera responsabilidade para a empresa. | Restrinja o acesso, defina o prazo de descarte e informe os trabalhadores sobre o uso dos dados. |

## Feedback após o resultado

Três perguntas opcionais logo abaixo do resultado. F1 e F2 alimentam o indicador "Relevância e impacto social" da seção 10 do trabalho, e F3 mostra que conteúdo produzir para o Instagram.

| ID | Pergunta | Opções |
| --- | --- | --- |
| F1 | O resultado foi útil para a sua empresa? | Escala de 1 a 5 |
| F2 | Pretende adotar alguma das ações recomendadas nos próximos 30 dias? | Sim · Talvez · Não |
| F3 | Que tema você gostaria de entender melhor? | Golpes e phishing · Senhas e acessos · Backup · LGPD · Segurança industrial · Outro |

## Dados coletados e LGPD

O teste é anônimo por padrão e guarda só o necessário para as estatísticas do projeto. Num trabalho sobre proteção de dados, o próprio teste precisa seguir a LGPD.

| Dado | Guardado? | Para quê |
| --- | --- | --- |
| Perfil (segmento, porte, quem cuida da TI, papel) | Sim | Comparar resultados por tipo de empresa |
| Respostas e notas por função | Sim | Estatísticas do relatório: médias e lacunas mais comuns |
| Feedback (F1 a F3) | Sim | Avaliação do projeto |
| Nome da empresa, nome e e-mail de quem respondeu | Só com consentimento | Enviar o relatório por e-mail ou citar a empresa no trabalho |
| IP, localização e identificadores do navegador | Não | Desnecessários para o objetivo |

- A caixa de consentimento vem desmarcada e diz o que é guardado, para quê, por quanto tempo e como pedir a exclusão.
- O PDF é gerado no navegador; o relatório completo não precisa passar por servidor.
- Uma política de privacidade curta fica no rodapé e na tela inicial do teste.
- Para medir acessos, um analytics sem cookies (Plausible ou Umami) evita o banner de cookies. Com Google Analytics, use um banner em que recusar seja tão fácil quanto aceitar.
- Prazo de guarda: até o fim da avaliação do projeto. Depois, mantém-se só os números agregados.

No trabalho, isso pode ser descrito como privacidade desde a concepção (privacy by design).

## Referências

Estas são as fontes do banco de perguntas, já no formato ABNT, e podem entrar na seção 12 do trabalho, que hoje só cita o guia da UNIP. A LGPD é citada no texto (BRASIL, 2018), mas ainda falta na lista.

- AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (Brasil). **Guia orientativo sobre segurança da informação para agentes de tratamento de pequeno porte**. Versão 1.0. Brasília, DF: ANPD, out. 2021. Disponível em: [gov.br/anpd](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-vf.pdf/@@display-file/file). Acesso em: 28 nov. 2026. O [checklist que acompanha o guia](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/checklist-vf.pdf/@@display-file/file) serve de base para GV2.
- AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (Brasil). **Resolução CD/ANPD nº 2, de 27 de janeiro de 2022**. Aprova o Regulamento de aplicação da LGPD para agentes de tratamento de pequeno porte. Brasília, DF: ANPD, 2022.
- AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (Brasil). **Resolução CD/ANPD nº 15, de 24 de abril de 2024**. Aprova o Regulamento de Comunicação de Incidente de Segurança. Diário Oficial da União, Brasília, DF, 26 abr. 2024. Disponível em: [in.gov.br](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024). Acesso em: 28 nov. 2026.
- BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Diário Oficial da União, Brasília, DF, 15 ago. 2018. Disponível em: [planalto.gov.br](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm). Acesso em: 28 nov. 2026.
- CERT.BR. **Cartilha de Segurança para Internet**. São Paulo: NIC.br. Disponível em: [cartilha.cert.br](https://cartilha.cert.br/). Acesso em: 28 nov. 2026.
- INTERNATIONAL ELECTROTECHNICAL COMMISSION. **IEC 62443**: security for industrial automation and control systems (série de normas). Genebra: IEC.
- NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY. **NIST Cybersecurity Framework 2.0**: guia de início rápido para pequenas empresas. NIST SP 1300 por. Gaithersburg, MD: NIST, fev. 2024. DOI: [10.6028/NIST.SP.1300.por](https://doi.org/10.6028/NIST.SP.1300.por).
- NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY. **NIST Cybersecurity Framework 2.0**: guia de recursos e visão geral. NIST SP 1299 por. Gaithersburg, MD: NIST, fev. 2024. DOI: [10.6028/NIST.SP.1299.por](https://doi.org/10.6028/NIST.SP.1299.por).
