import { describe, expect, it } from 'vitest';
import { bandFor } from '@/components/escudo/bundle.js';
import { BLOCO_CC, BLOCO_TO, PERGUNTAS_GERAIS } from '@/content/diagnostico/perguntas';
import { EXEMPLO } from '@/content/diagnostico/textos';
import {
  blocoDoSegmento,
  calcular,
  completo,
  etapas,
  faixaDaNota,
  ordenarLacunas,
  perguntasDaEmpresa,
  textoPontosCegos,
  totalDePerguntas,
  PERGUNTA_POR_ID,
  type Lacuna,
} from './calculo';
import type { Respostas } from './tipos';

const todas = (p1: string, r: string): Respostas => {
  const a: Respostas = { P1: p1, P2: '10–49', P3: 'Equipe própria', P4: 'Gestor(a)' };
  perguntasDaEmpresa(a).forEach((q) => (a[q.id] = r));
  return a;
};

describe('bloco do segmento (P1)', () => {
  it('Indústria abre o bloco TO: 24 perguntas', () => {
    expect(blocoDoSegmento('Indústria')).toBe('TO');
    expect(totalDePerguntas({ P1: 'Indústria' })).toBe(24);
    expect(perguntasDaEmpresa({ P1: 'Indústria' }).slice(17).map((q) => q.id)).toEqual(BLOCO_TO.map((q) => q.id));
  });
  it('Construção civil e projetos abre o bloco CC: 21 perguntas', () => {
    expect(blocoDoSegmento('Construção civil e projetos')).toBe('CC');
    expect(totalDePerguntas({ P1: 'Construção civil e projetos' })).toBe(21);
    expect(perguntasDaEmpresa({ P1: 'Construção civil e projetos' }).slice(17).map((q) => q.id)).toEqual(BLOCO_CC.map((q) => q.id));
  });
  it.each(['Comércio', 'Escritório e serviços', 'Outro'])('%s fica só com as 17 gerais', (p1) => {
    expect(blocoDoSegmento(p1)).toBeNull();
    expect(perguntasDaEmpresa({ P1: p1 }).map((q) => q.id)).toEqual(PERGUNTAS_GERAIS.map((q) => q.id));
  });
  it('etapas: 4 de perfil, 17 gerais e, com bloco, 1 transição antes dele', () => {
    expect(etapas({ P1: 'Comércio' })).toHaveLength(21);
    const e = etapas({ P1: 'Indústria' });
    expect(e).toHaveLength(4 + 17 + 1 + 7);
    expect(e[21]).toEqual({ tipo: 'trans', id: 'TO' });
    expect(etapas({ P1: 'Construção civil e projetos' })).toHaveLength(4 + 17 + 1 + 4);
  });
  it('completo só quando todas as etapas com pergunta têm resposta', () => {
    const a = todas('Indústria', 'sim');
    expect(completo(a)).toBe(true);
    delete a.TO7;
    expect(completo(a)).toBe(false);
  });
});

describe('notas', () => {
  it('tudo Sim dá 100 em todas as áreas, sem lacunas', () => {
    const r = calcular(todas('Indústria', 'sim'));
    expect(r.nota).toBe(100);
    expect(Object.values(r.notasPorFuncao)).toEqual([100, 100, 100, 100, 100, 100]);
    expect(r.prioridades).toEqual([]);
    expect(r.faixa).toBe('boa');
  });
  it('tudo Não dá 0 e faixa crítica', () => {
    const r = calcular(todas('Comércio', 'nao'));
    expect(r.nota).toBe(0);
    expect(r.faixa).toBe('critica');
  });
  it('Parcial vale 0,5', () => {
    expect(calcular(todas('Construção civil e projetos', 'parcial')).nota).toBe(50);
  });
  it('nota geral é a média simples das seis funções', () => {
    const a = todas('Comércio', 'sim');
    a.GV1 = a.GV2 = a.GV3 = 'nao';
    const r = calcular(a);
    expect(r.notasPorFuncao.GV).toBe(0);
    expect(r.nota).toBe(Math.round(500 / 6)); // 83
  });
  it('"Não se aplica" sai do cálculo (peso e valor)', () => {
    const a = todas('Indústria', 'sim');
    a.TO1 = 'nao'; // peso 3, Proteger
    a.TO3 = 'na'; // peso 3, Proteger: fora da conta
    // Proteger: PR1–PR6 = 15 + TO1, TO2, TO5 = 8 → 23; perde 3 → 20/23
    expect(calcular(a).notasBrutas.PR).toBeCloseTo((20 / 23) * 100, 10);
    expect(calcular(a).notasPorFuncao.PR).toBe(87);
    a.TO3 = 'nao';
    // com TO3 dentro: 26 de peso, perde 6 → 20/26
    expect(calcular(a).notasPorFuncao.PR).toBe(77);
  });
  it('"Não se aplica" não vira lacuna nem ponto cego', () => {
    const a = todas('Construção civil e projetos', 'sim');
    a.CC3 = 'na';
    const r = calcular(a);
    expect(r.nota).toBe(100);
    expect(r.lacunas).toEqual([]);
    expect(r.naoSei).toBe(0);
  });
  it('"Não sei" vale 0, conta como lacuna e como ponto cego', () => {
    const a = todas('Comércio', 'sim');
    a.DE1 = 'nao-sei';
    const r = calcular(a);
    expect(r.notasPorFuncao.DE).toBe(50);
    expect(r.prioridades.map((l) => l.pergunta.id)).toEqual(['DE1']);
    expect(r.naoSei).toBe(1);
  });
  it('resultado do exemplo (Indústria, 10–49)', () => {
    const r = calcular(EXEMPLO);
    expect(r.notasPorFuncao).toEqual({ GV: 83, ID: 50, PR: 43, DE: 25, RS: 67, RC: 14 });
    expect(r.nota).toBe(47);
    expect(r.faixa).toBe('vulneravel');
    expect(r.naoSei).toBe(3);
    expect(r.prioridades.map((l) => l.pergunta.id)).toEqual(['PR2', 'TO1', 'TO2']);
  });
});

describe('prioridades', () => {
  const lac = (id: string, prioridade: number, ordem: number): Lacuna => ({ pergunta: PERGUNTA_POR_ID[id], prioridade, ordem });
  it('prioridade = peso × (1 − valor), maior primeiro', () => {
    const a = todas('Comércio', 'sim');
    a.PR6 = 'parcial'; // 3 × 0,5 = 1,5
    a.GV1 = 'nao'; // 2 × 1 = 2
    a.PR3 = 'nao'; // 3 × 1 = 3
    a.RC2 = 'parcial'; // 2 × 0,5 = 1
    const r = calcular(a);
    expect(r.lacunas.map((l) => [l.pergunta.id, l.prioridade])).toEqual([
      ['PR3', 3],
      ['GV1', 2],
      ['PR6', 1.5],
      ['RC2', 1],
    ]);
    expect(r.prioridades).toHaveLength(3);
  });
  it('empate na prioridade: vence a de maior peso', () => {
    // GV1 tem peso 2 e PR2 peso 3; mesma prioridade, GV1 vem antes no questionário
    const l = ordenarLacunas([lac('GV1', 2, 0), lac('PR2', 2, 6)]);
    expect(l.map((x) => x.pergunta.id)).toEqual(['PR2', 'GV1']);
  });
  it('empate na prioridade e no peso: vence a que vem primeiro no questionário', () => {
    const a = todas('Indústria', 'sim');
    a.TO6 = 'nao';
    a.PR2 = 'nao';
    a.TO1 = 'nao';
    a.PR6 = 'nao';
    expect(calcular(a).prioridades.map((l) => l.pergunta.id)).toEqual(['PR2', 'PR6', 'TO1']);
  });
});

describe('faixas', () => {
  it.each([
    [0, 'critica'],
    [39, 'critica'],
    [40, 'vulneravel'],
    [59, 'vulneravel'],
    [60, 'evolucao'],
    [79, 'evolucao'],
    [80, 'boa'],
    [100, 'boa'],
  ] as const)('%i → %s', (n, f) => {
    expect(faixaDaNota(n)).toBe(f);
  });
  it('igual ao bandFor do design system de 0 a 100', () => {
    for (let n = 0; n <= 100; n++) expect(faixaDaNota(n)).toBe(bandFor(n));
  });
});

describe('pontos cegos', () => {
  it('conta cada "Não sei"', () => {
    const a = todas('Indústria', 'sim');
    expect(calcular(a).naoSei).toBe(0);
    a.GV1 = a.TO4 = a.RC1 = a.PR2 = 'nao-sei';
    expect(calcular(a).naoSei).toBe(4);
  });
  it('ignora "Não sei" de perguntas fora do bloco da empresa', () => {
    const a = todas('Comércio', 'sim');
    a.TO1 = 'nao-sei';
    expect(calcular(a).naoSei).toBe(0);
  });
  it('texto no singular e no plural', () => {
    expect(textoPontosCegos(1)).toBe('Você respondeu "Não sei" em 1 pergunta. Descobrir essas respostas é o primeiro passo.');
    expect(textoPontosCegos(3)).toBe('Você respondeu "Não sei" em 3 perguntas. Descobrir essas respostas é o primeiro passo.');
  });
});
