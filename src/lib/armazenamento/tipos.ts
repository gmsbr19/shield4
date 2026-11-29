// O que /api/respostas entrega para ser guardado, e o contrato de quem guarda.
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
