// Testa o google-sheets/Codigo.gs (o Apps Script colado na planilha) rodando no Node,
// com versões falsas e mínimas dos serviços do Google: planilha em memória, propriedades e trava.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';

const CODIGO = readFileSync(fileURLToPath(new URL('../../../google-sheets/Codigo.gs', import.meta.url)), 'utf8');

const ID_A = '3f1c2a4e-8b7d-4c6e-9a1b-2d3e4f5a6b7c';
const ID_B = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';
const TOKEN = 'abc123def456';

type Celula = string | number;

/** Aba em memória: só o que o Codigo.gs usa. */
class AbaFalsa {
  linhas: Celula[][] = [];
  formatos: string[][] = [];
  congeladas = 0;
  getLastRow() {
    return this.linhas.length;
  }
  getLastColumn() {
    return this.linhas.reduce((m, l) => Math.max(m, l.length), 0);
  }
  setFrozenRows(n: number) {
    this.congeladas = n;
  }
  getRange(linha: number, coluna: number, nLinhas: number, nColunas: number) {
    return intervaloFalso(this, linha, coluna, nLinhas, nColunas);
  }
}

function intervaloFalso(aba: AbaFalsa, linha: number, coluna: number, nLinhas: number, nColunas: number) {
  const intervalo = {
    getValues: () =>
      Array.from({ length: nLinhas }, (_, i) =>
        Array.from({ length: nColunas }, (_, j) => aba.linhas[linha - 1 + i]?.[coluna - 1 + j] ?? ''),
      ),
    setValues(valores: Celula[][]) {
      valores.forEach((l, i) => {
        const alvo = (aba.linhas[linha - 1 + i] ??= []);
        l.forEach((v, j) => (alvo[coluna - 1 + j] = v));
      });
      return intervalo;
    },
    setNumberFormats(f: string[][]) {
      f.forEach((l, i) => (aba.formatos[linha - 1 + i] = l));
      return intervalo;
    },
    setFontWeight: () => intervalo,
    createTextFinder: (texto: string) => ({
      matchEntireCell: () => ({
        findNext: () => {
          for (let i = 0; i < nLinhas; i++) {
            if (String(aba.linhas[linha - 1 + i]?.[coluna - 1] ?? '') === texto) return { getRow: () => linha + i };
          }
          return null;
        },
      }),
    }),
  };
  return intervalo;
}

function carregar(tokenGuardado: string | null = TOKEN) {
  const abas = new Map<string, AbaFalsa>();
  const props = new Map<string, string>(tokenGuardado ? [['TOKEN', tokenGuardado]] : []);
  const log: string[] = [];
  const contexto = vm.createContext({
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: (n: string) => abas.get(n) ?? null,
        insertSheet: (n: string) => {
          const a = new AbaFalsa();
          abas.set(n, a);
          return a;
        },
      }),
    },
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: (k: string) => props.get(k) ?? null, setProperty: (k: string, v: string) => props.set(k, v) }),
    },
    LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (t: string) => ({ texto: t, setMimeType() { return this; } }),
    },
    Utilities: { getUuid: () => '0f0e0d0c-0b0a-4908-8706-050403020100' },
    Logger: { log: (m: string) => log.push(m) },
  });
  vm.runInContext(CODIGO, contexto);
  const g = contexto as unknown as Record<string, (...a: unknown[]) => unknown>;
  const post = (corpo: unknown) => {
    const saida = g.doPost({ postData: { contents: typeof corpo === 'string' ? corpo : JSON.stringify(corpo) } }) as { texto: string };
    return JSON.parse(saida.texto) as { ok: boolean; erro?: string };
  };
  return { g, post, abas, props, log };
}

describe('Apps Script da planilha (google-sheets/Codigo.gs)', () => {
  it('grava a primeira linha com cabeçalho, em negrito e congelado', () => {
    const { post, abas } = carregar();
    expect(post({ token: TOKEN, aba: 'Diagnosticos', linha: { id: ID_A, Data: '2026-11-28', 'Nota geral': 62, PR2: 'Não' } })).toEqual({ ok: true });
    const aba = abas.get('Diagnosticos')!;
    expect(aba.linhas).toEqual([
      ['id', 'Data', 'Nota geral', 'PR2'],
      [ID_A, '2026-11-28', 62, 'Não'],
    ]);
    expect(aba.congeladas).toBe(1);
    expect(aba.formatos[1]).toEqual(['@', '@', '0', '@']);
  });

  it('o mesmo id atualiza a linha em vez de duplicar; outro id vira linha nova', () => {
    const { post, abas } = carregar();
    post({ token: TOKEN, aba: 'Diagnosticos', linha: { id: ID_A, 'Nota geral': 40 } });
    post({ token: TOKEN, aba: 'Diagnosticos', linha: { id: ID_B, 'Nota geral': 90 } });
    post({ token: TOKEN, aba: 'Diagnosticos', linha: { id: ID_A, 'Nota geral': 55 } });
    expect(abas.get('Diagnosticos')!.linhas).toEqual([
      ['id', 'Nota geral'],
      [ID_A, 55],
      [ID_B, 90],
    ]);
  });

  it('coluna nova entra no fim, sem mexer nas que já existem', () => {
    const { post, abas } = carregar();
    post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_A, Data: '2026-11-28' } });
    post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_B, Tema: 'Backup', Data: '2026-11-29' } });
    expect(abas.get('Feedback')!.linhas).toEqual([
      ['id', 'Data', 'Tema'],
      [ID_A, '2026-11-28'],
      [ID_B, '2026-11-29', 'Backup'],
    ]);
  });

  it('aceita a aba Cartilha, com comentário de até 500 caracteres', () => {
    const { post, abas } = carregar();
    expect(post({ token: TOKEN, aba: 'Cartilha', linha: { id: ID_A, 'Clareza (1 a 5)': 5, Comentário: 'a'.repeat(500) } })).toEqual({ ok: true });
    expect(abas.get('Cartilha')!.linhas[1]).toEqual([ID_A, 5, 'a'.repeat(500)]);
  });

  it('sem o token certo, nada é gravado', () => {
    const { post, abas } = carregar();
    expect(post({ token: 'errado', aba: 'Feedback', linha: { id: ID_A } })).toEqual({ ok: false, erro: 'não autorizado' });
    expect(post({ aba: 'Feedback', linha: { id: ID_A } }).ok).toBe(false);
    expect(carregar(null).post({ token: '', aba: 'Feedback', linha: { id: ID_A } }).ok).toBe(false);
    expect(abas.size).toBe(0);
  });

  it('recusa aba desconhecida, id que não é UUID, valores que não são texto ou número e JSON quebrado', () => {
    const { post, abas } = carregar();
    expect(post({ token: TOKEN, aba: 'Outra', linha: { id: ID_A } }).ok).toBe(false);
    expect(post({ token: TOKEN, aba: 'Feedback', linha: { id: '=1+1' } }).ok).toBe(false);
    expect(post({ token: TOKEN, aba: 'Feedback', linha: { Data: 'x', id: ID_A } }).ok).toBe(false);
    expect(post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_A, x: { a: 1 } } }).ok).toBe(false);
    expect(post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_A, x: 'a'.repeat(501) } }).ok).toBe(false);
    expect(post('{quebrado').ok).toBe(false);
    expect(abas.size).toBe(0);
  });

  it('texto que começaria uma fórmula fica como texto', () => {
    const { post, abas } = carregar();
    post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_A, 'Empresa (autorizada)': '=HYPERLINK("http://x","clique")' } });
    post({ token: TOKEN, aba: 'Feedback', linha: { id: ID_B, 'Empresa (autorizada)': 'Metalúrgica -X' } });
    const linhas = abas.get('Feedback')!.linhas;
    expect(linhas[1][1]).toBe('\'=HYPERLINK("http://x","clique")');
    expect(linhas[2][1]).toBe('Metalúrgica -X');
    expect(abas.get('Feedback')!.formatos[1]).toEqual(['@', '@']);
  });

  it('configurar() cria o token uma vez e mostra no registro', () => {
    const { g, props, log } = carregar(null);
    g.configurar();
    const token = props.get('TOKEN');
    expect(token).toMatch(/^[0-9a-f]{64}$/);
    g.configurar();
    expect(props.get('TOKEN')).toBe(token);
    expect(log.at(-1)).toContain(token);
  });

  it('tokensIguais compara o texto inteiro', () => {
    const { g } = carregar();
    expect(g.tokensIguais('abc', 'abc')).toBe(true);
    expect(g.tokensIguais('abc', 'abd')).toBe(false);
    expect(g.tokensIguais('abc', 'abcd')).toBe(false);
    expect(g.tokensIguais('', '')).toBe(false);
  });
});
