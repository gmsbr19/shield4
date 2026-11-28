import type { Ref } from 'react';

/* Fundo: trilhas de circuito. Uma camada fraca sempre visível e uma camada em ciano que acende perto do
 * cursor ou do toque. SVG copiado do protótipo, só com os atributos em camelCase. */
export function CircuitoFundo({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div className="esc-circuit" aria-hidden="true" ref={ref}>
      <svg className="esc-circuit__base" focusable="false">
        <defs>
          {/* Núcleo: chip e trilhas internas (não cruzam a borda do ladrilho) */}
          <g id="esc-trace-core" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="440" y="250" width="56" height="40" rx="4"></rect>
            <path d="M452 250V240M468 250V240M484 250V240M452 290V300M468 290V300M484 290V300"></path>
            <path d="M468 240V200L500 168H580"></path>
            <path d="M484 300V340L516 372H640"></path>
            <path d="M440 270H380L356 294V330"></path>
            <g fill="currentColor" stroke="none">
              <circle cx="580" cy="168" r="2.5"></circle><circle cx="640" cy="372" r="2.5"></circle><circle cx="356" cy="330" r="2.5"></circle>
              <circle cx="600" cy="470" r="1.5"></circle>
            </g>
          </g>
          {/* Ladrilho completo: núcleo e trilhas que continuam no ladrilho vizinho */}
          <g id="esc-trace" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <use href="#esc-trace-core"></use>
            <path d="M0 80H140L172 112H300"></path>
            <path d="M720 80H660L628 48V0"></path>
            <path d="M628 600V560L596 528H520"></path>
            <path d="M210 600V470L242 438V360"></path>
            <path d="M210 0V36"></path>
            <path d="M0 420H60L84 444H130"></path>
            <path d="M720 420H690"></path>
            <g fill="currentColor" stroke="none">
              <circle cx="300" cy="112" r="2.5"></circle><circle cx="520" cy="528" r="2.5"></circle><circle cx="242" cy="360" r="2.5"></circle><circle cx="210" cy="36" r="2.5"></circle><circle cx="130" cy="444" r="2.5"></circle><circle cx="690" cy="420" r="2.5"></circle>
              <circle cx="90" cy="250" r="1.5"></circle><circle cx="330" cy="560" r="1.5"></circle>
            </g>
          </g>
          {/* Duas grades de tamanhos diferentes, a segunda espelhada: a repetição fica difícil de perceber */}
          <pattern id="esc-circ-a" width="720" height="600" patternUnits="userSpaceOnUse"><use href="#esc-trace" style={{ color: 'var(--circuit-ink)' }}></use></pattern>
          <pattern id="esc-circ-b" width="1040" height="880" patternUnits="userSpaceOnUse" patternTransform="translate(1100 380) scale(-1 1)"><use href="#esc-trace-core" style={{ color: 'var(--circuit-ink)' }}></use></pattern>
          <pattern id="esc-circ-lit-a" width="720" height="600" patternUnits="userSpaceOnUse"><use href="#esc-trace" style={{ color: 'var(--accent-ink)' }}></use></pattern>
          <pattern id="esc-circ-lit-b" width="1040" height="880" patternUnits="userSpaceOnUse" patternTransform="translate(1100 380) scale(-1 1)"><use href="#esc-trace-core" style={{ color: 'var(--accent-ink)' }}></use></pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#esc-circ-a)"></rect>
        <rect width="100%" height="100%" fill="url(#esc-circ-b)"></rect>
      </svg>
      <svg className="esc-circuit__lit" focusable="false"><rect width="100%" height="100%" fill="url(#esc-circ-lit-a)"></rect><rect width="100%" height="100%" fill="url(#esc-circ-lit-b)"></rect></svg>
    </div>
  );
}
