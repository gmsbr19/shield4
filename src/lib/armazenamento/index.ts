// Onde as respostas ficam guardadas: numa planilha do Google (veja "Guardar as respostas no Google Sheets"
// no README). Sem as variáveis GOOGLE_SHEETS_URL e GOOGLE_SHEETS_TOKEN, nada é guardado: em desenvolvimento
// o envio só aparece no terminal; no site publicado, o log da Vercel avisa que falta configurar.
import { criarArmazenamentoGoogleSheets } from './googleSheets';
import type { Armazenamento } from './tipos';

export type { Armazenamento, RegistroCartilha, RegistroDiagnostico, RegistroFeedback } from './tipos';

type Ambiente = Partial<Record<'NODE_ENV' | 'GOOGLE_SHEETS_URL' | 'GOOGLE_SHEETS_TOKEN', string>>;

const PREFIXO_APPS_SCRIPT = 'https://script.google.com/';

export function armazenamentoProvisorio(nodeEnv: string | undefined): Armazenamento {
  let avisou = false;
  const registrar = (tipo: string, r: unknown) => {
    if (nodeEnv === 'development') {
      console.info(`[armazenamento provisório] ${tipo}`, JSON.stringify(r));
    } else if (!avisou) {
      avisou = true;
      console.warn('[armazenamento] GOOGLE_SHEETS_URL e GOOGLE_SHEETS_TOKEN não estão configurados: as respostas não estão sendo guardadas.');
    }
  };
  return {
    async salvarDiagnostico(r) {
      registrar('diagnóstico', r);
    },
    async salvarFeedback(r) {
      registrar('feedback', r);
    },
    async salvarCartilha(r) {
      registrar('cartilha', r);
    },
  };
}

/** Configuração errada: todo envio falha (a rota responde 503 e o log diz o motivo). */
function armazenamentoComErro(motivo: string): Armazenamento {
  const falhar = async () => {
    throw new Error(motivo);
  };
  return { salvarDiagnostico: falhar, salvarFeedback: falhar, salvarCartilha: falhar };
}

export function escolherArmazenamento(env: Ambiente): Armazenamento {
  const url = env.GOOGLE_SHEETS_URL?.trim();
  const token = env.GOOGLE_SHEETS_TOKEN?.trim();
  if (!url && !token) return armazenamentoProvisorio(env.NODE_ENV);
  if (!url || !token) return armazenamentoComErro('configure as duas variáveis: GOOGLE_SHEETS_URL e GOOGLE_SHEETS_TOKEN');
  if (!url.startsWith(PREFIXO_APPS_SCRIPT)) {
    return armazenamentoComErro(`GOOGLE_SHEETS_URL precisa ser o endereço do app da Web do Apps Script (${PREFIXO_APPS_SCRIPT}…/exec)`);
  }
  return criarArmazenamentoGoogleSheets({ url, token });
}

export const armazenamento: Armazenamento = escolherArmazenamento({
  NODE_ENV: process.env.NODE_ENV,
  GOOGLE_SHEETS_URL: process.env.GOOGLE_SHEETS_URL,
  GOOGLE_SHEETS_TOKEN: process.env.GOOGLE_SHEETS_TOKEN,
});
