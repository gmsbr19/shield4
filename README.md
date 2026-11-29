# Shield 4.0

Site do projeto de extensão da UNIP sobre segurança digital na Indústria 4.0, com o diagnóstico de cibersegurança para empresas.

No ar em https://shield4.vercel.app.

Feito em Next.js (App Router) com TypeScript, a partir dos protótipos aprovados no Claude Design. As páginas de conteúdo são estáticas; só o diagnóstico roda no navegador.

## Como rodar

Precisa do Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:3000
```

Outros comandos:

| Comando | Para quê |
| --- | --- |
| `npm run build` e `npm start` | Versão de produção, como vai para a Vercel |
| `npm test` | Testes do diagnóstico (Vitest) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Checagem de tipos do TypeScript |
| `npm run tokens` | Gera `src/styles/tokens.css` a partir do `tokens.json` do design system (roda sozinho antes de `dev` e `build`) |

Em desenvolvimento, a abertura do diagnóstico mostra o link "Ver exemplo de resultado", que pula direto para um resultado de exemplo. Na versão publicada ele não aparece.

## Onde fica cada coisa

| Pasta | Conteúdo |
| --- | --- |
| `referencias/` | Cópias dos protótipos, do design system, do mapa do site e do banco de perguntas. Não são usadas pelo site; servem de fonte e para os testes compararem os textos. |
| `src/app/` | Uma pasta por página (`riscos/`, `guia/`, `diagnostico/`…), a Home em `page.tsx` e a rota `api/respostas/`. |
| `src/components/` | Componentes do design system (`escudo/`, iguais ao protótipo), menu e fundo (`EscRoot.tsx`), rodapé e o diagnóstico. |
| `src/content/` | Textos e dados: `diagnostico/perguntas.ts`, `diagnostico/textos.ts` e `site.ts`. |
| `src/lib/diagnostico/` | Cálculo das notas, validação do envio, sessão no navegador e o PDF. |
| `src/lib/armazenamento/` | Onde as respostas são guardadas: a planilha do Google Sheets (veja "Guardar as respostas no Google Sheets"). |
| `google-sheets/` | `Codigo.gs`, o Apps Script que fica dentro da planilha e grava as respostas. |
| `src/styles/` | CSS copiado dos protótipos (`escudo/`, sem alterações), `paginas.css` (páginas sem protótipo) e a ligação das fontes. |

## Como editar os textos

**Perguntas, pesos, riscos, ações e dicas do diagnóstico:** `src/content/diagnostico/perguntas.ts`.
**Perfil, faixas, nomes das áreas, feedback:** `src/content/diagnostico/textos.ts`.

Esses arquivos são conferidos contra o banco de perguntas e o mapa do site em `referencias/` pelo `npm test`. Ao mudar um texto:

1. Mude o texto no documento (banco de perguntas ou mapa do site).
2. Copie a versão nova do documento para `referencias/` (mesmo nome de arquivo).
3. Mude o arquivo em `src/content/diagnostico/`.
4. Rode `npm test`. Se algo não bater, o teste diz qual pergunta e qual campo.

**Textos das páginas:** ficam direto no arquivo de cada página, em `src/app/<página>/page.tsx` (a Home em `src/app/page.tsx`, o diagnóstico em `src/components/diagnostico/Diagnostico.tsx`, o rodapé em `src/components/Rodape.tsx`). Basta procurar a frase e trocar.

**Descrição para buscadores e endereço do site:** `src/content/site.ts`.

**Cores, espaçamentos e fontes:** vêm do design system (`referencias/design-system/.../tokens.json`). Não edite o CSS em `src/styles/escudo/`: ele é cópia fiel do protótipo.

## Publicar na Vercel (plano Hobby, gratuito)

1. Crie um repositório no GitHub e envie este projeto (`git push`).
2. Entre em [vercel.com](https://vercel.com) com a conta do GitHub e clique em **Add New… → Project**.
3. Escolha o repositório e clique em **Import**. A Vercel reconhece o Next.js sozinha: não mude o comando de build nem a pasta de saída.
4. Opcional: em **Environment Variables**, crie `NEXT_PUBLIC_SITE_URL` com o endereço final (por exemplo `https://shield4.vercel.app`). Sem ela, o site usa o domínio de produção que a Vercel informa.
5. Clique em **Deploy** e espere terminar.
6. No painel do projeto, abra a aba **Analytics** e clique em **Enable** para ligar a contagem de visitas (Vercel Web Analytics, sem cookies).
7. Para trocar o endereço, vá em **Settings → Domains**. O domínio gratuito fica no formato `nome.vercel.app`.

Cada `git push` na branch principal publica uma versão nova. Push em outras branches gera um endereço de prévia.

A contagem de visitas só funciona no site publicado. Rodando no seu computador, o console mostra um erro 404 em `/_vercel/insights/script.js`, e isso é normal.

## Guardar as respostas no Google Sheets

As respostas do diagnóstico e do feedback vão para uma planilha do Google. Quem grava é um Apps Script dentro da própria planilha (`google-sheets/Codigo.gs`). O site chama esse script pelo servidor, com um token secreto, então o endereço e o token nunca aparecem para quem visita. Sem as duas variáveis do passo 5, o site funciona normalmente, mas não guarda nada (o log da Vercel avisa).

Use uma conta Google pessoal (Gmail) do grupo. Contas de instituição, como a da UNIP, costumam bloquear a opção "Qualquer pessoa" do passo 4.

1. **Crie a planilha.** No Google Drive, crie uma planilha em branco (por exemplo, "Shield 4.0 — respostas"). Compartilhe só com o grupo: ela guarda as respostas das empresas.
2. **Cole o script.** Na planilha, abra **Extensões → Apps Script**. Apague o código de exemplo, cole todo o conteúdo de `google-sheets/Codigo.gs` e clique em **Salvar**.
3. **Gere o token.** No topo do editor, escolha a função `configurar` e clique em **Executar**. O Google pede autorização: escolha a conta, clique em **Avançado → Acessar (não seguro)** e depois em **Permitir**. O aviso aparece porque o script é de vocês e não passou pela verificação do Google. No **Registro de execução** aparece o token: copie.
4. **Publique como app da Web.** Clique em **Implantar → Nova implantação**, escolha o tipo **App da Web** (no ícone de engrenagem) e configure **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**. Clique em **Implantar** e copie o **URL do app da Web**, que termina em `/exec`. "Qualquer pessoa" só quer dizer que o endereço recebe chamadas; sem o token, nada é gravado.
5. **Configure a Vercel.** No projeto, vá em **Settings → Environment Variables** e crie as duas variáveis, marcando **Production** e **Preview**:
   - `GOOGLE_SHEETS_URL`: o URL do passo 4
   - `GOOGLE_SHEETS_TOKEN`: o token do passo 3

   Depois, em **Deployments**, abra o menu do último deploy e clique em **Redeploy**, para as variáveis passarem a valer.
6. **Teste.** No site publicado, faça um diagnóstico até o resultado. Em alguns segundos aparece na planilha a aba **Diagnosticos** com uma linha. O feedback cria a aba **Feedback**.

Para testar no seu computador, copie `.env.example` para `.env.local`, preencha as duas variáveis e rode `npm run dev`. Use uma planilha de teste, para não misturar com os dados reais.

**Como a planilha fica**

- **Diagnosticos:** id da rodada, data, perfil (segmento, pessoas, quem cuida da TI e papel), nota geral, faixa, nota de cada área, quantos "Não sei" e uma coluna por pergunta (GV1 a CC4) com a resposta. As perguntas que não valem para o segmento ficam vazias.
- **Feedback:** id da rodada, data, as três respostas do feedback e o nome da empresa, só quando a pessoa autorizou.
- O id liga o feedback à rodada. Se a pessoa voltar e mudar uma resposta, a mesma linha é atualizada, sem duplicar.
- Não renomeie nem reordene a primeira linha: é ela que diz em que coluna vai cada dado. Para analisar, crie outras abas ou copie os dados para outra planilha.

**Se algo der errado**

- **Nada aparece na planilha:** abra **Logs** no projeto da Vercel e procure por `api/respostas`. A mensagem diz o motivo, por exemplo "não autorizado" (o token da Vercel não é o da planilha) ou "não é JSON" (URL errado: use o que termina em `/exec`).
- **Mudou o `Codigo.gs`:** cole de novo no editor, vá em **Implantar → Gerenciar implantações**, edite a implantação e escolha **Nova versão**. Assim o URL continua o mesmo.
- **Trocar o token:** em **Configurações do projeto → Propriedades do script**, apague `TOKEN`, rode `configurar` de novo e atualize a variável na Vercel.
- **Fim do prazo de guarda** (`[DATA]` na Privacidade): apague as linhas e guarde só os números somados, como diz a política.

## Pendências

### Entre colchetes no site (aparecem assim até serem definidos)

| Texto | Onde aparece |
| --- | --- |
| `[E-MAIL DO PROJETO]` | Sobre e Privacidade |
| `[DATA]` | Privacidade (prazo de guarda e última atualização) |
| `[FERRAMENTA]` | Privacidade (medição de visitas). O site usa a Vercel Web Analytics, que não usa cookies. |

### Falta fazer ou decidir

- **Ligar a planilha:** o código já grava no Google Sheets; falta criar a planilha e configurar as variáveis na Vercel (veja "Guardar as respostas no Google Sheets").
- **Privacidade:** vale a política dizer que as respostas ficam guardadas numa planilha do Google, acessível só ao grupo.
- **Adaptar o texto das ações pela resposta de P3** (quem cuida da TI): hoje o texto é o do banco de perguntas.
- **Fonte "Banco de perguntas do diagnóstico"** (Sobre → Fontes): aparece sem link, porque o link do mapa do site é de um documento interno do grupo.

## Diferenças em relação ao protótipo e ao mapa do site

Onde o protótipo e o mapa do site diferem, vale o protótipo.

- **Home:** a sobrelinha da abertura é "SEGURANÇA DIGITAL NA INDÚSTRIA 4.0" (no mapa, "PROJETO DE EXTENSÃO · UNIP"), e a seção Sobre o projeto tem só "Somos estudantes de Engenharia da UNIP.".
- **Rodapé:** "Shield 4.0 é feito por estudantes…" e "2026 · UNIP" (no mapa, "é um projeto de extensão de estudantes…" e "2026 · Projeto de extensão UNIP").
- **Endereços:** os links "#/rota" do protótipo viraram "/rota"; "Fontes" aponta para `/sobre#fontes`.
- **Diagnóstico:** o resultado tem endereço próprio (`/diagnostico/resultado`) e as respostas ficam no `sessionStorage` da aba. "Refazer o diagnóstico" apaga tudo.
- **PDF:** não havia protótipo. Usa a fonte Helvetica (padrão do PDF) e as cores do tema claro.
- **Páginas sem protótipo** (Riscos, Guia, Cartilha, Sobre, Privacidade, 404): montadas com as classes da Home. Na Privacidade, cada item virou um título com o texto abaixo, e por isso o texto começa com letra maiúscula.

## Privacidade e segurança

- Nenhum cookie e nenhum aviso de cookies. A Vercel Web Analytics conta visitas sem identificar ninguém.
- `/api/respostas` aceita só o que o banco de perguntas permite guardar (perfil, respostas, feedback e, com a caixa marcada, o nome da empresa). Recusa qualquer outro campo e não lê IP nem navegador.
- O relatório em PDF é gerado no navegador e não passa pelo servidor.
- As respostas vão para a planilha do Google do grupo pelo servidor, com um token: o navegador nunca vê o endereço do Apps Script nem o token. O script recusa envio sem o token certo, aceita só texto curto e números e grava como texto qualquer valor que pudesse virar fórmula. Se a gravação falhar, o log da Vercel mostra só o motivo, sem nenhum dado da pessoa.
- Cabeçalhos de segurança em `next.config.ts`: Content-Security-Policy (com `frame-ancestors 'none'`), HSTS, X-Content-Type-Options, Referrer-Policy e Permissions-Policy.

## Marca

O nome do site é "Shield 4.0" (antes "Escudo 4.0"). Os arquivos do logotipo ficam em `public/marca/` (SVG e PNG, nas versões claro, escuro, branco e preto, mais o símbolo), e os favicons em `src/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`; os ícones de 192 e 512 px vão no `manifest.ts`). No menu e no rodapé o logotipo é o componente `src/components/Logo.tsx`, um SVG inline que troca as cores com o tema. O PDF do diagnóstico usa `public/marca/shield-4-0-logotipo-claro.png`.

Os nomes internos (pasta `escudo`, classes `esc-` e as chaves `escudo-tema` e `escudo-diagnostico` do navegador) ficaram como estavam: trocá-los apagaria o tema escolhido e o diagnóstico em andamento de quem já visitou o site.
