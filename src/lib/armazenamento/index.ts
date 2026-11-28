// Onde as respostas ficam guardadas. Ainda falta o grupo escolher (Supabase ou Google Sheets):
// por enquanto, a implementação provisória não guarda nada (em desenvolvimento, só mostra no terminal).
// Para ligar um serviço de verdade, escreva outra implementação de Armazenamento e troque a exportada abaixo.
import type { Faixa, Funcao, IdPerfil, Resposta } from '@/lib/diagnostico/tipos';

export interface RegistroDiagnostico {
  id: string;
  /** Só o dia (AAAA-MM-DD). */
  data: string;
  perfil: Record<IdPerfil, string>;
  respostas: Record<string, Resposta>;
  nota: number;
  faixa: Faixa;
  notasPorFuncao: Record<Funcao, number>;
  naoSei: number;
}

export interface RegistroFeedback {
  id: string;
  data: string;
  f1: number | null;
  f2: string | null;
  f3: string | null;
  /** Só quando a pessoa marcou a autorização. */
  empresa?: string;
}

export interface Armazenamento {
  salvarDiagnostico(r: RegistroDiagnostico): Promise<void>;
  salvarFeedback(r: RegistroFeedback): Promise<void>;
}

const emDesenvolvimento = process.env.NODE_ENV === 'development';

export const armazenamentoProvisorio: Armazenamento = {
  async salvarDiagnostico(r) {
    if (emDesenvolvimento) console.info('[armazenamento provisório] diagnóstico', JSON.stringify(r));
  },
  async salvarFeedback(r) {
    if (emDesenvolvimento) console.info('[armazenamento provisório] feedback', JSON.stringify(r));
  },
};

export const armazenamento: Armazenamento = armazenamentoProvisorio;
