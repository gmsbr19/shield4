// Guarda as respostas numa planilha do Google, por meio do Apps Script em google-sheets/Codigo.gs,
// publicado como app da Web. Quem chama é só o servidor: o endereço e o token nunca vão ao navegador.
// Cada linha é um objeto { coluna: valor }; o Apps Script põe cada valor na coluna de mesmo nome
// e cria no fim as colunas que ainda não existem. Por isso os nomes abaixo são os títulos da planilha.
import { BLOCO_CC, BLOCO_TO, PERGUNTAS_GERAIS } from '@/content/diagnostico/perguntas';
import { FUNCOES, NOME_FAIXA, NOME_FUNCAO, ROTULO_RESPOSTA } from '@/content/diagnostico/textos';
import type { Armazenamento, RegistroCartilha, RegistroDiagnostico, RegistroFeedback } from './tipos';

export const ABA_DIAGNOSTICOS = 'Diagnosticos';
export const ABA_FEEDBACK = 'Feedback';
export const ABA_CARTILHA = 'Cartilha';

export type Linha = Record<string, string | number>;

/** Todas as perguntas com nota, na ordem do questionário: uma coluna para cada (vazia quando não se aplica ao segmento). */
const IDS_PERGUNTAS = [...PERGUNTAS_GERAIS, ...BLOCO_TO, ...BLOCO_CC].map((p) => p.id);

export function linhaDiagnostico(r: RegistroDiagnostico): Linha {
  const linha: Linha = {
    id: r.id,
    Data: r.data,
    Segmento: r.perfil.P1,
    Pessoas: r.perfil.P2,
    'Quem cuida da TI': r.perfil.P3,
    Papel: r.perfil.P4,
    'Nota geral': r.nota,
    Faixa: NOME_FAIXA[r.faixa],
  };
  for (const f of FUNCOES) linha[NOME_FUNCAO[f]] = r.notasPorFuncao[f];
  linha['Não sei'] = r.naoSei;
  for (const q of IDS_PERGUNTAS) {
    const resp = r.respostas[q];
    linha[q] = resp ? ROTULO_RESPOSTA[resp] : '';
  }
  return linha;
}

export function linhaFeedback(r: RegistroFeedback): Linha {
  return {
    id: r.id,
    Data: r.data,
    'Útil (1 a 5)': r.f1 ?? '',
    'Vai adotar ações': r.f2 ?? '',
    'Tema de interesse': r.f3 ?? '',
    'Empresa (autorizada)': r.empresa ?? '',
  };
}

export function linhaCartilha(r: RegistroCartilha): Linha {
  return {
    id: r.id,
    Data: r.data,
    'Clareza (1 a 5)': r.clareza,
    'Utilidade (1 a 5)': r.utilidade,
    Repassaria: r.repassaria,
    Comentário: r.comentario ?? '',
    'Nome (autorizado)': r.nome ?? '',
    'Cargo (autorizado)': r.cargo ?? '',
    'Empresa (autorizada)': r.empresa ?? '',
  };
}

export interface ConfigGoogleSheets {
  /** Endereço do app da Web (termina em /exec). */
  url: string;
  /** Token criado pela função configurar() do Apps Script. */
  token: string;
  /** Para os testes; no site é o fetch do Node. */
  fetch?: typeof fetch;
  timeoutMs?: number;
}

export function criarArmazenamentoGoogleSheets(cfg: ConfigGoogleSheets): Armazenamento {
  const f = cfg.fetch ?? fetch;
  const timeoutMs = cfg.timeoutMs ?? 10_000;

  async function enviar(aba: string, linha: Linha): Promise<void> {
    // O Apps Script responde com um redirecionamento para googleusercontent.com, que o fetch segue sozinho.
    const res = await f(cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: cfg.token, aba, linha }),
      redirect: 'follow',
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new Error(`Google Sheets respondeu com status ${res.status}`);
    let corpo: unknown;
    try {
      corpo = await res.json();
    } catch {
      throw new Error('Google Sheets: a resposta não é JSON (o endereço é o do app da Web, terminado em /exec?)');
    }
    const r = corpo as { ok?: unknown; erro?: unknown } | null;
    if (!r || r.ok !== true) {
      throw new Error(`Google Sheets recusou o envio: ${typeof r?.erro === 'string' ? r.erro : 'motivo desconhecido'}`);
    }
  }

  return {
    salvarDiagnostico: (r) => enviar(ABA_DIAGNOSTICOS, linhaDiagnostico(r)),
    salvarFeedback: (r) => enviar(ABA_FEEDBACK, linhaFeedback(r)),
    salvarCartilha: (r) => enviar(ABA_CARTILHA, linhaCartilha(r)),
  };
}
