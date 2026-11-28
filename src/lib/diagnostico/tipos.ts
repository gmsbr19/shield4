// Tipos do diagnóstico (banco de perguntas).

/** Funções do NIST CSF 2.0, na ordem do resultado. */
export type Funcao = 'GV' | 'ID' | 'PR' | 'DE' | 'RS' | 'RC';

/** Escala de resposta. "na" = Não se aplica, só nas perguntas marcadas com (N/A). */
export type Resposta = 'sim' | 'parcial' | 'nao' | 'nao-sei' | 'na';

/** 1 = boa prática; 2 = importante; 3 = crítica. */
export type Peso = 1 | 2 | 3;

/** Âncoras das 8 seções da página /guia. */
export type SecaoGuia =
  | 'governanca'
  | 'riscos-e-ativos'
  | 'boas-praticas'
  | 'sinais-de-ataque'
  | 'incidentes'
  | 'backup'
  | 'industria'
  | 'obras';

export interface Pergunta {
  id: string;
  funcao: Funcao;
  peso: Peso;
  texto: string;
  /** Risco se a resposta for Não. */
  risco: string;
  /** Ação recomendada (texto do banco; a adaptação por P3 ainda não existe). */
  acao: string;
  /** Título da prioridade. */
  titulo: string;
  guia: SecaoGuia;
  /** Dica abaixo da pergunta; vazia quando não há. */
  dica: string;
  /** Mostra "Não se aplica". */
  permiteNA: boolean;
}

/** Bloco extra do segmento: TO = Indústria (chão de fábrica), CC = Construção civil e projetos. */
export type Bloco = 'TO' | 'CC';

export type IdPerfil = 'P1' | 'P2' | 'P3' | 'P4';

export interface PerguntaPerfil {
  id: IdPerfil;
  texto: string;
  opcoes: readonly string[];
}

/** Faixas do resultado. */
export type Faixa = 'critica' | 'vulneravel' | 'evolucao' | 'boa';

/** Respostas guardadas: perfil (P1–P4, texto da opção) e perguntas com nota (id → Resposta). */
export type Respostas = Partial<Record<IdPerfil, string>> & Record<string, string | undefined>;
