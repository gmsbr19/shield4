// O que o navegador manda para /api/respostas, validado com zod dos dois lados.
// Três envios, todos por escolha da pessoa e guardados em abas separadas:
// - diagnostico: perfil e respostas (as notas o servidor recalcula), só quando a pessoa clica em
//   "Enviar respostas anônimas". Nunca leva nome, cargo, empresa nem e-mail.
// - feedback: opinião sobre o diagnóstico e, só com a caixa marcada, o nome da empresa.
// - cartilha: avaliação da cartilha e, só com a caixa marcada, nome, cargo e empresa.
// Cada envio tem o próprio UUID. O do feedback e o da cartilha são novos a cada envio e nunca são o da
// rodada do diagnóstico, para que um nome autorizado não fique ligado a respostas de vulnerabilidade.
// Nada de IP nem navegador.
import { z } from 'zod';
import { LIMITE_COMENTARIO, OPCOES_REPASSARIA } from '@/content/avaliacaoCartilha';
import { FEEDBACK, PERFIL } from '@/content/diagnostico/textos';
import { PERGUNTA_POR_ID, perguntasDaEmpresa } from './calculo';
import type { IdPerfil } from './tipos';

const opcoes = (id: IdPerfil) => PERFIL.find((p) => p.id === id)!.opcoes as [string, ...string[]];

/** Identificador aleatório do envio. No diagnóstico, serve só para atualizar a mesma linha se as respostas mudarem. */
const id = z.uuid();

const nota = z.union([1, 2, 3, 4, 5].map((n) => z.literal(n)));
const textoCurto = (max: number) => z.string().trim().min(1).max(max).optional();


export const esquemaDiagnostico = z
  .strictObject({
    tipo: z.literal('diagnostico'),
    id,
    perfil: z.strictObject({
      P1: z.enum(opcoes('P1')),
      P2: z.enum(opcoes('P2')),
      P3: z.enum(opcoes('P3')),
      P4: z.enum(opcoes('P4')),
    }),
    respostas: z.record(z.string().max(8), z.enum(['sim', 'parcial', 'nao', 'nao-sei', 'na'])),
  })
  .superRefine((d, ctx) => {
    // Exatamente as perguntas desta empresa (17, 21 ou 24), e "Não se aplica" só onde ele existe.
    const esperadas = perguntasDaEmpresa(d.perfil).map((q) => q.id);
    const recebidas = Object.keys(d.respostas);
    if (recebidas.length !== esperadas.length || esperadas.some((q) => !(q in d.respostas))) {
      ctx.addIssue({ code: 'custom', message: 'respostas não batem com o segmento', path: ['respostas'] });
      return;
    }
    for (const q of recebidas) {
      if (d.respostas[q] === 'na' && !PERGUNTA_POR_ID[q].permiteNA) {
        ctx.addIssue({ code: 'custom', message: '"Não se aplica" não vale aqui', path: ['respostas', q] });
      }
    }
  });

export const esquemaFeedback = z
  .strictObject({
    tipo: z.literal('feedback'),
    id,
    f1: z.union(FEEDBACK.f1.opcoes.map((n) => z.literal(n))).nullable(),
    f2: z.enum(FEEDBACK.f2.opcoes).nullable(),
    f3: z.enum(FEEDBACK.f3.opcoes).nullable(),
    consentimento: z.boolean(),
    empresa: z.string().trim().min(1).max(120).optional(),
  })
  .refine((f) => f.consentimento || f.empresa === undefined, {
    message: 'nome da empresa só com consentimento',
    path: ['empresa'],
  });

export const esquemaCartilha = z
  .strictObject({
    tipo: z.literal('cartilha'),
    id,
    clareza: nota,
    utilidade: nota,
    repassaria: z.enum(OPCOES_REPASSARIA),
    comentario: textoCurto(LIMITE_COMENTARIO),
    consentimento: z.boolean(),
    nome: textoCurto(120),
    cargo: textoCurto(80),
    empresa: textoCurto(120),
  })
  .refine((c) => c.consentimento || (c.nome === undefined && c.cargo === undefined && c.empresa === undefined), {
    message: 'nome, cargo e empresa só com consentimento',
    path: ['consentimento'],
  });

export const esquemaEnvio = z.union([esquemaDiagnostico, esquemaFeedback, esquemaCartilha]);

export type EnvioDiagnostico = z.infer<typeof esquemaDiagnostico>;
export type EnvioFeedback = z.infer<typeof esquemaFeedback>;
export type EnvioCartilha = z.infer<typeof esquemaCartilha>;
export type Envio = z.infer<typeof esquemaEnvio>;
