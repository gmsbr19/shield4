// O que o navegador manda para /api/respostas, validado com zod dos dois lados.
// Só o que "Dados coletados e LGPD" permite: perfil, respostas (as notas o servidor recalcula), feedback e,
// só com a caixa de consentimento marcada, o nome da empresa. Nada de IP, navegador, nome ou e-mail.
import { z } from 'zod';
import { FEEDBACK, PERFIL } from '@/content/diagnostico/textos';
import { PERGUNTA_POR_ID, perguntasDaEmpresa } from './calculo';
import type { IdPerfil } from './tipos';

const opcoes = (id: IdPerfil) => PERFIL.find((p) => p.id === id)!.opcoes as [string, ...string[]];

/** Identificador aleatório de uma rodada do diagnóstico: liga o feedback às respostas, e nada mais. */
const id = z.uuid();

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

export const esquemaEnvio = z.union([esquemaDiagnostico, esquemaFeedback]);

export type EnvioDiagnostico = z.infer<typeof esquemaDiagnostico>;
export type EnvioFeedback = z.infer<typeof esquemaFeedback>;
export type Envio = z.infer<typeof esquemaEnvio>;
