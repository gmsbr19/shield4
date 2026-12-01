import { afterEach, describe, expect, it, vi } from 'vitest';
import { EXEMPLO } from '@/content/diagnostico/textos';
import { calcular, perguntasDaEmpresa } from '@/lib/diagnostico/calculo';
import type { Resposta } from '@/lib/diagnostico/tipos';
import { escolherArmazenamento } from './index';
import { criarArmazenamentoGoogleSheets, linhaCartilha, linhaDiagnostico, linhaFeedback } from './googleSheets';
import type { RegistroDiagnostico } from './tipos';

const ID = '3f1c2a4e-8b7d-4c6e-9a1b-2d3e4f5a6b7c';
const URL_APP = 'https://script.google.com/macros/s/abc123/exec';

function registroExemplo(): RegistroDiagnostico {
  const res = calcular(EXEMPLO);
  const respostas = Object.fromEntries(perguntasDaEmpresa(EXEMPLO).map((q) => [q.id, EXEMPLO[q.id] as Resposta]));
  return {
    id: ID,
    data: '2026-11-28',
    perfil: { P1: EXEMPLO.P1, P2: EXEMPLO.P2, P3: EXEMPLO.P3, P4: EXEMPLO.P4 },
    respostas,
    nota: res.nota,
    faixa: res.faixa,
    notasPorFuncao: res.notasPorFuncao,
    naoSei: res.naoSei,
  };
}

function fetchFalso(resposta: () => Response) {
  return vi.fn<typeof fetch>(async () => resposta());
}

const json = (corpo: unknown, status = 200) =>
  new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } });

afterEach(() => vi.restoreAllMocks());

describe('linhas da planilha', () => {
  it('diagnóstico: id primeiro, perfil, notas e uma coluna por pergunta', () => {
    const r = registroExemplo();
    const linha = linhaDiagnostico(r);
    const colunas = Object.keys(linha);
    expect(colunas.slice(0, 8)).toEqual(['id', 'Data', 'Segmento', 'Pessoas', 'Quem cuida da TI', 'Papel', 'Nota geral', 'Faixa']);
    expect(colunas).toContain('Governar');
    expect(colunas).toContain('Recuperar');
    expect(colunas).toContain('Não sei');
    // 17 gerais + 7 da indústria + 4 da construção: todas as colunas existem, mesmo vazias.
    expect(colunas.filter((c) => /^[A-Z]{2}\d$/.test(c))).toHaveLength(28);
    expect(linha.Segmento).toBe('Indústria');
    expect(linha['Nota geral']).toBe(r.nota);
    expect(linha.PR2).toBe('Não');
    expect(linha.TO1).not.toBe('');
    expect(linha.CC1).toBe('');
  });

  it('feedback: vazio vira célula vazia e a empresa só vem quando autorizada', () => {
    expect(linhaFeedback({ id: ID, data: '2026-11-28', f1: null, f2: null, f3: null })).toEqual({
      id: ID,
      Data: '2026-11-28',
      'Útil (1 a 5)': '',
      'Vai adotar ações': '',
      'Tema de interesse': '',
      'Empresa (autorizada)': '',
    });
    expect(linhaFeedback({ id: ID, data: '2026-11-28', f1: 4, f2: 'Sim', f3: 'Backup', empresa: 'Metalúrgica X' })['Empresa (autorizada)']).toBe('Metalúrgica X');
  });
});

describe('linha da cartilha', () => {
  it('nome, cargo e empresa só aparecem quando vêm no registro', () => {
    const base = { id: ID, data: '2026-12-01', clareza: 5, utilidade: 4, repassaria: 'Sim' };
    expect(linhaCartilha(base)).toEqual({
      id: ID,
      Data: '2026-12-01',
      'Clareza (1 a 5)': 5,
      'Utilidade (1 a 5)': 4,
      Repassaria: 'Sim',
      Comentário: '',
      'Nome (autorizado)': '',
      'Cargo (autorizado)': '',
      'Empresa (autorizada)': '',
    });
    const linha = linhaCartilha({ ...base, comentario: 'Boa', nome: 'Ana', cargo: 'Gerente', empresa: 'X' });
    expect([linha.Comentário, linha['Nome (autorizado)'], linha['Cargo (autorizado)'], linha['Empresa (autorizada)']]).toEqual(['Boa', 'Ana', 'Gerente', 'X']);
  });
});

describe('envio para o Apps Script', () => {
  it('manda token, aba e linha num POST', async () => {
    const f = fetchFalso(() => json({ ok: true }));
    const a = criarArmazenamentoGoogleSheets({ url: URL_APP, token: 'segredo', fetch: f });
    await a.salvarDiagnostico(registroExemplo());
    expect(f).toHaveBeenCalledOnce();
    const [url, init] = f.mock.calls[0];
    expect(url).toBe(URL_APP);
    expect(init?.method).toBe('POST');
    const corpo = JSON.parse(String(init?.body));
    expect(corpo.token).toBe('segredo');
    expect(corpo.aba).toBe('Diagnosticos');
    expect(corpo.linha.id).toBe(ID);
  });

  it('feedback vai para a aba Feedback', async () => {
    const f = fetchFalso(() => json({ ok: true }));
    await criarArmazenamentoGoogleSheets({ url: URL_APP, token: 't', fetch: f }).salvarFeedback({
      id: ID,
      data: '2026-11-28',
      f1: 5,
      f2: 'Talvez',
      f3: null,
    });
    expect(JSON.parse(String(f.mock.calls[0][1]?.body)).aba).toBe('Feedback');
  });

  it('avaliação da cartilha vai para a aba Cartilha', async () => {
    const f = fetchFalso(() => json({ ok: true }));
    await criarArmazenamentoGoogleSheets({ url: URL_APP, token: 't', fetch: f }).salvarCartilha({
      id: ID,
      data: '2026-12-01',
      clareza: 4,
      utilidade: 5,
      repassaria: 'Sim',
    });
    expect(JSON.parse(String(f.mock.calls[0][1]?.body)).aba).toBe('Cartilha');
  });

  it('falha quando o Apps Script recusa, responde erro ou não manda JSON', async () => {
    const recusa = criarArmazenamentoGoogleSheets({ url: URL_APP, token: 't', fetch: fetchFalso(() => json({ ok: false, erro: 'não autorizado' })) });
    await expect(recusa.salvarDiagnostico(registroExemplo())).rejects.toThrow('não autorizado');

    const status = criarArmazenamentoGoogleSheets({ url: URL_APP, token: 't', fetch: fetchFalso(() => new Response('', { status: 500 })) });
    await expect(status.salvarDiagnostico(registroExemplo())).rejects.toThrow('500');

    const html = criarArmazenamentoGoogleSheets({ url: URL_APP, token: 't', fetch: fetchFalso(() => new Response('<html>login</html>')) });
    await expect(html.salvarDiagnostico(registroExemplo())).rejects.toThrow('não é JSON');
  });

  it('a mensagem de erro nunca traz o token', async () => {
    const a = criarArmazenamentoGoogleSheets({ url: URL_APP, token: 'token-super-secreto', fetch: fetchFalso(() => json({ ok: false })) });
    await expect(a.salvarDiagnostico(registroExemplo())).rejects.not.toThrow('token-super-secreto');
  });
});

describe('escolha do armazenamento pelas variáveis de ambiente', () => {
  it('sem variáveis: provisório, que não guarda nada e não falha', async () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const a = escolherArmazenamento({ NODE_ENV: 'production' });
    await expect(a.salvarDiagnostico(registroExemplo())).resolves.toBeUndefined();
    await a.salvarDiagnostico(registroExemplo());
    expect(aviso).toHaveBeenCalledOnce();
  });

  it('só uma das duas variáveis, ou endereço errado: todo envio falha com o motivo', async () => {
    await expect(escolherArmazenamento({ GOOGLE_SHEETS_URL: URL_APP }).salvarDiagnostico(registroExemplo())).rejects.toThrow('as duas variáveis');
    await expect(
      escolherArmazenamento({ GOOGLE_SHEETS_URL: 'https://exemplo.com/exec', GOOGLE_SHEETS_TOKEN: 't' }).salvarFeedback({
        id: ID,
        data: '2026-11-28',
        f1: null,
        f2: null,
        f3: null,
      }),
    ).rejects.toThrow('script.google.com');
  });

  it('com as duas: envia para o Apps Script', async () => {
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(json({ ok: true }));
    await escolherArmazenamento({ GOOGLE_SHEETS_URL: ` ${URL_APP} `, GOOGLE_SHEETS_TOKEN: 't' }).salvarDiagnostico(registroExemplo());
    expect(f.mock.calls[0][0]).toBe(URL_APP);
  });
});
