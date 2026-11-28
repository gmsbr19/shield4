'use client';
/* Entrada das seções ao rolar (Home): enquanto a seção não aparece, ganha a classe esc-await
 * (os .esc-reveal ficam parados e invisíveis); ao aparecer, a classe sai, as animações rodam e as
 * sobrelinhas se embaralham. Mesma lógica do protótipo: IntersectionObserver com limiar 0,12,
 * uma vez por seção, e depois de 3 s tudo aparece de qualquer jeito. */
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { embaralhar, movimentoPermitido } from '@/lib/efeitos';

type Ctx = { aguardando: (k: string) => boolean; registrar: (k: string, el: HTMLElement | null) => void };
const RevelarCtx = createContext<Ctx>({ aguardando: () => false, registrar: () => {} });

export function Revelacao({ children }: { children: ReactNode }) {
  // No HTML estático, a seção já sai "armada" (como no primeiro render do protótipo).
  const [armable, setArmable] = useState(true);
  const [revealAll, setRevealAll] = useState(false);
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const els = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const motionOK = movimentoPermitido();
    if (!motionOK || typeof window.IntersectionObserver !== 'function') {
      setArmable(false); // eslint-disable-line react-hooks/set-state-in-effect -- capacidade do navegador
      return;
    }
    const vistos: Record<string, boolean> = {};
    const io = new IntersectionObserver(
      (entries) => {
        let changed = false;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const k = e.target.getAttribute('data-sec');
          if (k && !vistos[k]) {
            vistos[k] = true;
            changed = true;
            if (motionOK) e.target.querySelectorAll('.esc-overline').forEach((o) => embaralhar(o));
          }
          io.unobserve(e.target);
        });
        if (changed) setSeen({ ...vistos });
      },
      { threshold: 0.12 },
    );
    els.current.forEach((el) => io.observe(el));
    const fallback = setTimeout(() => setRevealAll(true), 3000);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  const armed = armable && !revealAll;
  const ctx: Ctx = {
    aguardando: (k) => armed && !seen[k],
    registrar: (k, el) => {
      if (el) els.current.set(k, el);
      else els.current.delete(k);
    },
  };
  return <RevelarCtx.Provider value={ctx}>{children}</RevelarCtx.Provider>;
}

type SecaoProps = ComponentProps<'section'> & { sec: string };

/* <section class="esc-sec {{ c.<sec> }}" data-sec="<sec>" ref="{{ r.<sec> }}"> do protótipo. */
export function Secao({ sec, className, children, ...rest }: SecaoProps) {
  const { aguardando, registrar } = useContext(RevelarCtx);
  const cls = aguardando(sec) ? 'esc-await' : '';
  return (
    <section
      {...rest}
      className={`${className ?? 'esc-sec'} ${cls}`}
      data-sec={sec}
      ref={(el) => {
        registrar(sec, el);
      }}
    >
      {children}
    </section>
  );
}
