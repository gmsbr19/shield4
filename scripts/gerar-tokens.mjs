// Gera src/styles/tokens.css a partir de referencias/design-system/project/tokens.json.
// Cada token vira a variável CSS de mesmo nome (--bg, --space-5, --shadow-glass...).
// Tokens com valor por tema vão para os seletores [data-theme="light"] e [data-theme="dark"],
// os mesmos que o CSS copiado usa. Não edite tokens.css à mão: rode `npm run tokens`.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origem = resolve(raiz, 'referencias/design-system/project/tokens.json');
const destino = resolve(raiz, 'src/styles/tokens.css');

const t = JSON.parse(readFileSync(origem, 'utf8'));
const temas = t.color.themes.map((x) => x.id);

const fixos = [];
const porTema = Object.fromEntries(temas.map((id) => [id, []]));

function adicionar(nome, valor) {
  if (valor !== null && typeof valor === 'object') {
    for (const id of temas) {
      if (!(id in valor)) throw new Error(`Token ${nome} sem valor para o tema ${id}`);
      porTema[id].push(`  --${nome}: ${valor[id]};`);
    }
  } else {
    fixos.push(`  --${nome}: ${valor};`);
  }
}

// Famílias tipográficas
for (const [nome, valor] of Object.entries(t.type.families)) adicionar(`font-${nome}`, valor);

// Estilos de texto: cada propriedade vira --<estilo>-<propriedade>
const props = { fontSize: 'font-size', lineHeight: 'line-height', fontWeight: 'font-weight', letterSpacing: 'letter-spacing' };
for (const grupo of t.type.groups) {
  for (const estilo of grupo.styles) {
    adicionar(`${estilo.name}-font-family`, `var(--font-${grupo.family})`);
    for (const [chave, css] of Object.entries(props)) {
      if (estilo[chave] !== undefined) adicionar(`${estilo.name}-${css}`, estilo[chave]);
    }
  }
}

// Cores e demais grupos
for (const token of t.color.tokens) adicionar(token.name, token.value);
for (const grupo of ['spacing', 'radius', 'shadow', 'blur', 'duration', 'easing', 'size', 'zIndex']) {
  for (const token of t[grupo].tokens) adicionar(token.name, token.value);
}

const blocos = [
  `/* Gerado por scripts/gerar-tokens.mjs a partir de tokens.json (${t.name}, versão ${t.version}). Não edite à mão. */`,
  '',
  `:root {\n${fixos.join('\n')}\n}`,
];
for (const id of temas) {
  blocos.push('', `[data-theme="${id}"] {\n  color-scheme: ${id};\n${porTema[id].join('\n')}\n}`);
}
// Sem JavaScript (o script do <head> não rodou), segue o tema do sistema.
blocos.push(
  '',
  `:root:not([data-theme]) {\n${porTema.light.join('\n')}\n}`,
  '',
  `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n${porTema.dark.map((l) => '  ' + l).join('\n')}\n  }\n}`,
  '',
);

mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, blocos.join('\n'));
console.log(`tokens.css gerado: ${fixos.length} tokens fixos, ${porTema[temas[0]].length} por tema.`);
