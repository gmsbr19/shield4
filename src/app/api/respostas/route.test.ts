// A rota inteira com o Google Sheets ligado: o que o navegador manda chega ao Apps Script já calculado,
// e uma falha da planilha vira 503 (o site mostra a mensagem de erro e o resultado continua na tela).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EXEMPLO } from '@/content/diagnostico/textos';
import { perguntasDaEmpresa } from '@/lib/diagnostico/calculo';

const ID = '3f1c2a4e-8b7d-4c6e-9a1b-2d3e4f5a6b7c';
const ID_FB = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';
const URL_APP = 'https://script.google.com/macros/s/abc123/exec';

const perfil = { P1: EXEMPLO.P1, P2: EXEMPLO.P2, P3: EXEMPLO.P3, P4: EXEMPLO.P4 };
const respostas = Object.fromEntries(perguntasDaEmpresa(EXEMPLO).map((q) => [q.id, EXEMPLO[q.id]]));

const pedido = (corpo: unknown) =>
  new Request('http://localhost/api/respostas', { method: 'POST', body: JSON.stringify(corpo), headers: { 'Content-Type': 'application/json' } });

async function rota() {
  vi.resetModules();
  return import('./route');
}

beforeEach(() => {
  vi.stubEnv('GOOGLE_SHEETS_URL', URL_APP);
  vi.stubEnv('GOOGLE_SHEETS_TOKEN', 'segredo');
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('/api/respostas com o Google Sheets', () => {
  it('diagnóstico válido: o servidor recalcula as notas e grava na aba Diagnosticos', async () => {
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ ok: true }));
    const { POST } = await rota();
    const r = await POST(pedido({ tipo: 'diagnostico', id: ID, perfil, respostas }));
    expect(r.status).toBe(204);
    const corpo = JSON.parse(String(f.mock.calls[0][1]?.body));
    expect(corpo.aba).toBe('Diagnosticos');
    expect(corpo.linha.id).toBe(ID);
    expect(corpo.linha.Segmento).toBe('Indústria');
    expect(typeof corpo.linha['Nota geral']).toBe('number');
    expect(corpo.linha.Data).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('dados inválidos não chegam à planilha', async () => {
    const f = vi.spyOn(globalThis, 'fetch');
    const { POST } = await rota();
    const r = await POST(pedido({ tipo: 'diagnostico', id: ID, perfil, respostas, email: 'a@b.c' }));
    expect(r.status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });

  it('feedback sem autorização não manda o nome da empresa', async () => {
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ ok: true }));
    const { POST } = await rota();
    const r = await POST(pedido({ tipo: 'feedback', id: ID_FB, f1: 5, f2: 'Sim', f3: null, consentimento: false }));
    expect(r.status).toBe(204);
    const corpo = JSON.parse(String(f.mock.calls[0][1]?.body));
    expect(corpo.aba).toBe('Feedback');
    expect(corpo.linha['Empresa (autorizada)']).toBe('');
  });

  it('feedback com empresa autorizada: a linha não traz nenhuma resposta nem nota do diagnóstico', async () => {
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ ok: true }));
    const { POST } = await rota();
    const r = await POST(pedido({ tipo: 'feedback', id: ID_FB, f1: 4, f2: 'Sim', f3: 'Backup', consentimento: true, empresa: 'Metalúrgica X' }));
    expect(r.status).toBe(204);
    const { aba, linha } = JSON.parse(String(f.mock.calls[0][1]?.body));
    expect(aba).toBe('Feedback');
    expect(linha['Empresa (autorizada)']).toBe('Metalúrgica X');
    expect(Object.keys(linha)).toEqual(['id', 'Data', 'Útil (1 a 5)', 'Vai adotar ações', 'Tema de interesse', 'Empresa (autorizada)']);
  });

  it('avaliação da cartilha: grava na aba Cartilha, com nome só quando autorizado', async () => {
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ ok: true }));
    const { POST } = await rota();
    const base = { tipo: 'cartilha', id: ID_FB, clareza: 5, utilidade: 4, repassaria: 'Sim' };
    expect((await POST(pedido({ ...base, comentario: 'Clara', consentimento: true, nome: 'Ana', cargo: 'Gerente de TI', empresa: 'X' }))).status).toBe(204);
    const com = JSON.parse(String(f.mock.calls[0][1]?.body));
    expect(com.aba).toBe('Cartilha');
    expect([com.linha['Nome (autorizado)'], com.linha['Cargo (autorizado)'], com.linha['Empresa (autorizada)'], com.linha.Comentário]).toEqual(['Ana', 'Gerente de TI', 'X', 'Clara']);
    expect((await POST(pedido({ ...base, consentimento: false, nome: 'Ana' }))).status).toBe(400);
    expect(f).toHaveBeenCalledOnce();
  });

  it('planilha fora do ar: 503, e o log mostra só o motivo', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ ok: false, erro: 'não autorizado' }));
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { POST } = await rota();
    const r = await POST(pedido({ tipo: 'feedback', id: ID_FB, f1: null, f2: null, f3: null, consentimento: true, empresa: 'Metalúrgica X' }));
    expect(r.status).toBe(503);
    const registrado = log.mock.calls.flat().join(' ');
    expect(registrado).toContain('não autorizado');
    expect(registrado).not.toContain('Metalúrgica X');
    expect(registrado).not.toContain('segredo');
  });
});
