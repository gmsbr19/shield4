// Tema Sistema / Claro / Escuro. A escolha fica no localStorage; "Sistema" segue prefers-color-scheme.
export type EscolhaTema = 'system' | 'light' | 'dark';
export type Tema = 'light' | 'dark';

export const CHAVE_TEMA = 'escudo-tema';

export function lerEscolha(): EscolhaTema {
  try {
    const v = window.localStorage.getItem(CHAVE_TEMA);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

export function guardarEscolha(v: EscolhaTema) {
  try {
    if (v === 'system') window.localStorage.removeItem(CHAVE_TEMA);
    else window.localStorage.setItem(CHAVE_TEMA, v);
  } catch {
    /* navegação privada sem armazenamento: o tema vale só nesta página */
  }
}

// Roda no <head>, antes da primeira pintura, para a tela não piscar.
export const SCRIPT_TEMA_HEAD = `(function(){try{var c=localStorage.getItem('${CHAVE_TEMA}');var t=c==='light'||c==='dark'?c:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

// Roda como primeiro filho de .esc-root: o CSS copiado usa .esc-root[data-theme] (trilhas do fundo).
export const SCRIPT_TEMA_RAIZ = `(function(){var s=document.currentScript;var t=document.documentElement.getAttribute('data-theme');if(s&&t)s.parentElement.setAttribute('data-theme',t);})();`;
