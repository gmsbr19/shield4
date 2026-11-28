// Textos do diagnóstico em volta das perguntas: perfil, funções, faixas, seções do guia e feedback.
// Fonte: banco de perguntas e mapa do site (iguais ao protótipo aprovado).
import type { Faixa, Funcao, PerguntaPerfil, Resposta, SecaoGuia } from '@/lib/diagnostico/tipos';

/** Ordem das funções no resultado. */
export const FUNCOES: readonly Funcao[] = ['GV', 'ID', 'PR', 'DE', 'RS', 'RC'];

export const NOME_FUNCAO: Record<Funcao, string> = {
  GV: 'Governar',
  ID: 'Identificar',
  PR: 'Proteger',
  DE: 'Detectar',
  RS: 'Responder',
  RC: 'Recuperar',
};

/** Legenda de cada área no resultado. */
export const LEGENDA_FUNCAO: Record<Funcao, string> = {
  GV: 'Quem decide e responde pela segurança',
  ID: 'O que a empresa tem e o que é crítico',
  PR: 'As barreiras do dia a dia',
  DE: 'Perceber que algo está errado',
  RS: 'O que fazer no dia do ataque',
  RC: 'Voltar a operar',
};

export const MENSAGEM_FAIXA: Record<Faixa, string> = {
  critica: 'Exposição alta. Comece pelas 3 ações abaixo ainda esta semana.',
  vulneravel: 'Base frágil: há lacunas que ataques comuns exploram.',
  evolucao: 'Boa base; falta consistência em algumas áreas.',
  boa: 'Mantenha a rotina e refaça o diagnóstico a cada 6 meses.',
};

/** Nome de cada faixa, como no selo (RiskBadge do design system). */
export const NOME_FAIXA: Record<Faixa, string> = {
  critica: 'Crítica',
  vulneravel: 'Vulnerável',
  evolucao: 'Em evolução',
  boa: 'Bem encaminhada',
};

/** Rótulos das respostas, como nos botões do QuestionCard. */
export const ROTULO_RESPOSTA: Record<Resposta, string> = {
  sim: 'Sim',
  parcial: 'Parcial',
  nao: 'Não',
  'nao-sei': 'Não sei',
  na: 'Não se aplica',
};

export const PERFIL: readonly PerguntaPerfil[] = [
  { id: 'P1', texto: 'Qual é o segmento da empresa?', opcoes: ['Indústria', 'Construção civil e projetos', 'Comércio', 'Escritório e serviços', 'Outro'] },
  { id: 'P2', texto: 'Quantas pessoas trabalham na empresa?', opcoes: ['1–9', '10–49', '50–99', '100–499', '500 ou mais'] },
  { id: 'P3', texto: 'Quem cuida da TI da empresa?', opcoes: ['Equipe própria', 'Empresa terceirizada', 'Uma pessoa que acumula a função', 'Ninguém'] },
  { id: 'P4', texto: 'Qual é o seu papel na empresa?', opcoes: ['Dono(a) ou sócio(a)', 'Gestor(a)', 'TI', 'Outro'] },
];

/** Opções de P1 que abrem um bloco extra. */
export const P1_INDUSTRIA = 'Indústria';
export const P1_CONSTRUCAO = 'Construção civil e projetos';

/** Seções do guia: âncora em /guia e o nome usado em "Ver no guia: …" (tabela de prioridades do mapa do site). */
export const SECAO_GUIA: Record<SecaoGuia, string> = {
  governanca: 'Governança e LGPD',
  'riscos-e-ativos': 'Riscos e ativos',
  'boas-praticas': 'Boas práticas',
  'sinais-de-ataque': 'Sinais de ataque',
  incidentes: 'Incidentes e LGPD',
  backup: 'Backup e continuidade',
  industria: 'Indústria 4.0',
  obras: 'Projetos e obras',
};

/** Feedback após o resultado (F1 a F3). */
export const FEEDBACK = {
  f1: { texto: 'O resultado foi útil para a sua empresa?', opcoes: [1, 2, 3, 4, 5] as const },
  f2: { texto: 'Pretende adotar alguma das ações recomendadas nos próximos 30 dias?', opcoes: ['Sim', 'Talvez', 'Não'] as const },
  f3: {
    texto: 'Que tema você gostaria de entender melhor?',
    opcoes: ['Golpes e phishing', 'Senhas e acessos', 'Backup', 'LGPD', 'Segurança industrial', 'Outro'] as const,
  },
};

export const AVISO = 'Este diagnóstico é educativo e não substitui uma auditoria de segurança.';

/** Respostas do "Ver exemplo de resultado" (só em desenvolvimento): Indústria, 10–49 pessoas. */
export const EXEMPLO: Readonly<Record<string, string>> = {
  P1: 'Indústria', P2: '10–49', P3: 'Empresa terceirizada', P4: 'Dono(a) ou sócio(a)',
  GV1: 'sim', GV2: 'sim', GV3: 'parcial', ID1: 'parcial', ID2: 'sim',
  PR1: 'sim', PR2: 'nao', PR3: 'parcial', PR4: 'sim', PR5: 'sim', PR6: 'parcial',
  DE1: 'nao', DE2: 'parcial', RS1: 'parcial', RS2: 'sim', RC1: 'nao-sei', RC2: 'parcial',
  TO1: 'nao-sei', TO2: 'nao', TO3: 'na', TO4: 'nao-sei', TO5: 'parcial', TO6: 'nao', TO7: 'parcial',
};
