'use client';
/* Raiz das páginas (div.esc-root dos protótipos): tema, fundo de circuito que acende perto do cursor,
 * menu com o seletor de tema em lista suspensa e o embaralho das sobrelinhas.
 * Mesma lógica e mesmos números do script de Main.dc.html (Home e diagnóstico). */
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Icon, NavBar, ThemeToggle } from '@/components/escudo';
import { CircuitoFundo } from '@/components/CircuitoFundo';
import { Logo } from '@/components/Logo';
import { embaralhar, movimentoPermitido } from '@/lib/efeitos';
import { guardarEscolha, lerEscolha, SCRIPT_TEMA_RAIZ, type EscolhaTema, type Tema } from '@/lib/tema';

const NOMES: Record<EscolhaTema, string> = { system: 'Sistema', light: 'Claro', dark: 'Escuro' };

const LINKS = [
  { label: 'Início', href: '/' },
  { label: 'Riscos', href: '/riscos' },
  { label: 'Guia', href: '/guia' },
  { label: 'Cartilha', href: '/cartilha' },
  { label: 'Sobre', href: '/sobre' },
];

function temaDoSistema(): Tema {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function EscRoot({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const noDiagnostico = pathname === '/diagnostico' || pathname.startsWith('/diagnostico/');

  // ---------- Tema ----------
  // null até montar: o HTML estático não sabe o tema; os scripts inline já gravaram data-theme.
  const [choice, setChoiceState] = useState<EscolhaTema>('system');
  const [sistema, setSistema] = useState<Tema | null>(null);
  const [montado, setMontado] = useState(false);
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- leitura única do navegador após a hidratação */
    setChoiceState(lerEscolha());
    setSistema(temaDoSistema());
    setMontado(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const onScheme = () => setSistema(temaDoSistema());
    mq?.addEventListener?.('change', onScheme);
    return () => mq?.removeEventListener?.('change', onScheme);
  }, []);
  const theme: Tema | undefined = montado ? (choice === 'system' ? (sistema ?? 'light') : choice) : undefined;
  useEffect(() => {
    if (theme) document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // ---------- Seletor de tema em menu suspenso ----------
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const viaKey = useRef(false);
  const popId = 'esc-tema-' + useId().replace(/[^a-zA-Z0-9]/g, '');

  const closeTheme = useCallback(
    (focusBtn: boolean) => {
      if (!themeOpen) return;
      setThemeOpen(false);
      if (focusBtn) {
        const b = themeRef.current?.querySelector<HTMLButtonElement>('.esc-theme-btn');
        b?.focus();
      }
    },
    [themeOpen],
  );
  // Escolha pelo mouse ou toque fecha o menu; pelas setas do teclado ele fica aberto (Esc fecha).
  const setChoice = (v: EscolhaTema) => {
    setChoiceState(v);
    guardarEscolha(v);
    if (viaKey.current) return;
    closeTheme(true);
  };
  const prevOpen = useRef(false);
  useEffect(() => {
    if (!prevOpen.current && themeOpen) {
      const opt = themeRef.current?.querySelector<HTMLElement>('.esc-theme-pop [aria-checked="true"]');
      opt?.focus();
    }
    prevOpen.current = themeOpen;
  }, [themeOpen]);
  useEffect(() => {
    const onDocPointer = (e: PointerEvent) => {
      const w = themeRef.current;
      if (themeOpen && w && !w.contains(e.target as Node)) closeTheme(false);
    };
    document.addEventListener('pointerdown', onDocPointer);
    return () => document.removeEventListener('pointerdown', onDocPointer);
  }, [themeOpen, closeTheme]);

  const btnLabel = 'Tema: ' + NOMES[choice];
  const navActions = (
    <div
      className="esc-theme"
      ref={themeRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          closeTheme(true);
          return;
        }
        viaKey.current = true;
      }}
      onPointerDown={() => {
        viaKey.current = false;
      }}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (next && !e.currentTarget.contains(next)) closeTheme(false);
      }}
    >
      <button
        type="button"
        className="esc-theme-btn esc-focusable"
        aria-label={btnLabel}
        title={btnLabel}
        aria-expanded={themeOpen ? 'true' : 'false'}
        aria-controls={popId}
        onClick={() => setThemeOpen(!themeOpen)}
      >
        <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={20} />
      </button>
      <div id={popId} className="esc-theme-pop" hidden={!themeOpen}>
        <ThemeToggle value={choice} onChange={setChoice} label="Tema" />
      </div>
    </div>
  );

  // ---------- Fundo: cursor, toque e rolagem passam por um quadro de animação só ----------
  const rootRef = useRef<HTMLDivElement>(null);
  const circuitRef = useRef<HTMLDivElement>(null);
  const ptr = useRef<{ x: number; y: number } | null>(null);
  const raf = useRef(0);
  const touchT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const motionOK = useRef(true);

  const lit = (v: number) => {
    circuitRef.current?.style.setProperty('--lit', String(v));
  };
  const frame = useCallback(() => {
    const el = circuitRef.current;
    if (!el) return;
    if (motionOK.current) el.style.setProperty('--py', Math.round((window.scrollY || 0) * 0.12) + 'px');
    if (ptr.current) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', Math.round(ptr.current.x - rect.left) + 'px');
      el.style.setProperty('--my', Math.round(ptr.current.y - rect.top) + 'px');
    }
  }, []);
  const queue = useCallback(() => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      frame();
    });
  }, [frame]);
  const cardSpot = (e: ReactPointerEvent) => {
    const t = e.target as Element | null;
    const card = t && t.closest ? (t.closest('.esc-cards .esc-glass') as HTMLElement | null) : null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--cx', Math.round(e.clientX - r.left) + 'px');
    card.style.setProperty('--cy', Math.round(e.clientY - r.top) + 'px');
  };

  useEffect(() => {
    motionOK.current = movimentoPermitido();
    const onScroll = () => queue();
    window.addEventListener('scroll', onScroll, { passive: true });
    queue();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
      clearTimeout(touchT.current);
    };
  }, [queue]);

  return (
    <div
      className="esc-root"
      data-theme={theme}
      ref={rootRef}
      suppressHydrationWarning
      onPointerMove={(e) => {
        ptr.current = { x: e.clientX, y: e.clientY };
        if (e.pointerType === 'mouse') {
          lit(1);
          cardSpot(e);
        }
        queue();
      }}
      onPointerDown={(e) => {
        ptr.current = { x: e.clientX, y: e.clientY };
        queue();
        if (e.pointerType !== 'mouse') {
          lit(1);
          clearTimeout(touchT.current);
          touchT.current = setTimeout(() => lit(0), 1400);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') lit(0);
      }}
      onPointerOver={(e) => {
        const t = e.target as Element | null;
        const o = t && t.closest ? t.closest('.esc-overline') : null;
        if (o && motionOK.current) embaralhar(o);
      }}
      style={{ fontFamily: 'var(--font-sans)', color: 'var(--ink)' }}
    >
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA_RAIZ }} />

      <CircuitoFundo ref={circuitRef} />

      <NavBar
        links={LINKS.map((l) => ({ ...l, current: l.href === pathname || undefined }))}
        cta={noDiagnostico ? undefined : { label: 'Fazer o diagnóstico', href: '/diagnostico' }}
        actions={navActions}
        brand={<Logo titulo={false} />}
        homeHref="/"
      />

      {children}
    </div>
  );
}
