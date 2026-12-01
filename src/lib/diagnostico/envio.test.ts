import { describe, expect, it } from 'vitest';
import { EXEMPLO } from '@/content/diagnostico/textos';
import { perguntasDaEmpresa } from './calculo';
import { esquemaEnvio } from './envio';

const ID = '3f1c2a4e-8b7d-4c6e-9a1b-2d3e4f5a6b7c';
const perfil = { P1: EXEMPLO.P1, P2: EXEMPLO.P2, P3: EXEMPLO.P3, P4: EXEMPLO.P4 };
const respostas = Object.fromEntries(perguntasDaEmpresa(EXEMPLO).map((q) => [q.id, EXEMPLO[q.id]]));
const diag = { tipo: 'diagnostico', id: ID, perfil, respostas };
const ID_FB = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';
const fb = { tipo: 'feedback', id: ID_FB, f1: 4, f2: 'Sim', f3: 'Backup', consentimento: false };
const cart = { tipo: 'cartilha', id: ID_FB, clareza: 5, utilidade: 4, repassaria: 'Talvez', consentimento: false };

describe('envio para /api/respostas', () => {
  it('aceita o diagnóstico completo', () => {
    expect(esquemaEnvio.safeParse(diag).success).toBe(true);
  });
  it('recusa campos a mais (IP, navegador, e-mail…)', () => {
    expect(esquemaEnvio.safeParse({ ...diag, ip: '1.2.3.4' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...fb, email: 'a@b.c' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...diag, perfil: { ...perfil, nome: 'X' } }).success).toBe(false);
  });
  it('recusa respostas que não batem com o segmento', () => {
    expect(esquemaEnvio.safeParse({ ...diag, perfil: { ...perfil, P1: 'Comércio' } }).success).toBe(false);
    const falta = { ...respostas };
    delete falta.TO7;
    expect(esquemaEnvio.safeParse({ ...diag, respostas: falta }).success).toBe(false);
  });
  it('"Não se aplica" só nas perguntas marcadas (N/A)', () => {
    expect(esquemaEnvio.safeParse({ ...diag, respostas: { ...respostas, PR2: 'na' } }).success).toBe(false);
  });
  it('perfil só com as opções do banco', () => {
    expect(esquemaEnvio.safeParse({ ...diag, perfil: { ...perfil, P2: '7' } }).success).toBe(false);
  });
  it('feedback: tudo opcional', () => {
    expect(esquemaEnvio.safeParse({ ...fb, f1: null, f2: null, f3: null }).success).toBe(true);
    expect(esquemaEnvio.safeParse({ ...fb, f1: 6 }).success).toBe(false);
  });
  it('nome da empresa só com consentimento', () => {
    expect(esquemaEnvio.safeParse({ ...fb, empresa: 'Metalúrgica X' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...fb, consentimento: true, empresa: 'Metalúrgica X' }).success).toBe(true);
  });
  it('id precisa ser um UUID', () => {
    expect(esquemaEnvio.safeParse({ ...fb, id: 'abc' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, id: 'abc' }).success).toBe(false);
  });
  it('o diagnóstico nunca leva nome, cargo, empresa ou consentimento', () => {
    expect(esquemaEnvio.safeParse({ ...diag, empresa: 'Metalúrgica X' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...diag, consentimento: true }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...diag, nome: 'Ana' }).success).toBe(false);
  });
  it('o feedback não leva respostas nem perfil do diagnóstico', () => {
    expect(esquemaEnvio.safeParse({ ...fb, respostas }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...fb, perfil }).success).toBe(false);
  });
});

describe('avaliação da cartilha', () => {
  it('aceita a avaliação mínima e a completa', () => {
    expect(esquemaEnvio.safeParse(cart).success).toBe(true);
    expect(
      esquemaEnvio.safeParse({ ...cart, comentario: 'Muito clara.', consentimento: true, nome: 'Ana', cargo: 'Gerente de TI', empresa: 'Metalúrgica X' }).success,
    ).toBe(true);
  });
  it('notas de 1 a 5 e "repassaria" só com as opções', () => {
    expect(esquemaEnvio.safeParse({ ...cart, clareza: 0 }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, utilidade: 6 }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, clareza: null }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, repassaria: 'Nunca' }).success).toBe(false);
  });
  it('comentário até 500 caracteres', () => {
    expect(esquemaEnvio.safeParse({ ...cart, comentario: 'a'.repeat(500) }).success).toBe(true);
    expect(esquemaEnvio.safeParse({ ...cart, comentario: 'a'.repeat(501) }).success).toBe(false);
  });
  it('nome, cargo e empresa só com consentimento, e com limite de tamanho', () => {
    expect(esquemaEnvio.safeParse({ ...cart, nome: 'Ana' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, cargo: 'Gerente' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, empresa: 'X' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, consentimento: true, nome: 'a'.repeat(121) }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, consentimento: true, cargo: 'a'.repeat(81) }).success).toBe(false);
  });
  it('recusa campos a mais e respostas do diagnóstico', () => {
    expect(esquemaEnvio.safeParse({ ...cart, email: 'a@b.c' }).success).toBe(false);
    expect(esquemaEnvio.safeParse({ ...cart, respostas }).success).toBe(false);
  });
});
