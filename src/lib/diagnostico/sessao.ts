// Estado do diagnóstico no navegador: fica no sessionStorage (some ao fechar a aba).
// "Refazer o diagnóstico" apaga tudo.
import type { Respostas } from './tipos';

export const CHAVE_SESSAO = 'escudo-diagnostico';

export type StatusFeedback = 'idle' | 'sending' | 'sent' | 'error';

export interface Feedback {
  f1: number | null;
  f2: string | null;
  f3: string | null;
  consent: boolean;
  company: string;
  status: StatusFeedback;
}

export interface Sessao {
  pos: number;
  answers: Respostas;
  fb: Feedback;
  /** UUID da rodada, criado só quando a pessoa escolhe enviar as respostas; serve para atualizar a mesma linha. */
  id: string | null;
  /** Respostas que a pessoa escolheu enviar nesta rodada (JSON), para saber se mudaram depois. */
  enviado: string | null;
  /** Rodada do "Ver exemplo de resultado": nunca é enviada. */
  exemplo: boolean;
}

export const feedbackVazio = (): Feedback => ({ f1: null, f2: null, f3: null, consent: false, company: '', status: 'idle' });

export function lerSessao(): Partial<Sessao> | null {
  try {
    const t = window.sessionStorage.getItem(CHAVE_SESSAO);
    const v = t ? JSON.parse(t) : null;
    return v && typeof v === 'object' ? v : null;
  } catch {
    return null;
  }
}

export function guardarSessao(s: Sessao) {
  try {
    window.sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(s));
  } catch {
    /* navegação privada ou cota cheia: segue sem guardar */
  }
}

export function apagarSessao() {
  try {
    window.sessionStorage.removeItem(CHAVE_SESSAO);
  } catch {
    /* nada a apagar */
  }
}

/** POST para /api/respostas sem cookies nem referer. */
export async function enviar(corpo: unknown): Promise<boolean> {
  try {
    const r = await fetch('/api/respostas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
    });
    return r.ok;
  } catch {
    return false;
  }
}
