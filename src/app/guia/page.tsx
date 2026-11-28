/* Guia: sem protótipo. Montada com os componentes e as classes da Home e os textos do mapa do site.
 * As 8 âncoras são as mesmas para onde apontam o resultado do diagnóstico e a página Riscos. */
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import { Button, GlassPanel } from '@/components/escudo';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import doisFatores from '../../../public/ilustracoes/verificacao-duas-etapas.png';
import backupNuvem from '../../../public/ilustracoes/backup-nuvem.png';

export const metadata: Metadata = {
  title: 'Guia',
  openGraph: { title: 'Guia · Escudo 4.0' },
};

const i = (n: number) => ({ '--i': n }) as CSSProperties;

interface SecaoGuia {
  id: string;
  titulo: string;
  porQue: string;
  acoes: string[];
  extra?: ReactNode;
  ligadas: string;
  imagem?: { src: StaticImageData; w: number; h: number };
}

const SECOES: SecaoGuia[] = [
  {
    id: 'governanca',
    titulo: 'Governança e LGPD',
    porQue: 'sem um responsável e regras claras, cada pessoa age do seu jeito e ninguém responde quando algo dá errado.',
    acoes: [
      'Nomeie uma pessoa responsável pela segurança, mesmo que ela acumule outra função.',
      'Escreva regras de 1 a 2 páginas sobre e-mail, senhas, celulares e computadores, e colete a ciência de todos. O checklist da ANPD para pequenas empresas é um bom ponto de partida.',
      'Monte uma planilha dos dados pessoais que a empresa guarda: qual dado, para quê, onde fica, quem acessa e por quanto tempo.',
      'Tenha um encarregado de dados ou, se a empresa for de pequeno porte, ao menos um canal de contato para os titulares.',
      'Peça cláusulas de confidencialidade e segurança aos fornecedores que acessam sistemas ou dados.',
    ],
    ligadas: 'Perguntas ligadas: GV1, GV2, GV3, CC4.',
  },
  {
    id: 'riscos-e-ativos',
    titulo: 'Riscos e ativos',
    porQue: 'equipamento esquecido não recebe atualização e vira porta de entrada.',
    acoes: [
      'Liste computadores, celulares da empresa, servidores, serviços em nuvem e máquinas conectadas, com responsável e data da última atualização.',
      'Marque os 3 a 5 sistemas sem os quais a operação para e priorize backup e acesso restrito para eles.',
      'Revise a lista a cada 6 meses.',
    ],
    ligadas: 'Perguntas ligadas: ID1, ID2, TO4.',
  },
  {
    id: 'boas-praticas',
    titulo: 'Boas práticas: senhas, golpes e acessos',
    porQue: 'muitos incidentes começam com uma senha roubada ou um clique num link falso.',
    acoes: [
      'Um usuário e uma senha para cada pessoa, sem login compartilhado. Use um gerenciador de senhas.',
      'Ligue a verificação em duas etapas: primeiro no e-mail, depois no banco e nos sistemas de gestão.',
      'Converse com a equipe sobre golpes pelo menos uma vez por ano, com exemplos reais: boleto falso, falso suporte técnico, pedido urgente de pagamento. Trinta minutos bastam.',
      'Deixe as atualizações automáticas ligadas e confira todo mês se o antivírus está ativo.',
      'Quando alguém sair da empresa, remova os acessos no mesmo dia: e-mail, sistemas, nuvem, Wi-Fi, chaves e crachás.',
    ],
    extra: (
      <div className="esc-destaque">
        <p><strong>Como reconhecer um golpe:</strong></p>
        <ul className="esc-lista">
          <li>Urgência fora do normal.</li>
          <li>Remetente parecido, mas não igual.</li>
          <li>Pedido de senha, código ou pagamento.</li>
          <li>Link encurtado ou anexo inesperado.</li>
        </ul>
        <p>Na dúvida, confirme por outro canal, ligando para a pessoa.</p>
      </div>
    ),
    ligadas: 'Perguntas ligadas: PR1 a PR5.',
    imagem: { src: doisFatores, w: 702, h: 392 },
  },
  {
    id: 'sinais-de-ataque',
    titulo: 'Sinais de ataque',
    porQue: 'um invasor pode ficar semanas na rede sem ser notado, e perceber cedo reduz o estrago.',
    acoes: [
      'Defina quem recebe os alertas de antivírus, e-mail e login suspeito, e reserve 15 minutos por semana para olhar.',
      'Divulgue um contato único para avisar de algo estranho e deixe claro que avisar rápido nunca gera punição.',
      'Fique atento a: computador lento de repente, arquivos com nomes ou extensões estranhas, senhas que pararam de funcionar, e-mails enviados que ninguém mandou.',
    ],
    ligadas: 'Perguntas ligadas: DE1, DE2.',
  },
  {
    id: 'incidentes',
    titulo: 'Incidentes e LGPD',
    porQue: 'no dia do ataque, decidir no improviso aumenta o estrago e o tempo parado.',
    acoes: [
      'Escreva um plano de uma página: quem chamar (TI, banco, seguradora, advogado), o que desconectar da rede e quem decide.',
      'Primeiros passos: desconecte da rede (cabo e Wi-Fi) o equipamento afetado, avise o responsável, não pague resgate sem orientação e anote o que aconteceu e quando.',
      'Se houver dados pessoais envolvidos e risco ou dano relevante, comunique a ANPD e as pessoas afetadas em até 3 dias úteis (o dobro para pequeno porte). Deixe o link do formulário da ANPD salvo no plano.',
      'Depois, revise o que aconteceu para não repetir.',
    ],
    ligadas: 'Perguntas ligadas: RS1, RS2.',
  },
  {
    id: 'backup',
    titulo: 'Backup e continuidade',
    porQue: 'contra ransomware e disco queimado, só uma cópia recente e testada salva o trabalho.',
    acoes: [
      'Siga a regra 3-2-1: 3 cópias, em 2 tipos de mídia, 1 fora da empresa ou desconectada da rede.',
      'Automatize: backup que depende de alguém lembrar acaba falhando.',
      'A cada 6 meses, restaure uma pasta e um sistema de teste e anote quanto tempo levou.',
      'Defina a ordem de retorno dos sistemas e um jeito manual de trabalhar enquanto isso.',
    ],
    ligadas: 'Perguntas ligadas: PR6, RC1, RC2.',
    imagem: { src: backupNuvem, w: 692, h: 427 },
  },
  {
    id: 'industria',
    titulo: 'Segurança na Indústria 4.0',
    porQue: 'máquinas conectadas trazem riscos que o antivírus do escritório não cobre.',
    acoes: [
      'Separe a rede das máquinas da rede do escritório (firewall ou VLAN) e libere só a comunicação necessária.',
      'Troque a senha de fábrica de CLPs, IHMs, câmeras, roteadores e sensores.',
      'Libere o acesso remoto de fornecedores só quando necessário, com login individual e registro, e desligue depois.',
      'Isole da rede os computadores com sistema sem suporte que não podem ser trocados.',
      'Controle pendrives e notebooks externos nas máquinas; passe os arquivos antes por um computador com antivírus.',
      'Guarde cópias dos programas das máquinas (lógica dos CLPs, receitas, parâmetros) fora delas.',
      'Treine o modo manual das linhas críticas.',
    ],
    ligadas: 'Perguntas ligadas: TO1 a TO7. Referência: norma IEC 62443.',
  },
  {
    id: 'obras',
    titulo: 'Segurança em projetos e obras',
    porQue: 'projetos e dados da obra circulam entre muita gente: escritório, cliente, parceiros e canteiro.',
    acoes: [
      'Centralize os arquivos de projeto (BIM, CAD, memoriais) num servidor ou numa nuvem com permissão por pasta e histórico de versões.',
      'Compartilhe por link com senha ou validade, não por anexo ou link aberto, e revogue o acesso quando o trabalho acabar.',
      'Inclua drones, câmeras, estações totais e tablets de campo na lista de equipamentos e troque as senhas padrão.',
      'Trate documentos, fotos e biometria dos trabalhadores como dados pessoais: acesso restrito, prazo de descarte e aviso sobre o uso. Biometria é dado sensível pela LGPD.',
    ],
    ligadas: 'Perguntas ligadas: CC1 a CC4.',
  },
];

function Painel({ s }: { s: SecaoGuia }) {
  return (
    <GlassPanel padding="lg">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <ul className="esc-lista">
          {s.acoes.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        {s.extra}
        <p className="esc-small">{s.ligadas}</p>
      </div>
    </GlassPanel>
  );
}

export default function Guia() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">

        {/* Abertura */}
        <Secao className="esc-sec" id="abertura" sec="abertura" aria-labelledby="t-guia">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '50%', left: '70%', transform: 'translate(-50%, -50%)' }}></div>
          <div className="esc-head">
            <p className="esc-overline esc-reveal" style={i(0)}>GUIA</p>
            <h1 className="esc-display esc-reveal" id="t-guia" style={i(1)}>O que fazer, área por área</h1>
            <p className="esc-lead esc-reveal" style={i(2)}>Ações práticas, a maioria sem custo, organizadas nas mesmas áreas do diagnóstico. Se você já fez o teste, o resultado traz links direto para as seções que mais importam para a sua empresa.</p>
          </div>
        </Secao>

        {SECOES.map((s, n) => (
          <Secao key={s.id} className="esc-sec" id={s.id} sec={s.id} aria-labelledby={'t-' + s.id}>
            <div
              className={'esc-glow ' + (n % 2 ? 'esc-glow--2' : 'esc-glow--1')}
              aria-hidden="true"
              style={{ width: '480px', height: '480px', top: '50%', ...(n % 2 ? { left: '-6%' } : { right: '-4%' }) }}
            ></div>
            <div className="esc-head">
              <h2 className="esc-h1 esc-reveal" id={'t-' + s.id} style={i(0)}>{s.titulo}</h2>
              <p className="esc-por-que esc-reveal" style={i(1)}><strong>Por que importa:</strong> {s.porQue}</p>
            </div>
            {s.imagem ? (
              <div className="esc-diag">
                <div className="esc-diag__art esc-reveal" style={i(2)}>
                  <Image className="esc-illus" src={s.imagem.src} width={s.imagem.w} height={s.imagem.h} alt="" style={{ maxWidth: s.imagem.w + 'px' }} />
                </div>
                <div className="esc-diag__panel esc-reveal" style={i(3)}>
                  <Painel s={s} />
                </div>
              </div>
            ) : (
              <div className="esc-reveal" style={i(2)}>
                <Painel s={s} />
              </div>
            )}
          </Secao>
        ))}

        {/* Fim da página */}
        <Secao className="esc-sec" id="fim" sec="fim" aria-labelledby="t-fim">
          <div className="esc-reveal" style={i(0)}>
            <GlassPanel padding="lg">
              <div className="esc-band__text">
                <h2 className="esc-h2" id="t-fim">Quer saber por onde a sua empresa deve começar?</h2>
                <div className="esc-row" style={{ marginTop: '8px' }}>
                  <Button variant="primary" size="lg" href="/diagnostico" iconAfter="arrowRight">Fazer o diagnóstico</Button>
                  <Button variant="secondary" size="lg" href="/cartilha">Baixar a cartilha (PDF)</Button>
                </div>
              </div>
            </GlassPanel>
          </div>
        </Secao>

      </main>
      <Rodape />
    </Revelacao>
  );
}
