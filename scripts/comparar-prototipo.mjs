// Compara o HTML gerado pelo Next com o Main.dc.html do protótipo:
// textos visíveis (na ordem), ids, aria-*, role e links, de <main> até o fim do rodapé.
// Uso: node scripts/comparar-prototipo.mjs <prototipo.html> <pagina-gerada.html>
import { readFileSync } from 'node:fs';

const ents = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

function extrair(html) {
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  html = html.slice(html.indexOf('<main'), html.lastIndexOf('</footer>'));
  const textos = [];
  const attrs = [];
  const re = /<\/[^>]*>|<([a-zA-Z][\w-]*)([^>]*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[3]) {
      const t = ents(m[3]).replace(/\s+/g, ' ').trim();
      if (t) textos.push(t);
    } else if (m[1]) {
      const r = /\s(id|aria-[\w-]+|href|role)="([^"]*)"/g;
      let x;
      while ((x = r.exec(m[2]))) attrs.push(`${x[1]}=${ents(x[2])}`);
    }
  }
  return { textos, attrs };
}

const [, , a, b] = process.argv;
const P = extrair(readFileSync(a, 'utf8'));
const R = extrair(readFileSync(b, 'utf8'));
let dif = 0;
for (let i = 0; i < Math.max(P.textos.length, R.textos.length); i++) {
  if (P.textos[i] !== R.textos[i]) {
    dif++;
    console.log(`texto ${i}\n  protótipo: ${JSON.stringify(P.textos[i])}\n  gerado:    ${JSON.stringify(R.textos[i])}`);
  }
}
console.log(`textos: protótipo ${P.textos.length}, gerado ${R.textos.length}, diferenças ${dif}`);
const semHref = (l) => l.filter((x) => !x.startsWith('href='));
const pa = semHref(P.attrs);
const ra = semHref(R.attrs);
console.log('ids/aria só no protótipo:', pa.filter((x) => !ra.includes(x)));
console.log('ids/aria só no gerado:', [...new Set(ra.filter((x) => !pa.includes(x)))]);
const ph = P.attrs.filter((x) => x.startsWith('href='));
const rh = R.attrs.filter((x) => x.startsWith('href='));
ph.forEach((h, i) => {
  if (h !== rh[i]) console.log(`link ${i}: ${h} -> ${rh[i]}`);
});
if (ph.length !== rh.length) console.log(`links: protótipo ${ph.length}, gerado ${rh.length}`);
