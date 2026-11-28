# Shield 4.0

Site do projeto de extensão da UNIP sobre segurança digital na Indústria 4.0, com o diagnóstico de cibersegurança para empresas.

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
| `src/lib/armazenamento/` | Onde as respostas são guardadas (ainda provisório; veja Pendências). |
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
4. Opcional: em **Environment Variables**, crie `NEXT_PUBLIC_SITE_URL` com o endereço final (por exemplo `https://escudo40.vercel.app`). Sem ela, o site usa o domínio de produção que a Vercel informa.
5. Clique em **Deploy** e espere terminar.
6. No painel do projeto, abra a aba **Analytics** e clique em **Enable** para ligar a contagem de visitas (Vercel Web Analytics, sem cookies).
7. Para trocar o endereço, vá em **Settings → Domains**. O domínio gratuito fica no formato `nome.vercel.app`.

Cada `git push` na branch principal publica uma versão nova. Push em outras branches gera um endereço de prévia.

A contagem de visitas só funciona no site publicado. Rodando no seu computador, o console mostra um erro 404 em `/_vercel/insights/script.js`, e isso é normal.

## Pendências

### Entre colchetes no site (aparecem assim até serem definidos)

| Texto | Onde aparece |
| --- | --- |
| `[@PERFIL]` | Rodapé, Home (seção Sobre o projeto) e página Sobre |
| `[E-MAIL DO PROJETO]` | Sobre e Privacidade |
| `[DATA]` | Privacidade (prazo de guarda e última atualização) |
| `[FERRAMENTA]` | Privacidade (medição de visitas). O site usa a Vercel Web Analytics, que não usa cookies. |
| `[TAMANHO]` | Botão da Cartilha |

### Falta fazer ou decidir

- **Cartilha em PDF:** ainda não existe. O botão "Baixar a cartilha" está desativado em `src/app/cartilha/page.tsx`. Quando o PDF existir, coloque-o em `public/` e troque `disabled` por `href="/arquivo.pdf"`.
- **Link do Instagram:** os links apontam para `#instagram` (rodapé, Home e Sobre).
- **Onde guardar as respostas (Supabase ou Google Sheets):** hoje `src/lib/armazenamento/index.ts` usa uma implementação provisória que não guarda nada (em desenvolvimento, só mostra no terminal). Para ligar um serviço, escreva outra implementação da interface `Armazenamento` e troque a exportada. Use o `id` como chave: o mesmo diagnóstico pode ser reenviado se a pessoa voltar e mudar respostas, e o feedback chega à parte com o mesmo `id`.
- **Adaptar o texto das ações pela resposta de P3** (quem cuida da TI): hoje o texto é o do banco de perguntas.
- **Domínio:** gratuito da Vercel ou próprio.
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
- Cabeçalhos de segurança em `next.config.ts`: Content-Security-Policy (com `frame-ancestors 'none'`), HSTS, X-Content-Type-Options, Referrer-Policy e Permissions-Policy.

## Marca

O nome do site é "Shield 4.0" (antes "Escudo 4.0"). Os arquivos do logotipo ficam em `public/marca/` (SVG e PNG, nas versões claro, escuro, branco e preto, mais o símbolo), e os favicons em `src/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`; os ícones de 192 e 512 px vão no `manifest.ts`). No menu e no rodapé o logotipo é o componente `src/components/Logo.tsx`, um SVG inline que troca as cores com o tema. O PDF do diagnóstico usa `public/marca/shield-4-0-logotipo-claro.png`.

Os nomes internos (pasta `escudo`, classes `esc-` e as chaves `escudo-tema` e `escudo-diagnostico` do navegador) ficaram como estavam: trocá-los apagaria o tema escolhido e o diagnóstico em andamento de quem já visitou o site.
