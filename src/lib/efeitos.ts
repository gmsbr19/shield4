// Efeitos dos protótipos (Main.dc.html da Home e do diagnóstico), com a mesma lógica e os mesmos números.

type ComEmbaralho = HTMLElement & { _escScr?: boolean };

export function movimentoPermitido(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Sobrelinha "decifrada": caracteres aleatórios viram o texto real, da esquerda para a direita.
export function embaralhar(elemento: Element) {
  const el = elemento as ComEmbaralho;
  const node = el.firstChild;
  if (!node || node.nodeType !== 3 || el._escScr) return;
  const orig = node.nodeValue ?? '';
  const chars = '0123456789ABCDEF#$%&*+<>/';
  const start = performance.now();
  const dur = 700;
  el._escScr = true;
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const shown = Math.floor(p * orig.length);
    let out = '';
    for (let i = 0; i < orig.length; i++) {
      const ch = orig[i];
      out += i < shown || ch === ' ' || ch === '·' ? ch : chars[(Math.random() * chars.length) | 0];
    }
    node.nodeValue = out;
    if (p < 1) requestAnimationFrame(step);
    else {
      node.nodeValue = orig;
      el._escScr = false;
    }
  };
  requestAnimationFrame(step);
}
