// Confere os dados de src/content/diagnostico contra as cópias do banco de perguntas e do mapa do site
// em referencias/. Se um texto mudar num documento, este teste aponta onde.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BLOCO_CC, BLOCO_TO, PERGUNTAS_GERAIS } from '@/content/diagnostico/perguntas';
import { FEEDBACK, LEGENDA_FUNCAO, MENSAGEM_FAIXA, NOME_FUNCAO, PERFIL, SECAO_GUIA } from '@/content/diagnostico/textos';
import type { Funcao, Pergunta } from './tipos';

const ler = (f: string) => readFileSync(join(process.cwd(), 'referencias', f), 'utf8').replace(/\r/g, '');
const banco = ler('banco-de-perguntas.md');
const mapa = ler('mapa-do-site-e-textos.md');

const limpar = (s: string) => s.trim().replace(/\\([[\]<>])/g, '$1');
/** Linhas de tabela markdown que começam com um ID de pergunta. */
function linhas(md: string, re: RegExp): string[][] {
  return md
    .split('\n')
    .filter((l) => l.startsWith('| '))
    .map((l) => l.slice(1, -1).split(' | ').map(limpar))
    .filter((c) => re.test(c[0]));
}

const ID_Q = /^(GV|ID|PR|DE|RS|RC|TO|CC)\d( \(N\/A\))?$/;
const FUNCAO_POR_NOME = Object.fromEntries(Object.entries(NOME_FUNCAO).map(([k, v]) => [v, k as Funcao]));
const todas: Pergunta[] = [...PERGUNTAS_GERAIS, ...BLOCO_TO, ...BLOCO_CC];

describe('banco de perguntas', () => {
  const tab = linhas(banco, ID_Q);
  it('tem as 28 perguntas, na mesma ordem', () => {
    expect(tab.map((c) => c[0].split(' ')[0])).toEqual(todas.map((q) => q.id));
  });
  it.each(todas.map((q) => [q.id, q] as const))('%s: texto, função, peso, risco, ação e N/A', (id, q) => {
    const c = tab.find((x) => x[0].split(' ')[0] === id)!;
    const bloco = id.startsWith('TO') || id.startsWith('CC');
    const [col, texto, ...resto] = c;
    const [funcao, peso, risco, acao] = bloco ? resto : [NOME_FUNCAO[id.slice(0, 2) as Funcao], ...resto];
    expect(q.texto).toBe(texto);
    expect(q.funcao).toBe(FUNCAO_POR_NOME[funcao]);
    expect(String(q.peso)).toBe(peso);
    expect(q.risco).toBe(risco);
    expect(q.acao).toBe(acao);
    expect(q.permiteNA).toBe(col.endsWith('(N/A)'));
  });
  it('as perguntas gerais somam na função da seção (prefixo do ID)', () => {
    PERGUNTAS_GERAIS.forEach((q) => expect(q.id.startsWith(q.funcao)).toBe(true));
  });
  it('perfil P1–P4', () => {
    const tab = linhas(banco, /^P[1-4]$/);
    expect(tab.map((c) => [c[0], c[1], c[2].split(' · ')])).toEqual(PERFIL.map((p) => [p.id, p.texto, [...p.opcoes]]));
  });
  it('mensagens das faixas', () => {
    const tab = linhas(banco, /^\d+–\d+$/);
    expect(tab.map((c) => c[2])).toEqual([MENSAGEM_FAIXA.critica, MENSAGEM_FAIXA.vulneravel, MENSAGEM_FAIXA.evolucao, MENSAGEM_FAIXA.boa]);
  });
  it('feedback F1–F3', () => {
    const tab = linhas(banco, /^F[1-3]$/);
    expect(tab[0][1]).toBe(FEEDBACK.f1.texto);
    expect(tab[0][2]).toBe('Escala de 1 a 5');
    expect(FEEDBACK.f1.opcoes).toEqual([1, 2, 3, 4, 5]);
    expect([tab[1][1], tab[1][2].split(' · ')]).toEqual([FEEDBACK.f2.texto, [...FEEDBACK.f2.opcoes]]);
    expect([tab[2][1], tab[2][2].split(' · ')]).toEqual([FEEDBACK.f3.texto, [...FEEDBACK.f3.opcoes]]);
  });
});

describe('mapa do site', () => {
  const dicas = linhas(mapa, /^(GV|ID|PR|DE|RS|RC|TO|CC)\d$/).filter((c) => c.length === 2);
  const prios = linhas(mapa, /^(GV|ID|PR|DE|RS|RC|TO|CC)\d$/).filter((c) => c.length === 3);
  it('dicas abaixo das perguntas (as outras ficam sem dica)', () => {
    const mapaDicas = Object.fromEntries(dicas.map((c) => [c[0], c[1]]));
    todas.forEach((q) => expect([q.id, q.dica]).toEqual([q.id, mapaDicas[q.id] ?? '']));
  });
  it('títulos das prioridades e seção do guia', () => {
    expect(prios.map((c) => [c[0], c[1], c[2]])).toEqual(todas.map((q) => [q.id, q.titulo, SECAO_GUIA[q.guia]]));
  });
  it('legenda de cada área', () => {
    const linha = mapa.split('\n').find((l) => l.startsWith('- Legenda de cada área:'))!;
    const itens = linha.replace('- Legenda de cada área: ', '').split(' · ');
    expect(itens).toEqual(
      (Object.keys(NOME_FUNCAO) as Funcao[]).map((f) => `${NOME_FUNCAO[f]} (${LEGENDA_FUNCAO[f].charAt(0).toLowerCase()}${LEGENDA_FUNCAO[f].slice(1)})`),
    );
  });
});
