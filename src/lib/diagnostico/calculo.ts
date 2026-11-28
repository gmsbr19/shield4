// Cálculo do diagnóstico, pelas regras do banco de perguntas (mesma lógica do protótipo).
// Funções puras: sem React, sem navegador.
import { BLOCO_CC, BLOCO_TO, PERGUNTAS_GERAIS } from '@/content/diagnostico/perguntas';
import { FUNCOES, P1_CONSTRUCAO, P1_INDUSTRIA, PERFIL } from '@/content/diagnostico/textos';
import type { Bloco, Faixa, Funcao, Pergunta, Respostas } from './tipos';

export const BLOCOS: Record<Bloco, readonly Pergunta[]> = { TO: BLOCO_TO, CC: BLOCO_CC };

const TODAS = [...PERGUNTAS_GERAIS, ...BLOCO_TO, ...BLOCO_CC];
export const PERGUNTA_POR_ID: Readonly<Record<string, Pergunta>> = Object.fromEntries(TODAS.map((p) => [p.id, p]));

/** P1 decide o bloco extra: Indústria → TO; Construção civil e projetos → CC; outros → nenhum. */
export function blocoDoSegmento(p1: string | undefined): Bloco | null {
  if (p1 === P1_INDUSTRIA) return 'TO';
  if (p1 === P1_CONSTRUCAO) return 'CC';
  return null;
}

/** Perguntas com nota para esta empresa, na ordem do questionário: 17, 21 ou 24. */
export function perguntasDaEmpresa(respostas: Respostas): Pergunta[] {
  const b = blocoDoSegmento(respostas.P1);
  return [...PERGUNTAS_GERAIS, ...(b ? BLOCOS[b] : [])];
}

/** Valor da resposta: Sim 1, Parcial 0,5, Não e Não sei 0; Não se aplica (ou sem resposta) sai do cálculo. */
export function valorDaResposta(r: string | undefined): number | null {
  if (r === 'sim') return 1;
  if (r === 'parcial') return 0.5;
  if (r === 'nao' || r === 'nao-sei') return 0;
  return null;
}

/** 0–39 crítica, 40–59 vulnerável, 60–79 em evolução, 80–100 bem encaminhada (igual ao bandFor do design system). */
export function faixaDaNota(n: number): Faixa {
  if (n < 40) return 'critica';
  if (n < 60) return 'vulneravel';
  if (n < 80) return 'evolucao';
  return 'boa';
}

export interface Lacuna {
  pergunta: Pergunta;
  /** peso × (1 − valor) */
  prioridade: number;
  /** posição no questionário (desempate final) */
  ordem: number;
}

export interface Resultado {
  /** Nota geral (0–100, inteira): média simples das seis notas de função. */
  nota: number;
  faixa: Faixa;
  /** Nota de cada função, arredondada para exibir. */
  notasPorFuncao: Record<Funcao, number>;
  /** Nota de cada função sem arredondar (entra na média). */
  notasBrutas: Record<Funcao, number>;
  /** As 3 lacunas mais urgentes. */
  prioridades: Lacuna[];
  /** Todas as lacunas, já ordenadas. */
  lacunas: Lacuna[];
  /** Quantas respostas "Não sei" (pontos cegos). */
  naoSei: number;
}

/** Maior prioridade primeiro; empate: vence a de maior peso e depois a que vem primeiro no questionário. */
export function ordenarLacunas(lacunas: Lacuna[]): Lacuna[] {
  return lacunas.sort((x, y) => y.prioridade - x.prioridade || y.pergunta.peso - x.pergunta.peso || x.ordem - y.ordem);
}

/** Nf = Σ(p·v) / Σp × 100, só com as perguntas da função que não são "Não se aplica". */
export function calcular(respostas: Respostas): Resultado {
  const perguntas = perguntasDaEmpresa(respostas);
  const soma = Object.fromEntries(FUNCOES.map((f) => [f, { pv: 0, p: 0 }])) as Record<Funcao, { pv: number; p: number }>;
  const lacunas: Lacuna[] = [];
  let naoSei = 0;
  perguntas.forEach((q, ordem) => {
    const r = respostas[q.id];
    const v = valorDaResposta(r);
    if (v === null) return;
    if (r === 'nao-sei') naoSei++;
    soma[q.funcao].pv += q.peso * v;
    soma[q.funcao].p += q.peso;
    const prioridade = q.peso * (1 - v);
    if (prioridade > 0) lacunas.push({ pergunta: q, prioridade, ordem });
  });
  const notasBrutas = Object.fromEntries(
    FUNCOES.map((f) => [f, soma[f].p ? (soma[f].pv / soma[f].p) * 100 : 0]),
  ) as Record<Funcao, number>;
  const nota = Math.round(FUNCOES.reduce((t, f) => t + notasBrutas[f], 0) / FUNCOES.length);
  ordenarLacunas(lacunas);
  const notasPorFuncao = Object.fromEntries(FUNCOES.map((f) => [f, Math.round(notasBrutas[f])])) as Record<Funcao, number>;
  return { nota, faixa: faixaDaNota(nota), notasPorFuncao, notasBrutas, prioridades: lacunas.slice(0, 3), lacunas, naoSei };
}

/** Texto dos pontos cegos. */
export function textoPontosCegos(n: number): string {
  return 'Você respondeu "Não sei" em ' + n + (n === 1 ? ' pergunta' : ' perguntas') + '. Descobrir essas respostas é o primeiro passo.';
}

// ---------- Sequência de telas ----------

export type Etapa = { tipo: 'perfil'; id: string; indice: number } | { tipo: 'trans'; id: Bloco } | { tipo: 'q'; id: string };

/** perfil (4) → gerais (17) → [transição + bloco do segmento] */
export function etapas(respostas: Respostas): Etapa[] {
  const s: Etapa[] = PERFIL.map((p, indice) => ({ tipo: 'perfil', id: p.id, indice }));
  PERGUNTAS_GERAIS.forEach((q) => s.push({ tipo: 'q', id: q.id }));
  const b = blocoDoSegmento(respostas.P1);
  if (b) {
    s.push({ tipo: 'trans', id: b });
    BLOCOS[b].forEach((q) => s.push({ tipo: 'q', id: q.id }));
  }
  return s;
}

/** Total de perguntas com nota mostrado em "Pergunta X de Y". */
export function totalDePerguntas(respostas: Respostas): number {
  return perguntasDaEmpresa(respostas).length;
}

/** Todas as etapas com resposta (transições não pedem resposta). */
export function completo(respostas: Respostas): boolean {
  return etapas(respostas).every((e) => e.tipo === 'trans' || !!respostas[e.id]);
}
