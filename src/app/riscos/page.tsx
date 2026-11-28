/* Riscos: sem protótipo. Montada com os componentes e as classes da Home e os textos do mapa do site. */
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, GlassPanel } from '@/components/escudo';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import phishing from '../../../public/ilustracoes/ameaca-phishing.png';

export const metadata: Metadata = {
  title: 'Riscos',
  openGraph: { title: 'Riscos · Escudo 4.0' },
};

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const GLOSSARIO = [
  ['CLP (controlador lógico programável)', 'o computador industrial que comanda uma máquina.'],
  ['IHM (interface homem-máquina)', 'a tela em que o operador acompanha e ajusta a máquina.'],
  ['SCADA ou supervisório', 'o sistema que monitora a planta inteira.'],
  ['IoT industrial', 'sensores e equipamentos ligados à rede.'],
  ['BIM', 'o modelo digital de uma obra, com os dados do projeto.'],
];

const AMEACAS = [
  {
    titulo: 'Phishing',
    texto: 'Mensagem falsa que imita banco, fornecedor ou colega para roubar senhas ou instalar um programa malicioso. Sinais de alerta: urgência, link encurtado, anexo inesperado.',
    guia: ['boas-praticas', 'Boas práticas'],
  },
  {
    titulo: 'Engenharia social',
    texto: 'Manipular pessoas, não máquinas. O falso técnico que pede acesso remoto, o "diretor" que pede uma transferência urgente.',
    guia: ['boas-praticas', 'Boas práticas'],
  },
  {
    titulo: 'Ransomware',
    texto: 'Programa que trava arquivos e sistemas e pede resgate para liberá-los. Sem backup testado, a empresa fica refém.',
    guia: ['backup', 'Backup e continuidade'],
  },
  {
    titulo: 'Acesso não autorizado',
    texto: 'Entrada por senha fraca, pela senha de fábrica de um equipamento ou por um acesso remoto esquecido ligado.',
    guia: ['industria', 'Indústria 4.0'],
  },
  {
    titulo: 'Mídia removível',
    texto: 'Um pendrive ou o notebook de um terceiro ligado numa máquina pode levar um vírus até uma rede que nem tem internet.',
    guia: ['industria', 'Indústria 4.0'],
  },
];

const CASOS = [
  {
    titulo: 'Stuxnet, Irã, descoberto em 2010',
    texto: 'Um worm (programa que se espalha sozinho) circulou por redes industriais, inclusive sem internet, levado em pendrives. Ele procurava o software Siemens Step7 e alterava os CLPs que comandavam as centrífugas da usina de Natanz; cerca de 1.000 centrífugas foram destruídas.',
    licao: 'Lição: rede isolada não é rede protegida, e o que se conecta às máquinas precisa de controle.',
    fonte: ['IEEE Spectrum', 'https://spectrum.ieee.org/the-real-story-of-stuxnet'],
  },
  {
    titulo: 'Norsk Hydro, Noruega, 2019',
    texto: 'Uma das maiores produtoras de alumínio do mundo teve os sistemas travados por ransomware. O ataque começou meses antes, com um e-mail infectado aberto por um funcionário. Fábricas pararam ou passaram a operar no manual, e a equipe trabalhou com papel e caneta nos primeiros dias. A empresa não pagou o resgate, recuperou os dados a partir de backups e teve um prejuízo de cerca de US$ 71 milhões.',
    licao: 'Lição: backup confiável e plano de resposta fazem diferença.',
    fonte: ['Microsoft News', 'https://news.microsoft.com/en-my/2019/12/17/hackers-hit-norsk-hydro-with-ransomware-the-company-responded-with-transparency/'],
  },
  {
    titulo: 'JBS, 2021',
    texto: 'A maior processadora de carnes do mundo, com sede no Brasil, teve servidores nos Estados Unidos e na Austrália atacados por ransomware, atribuído pelo FBI ao grupo REvil. A empresa pagou o equivalente a US$ 11 milhões para evitar mais riscos aos clientes.',
    licao: 'Lição: o custo de parar a produção pressiona até as maiores empresas.',
    fonte: ['NPR', 'https://www.npr.org/2021/06/09/1004964822/jbs-paid-an-11-million-ransom-to-cyberattackers'],
  },
];

export default function Riscos() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">

        {/* 1. Abertura */}
        <Secao className="esc-sec" id="abertura" sec="abertura" aria-labelledby="t-riscos">
          <div className="esc-hero">
            <div className="esc-hero__text">
              <p className="esc-overline esc-reveal" style={i(0)}>RISCOS</p>
              <h1 className="esc-display esc-reveal" id="t-riscos" style={i(1)}>Os riscos de uma operação conectada</h1>
              <p className="esc-lead esc-reveal" style={i(2)}>Conectar máquinas, sistemas e pessoas aumenta a produtividade. Também cria caminhos novos para quem quer roubar dados, pedir resgate ou parar a produção. Entender esses caminhos é o primeiro passo para fechá-los.</p>
            </div>
            <div className="esc-hero__art esc-reveal" style={{ ...i(2), position: 'relative' }}>
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
              <Image className="esc-illus" src={phishing} width={631} height={445} alt="" style={{ maxWidth: '631px' }} priority />
            </div>
          </div>
        </Secao>

        {/* 2. Escritório e chão de fábrica */}
        <Secao className="esc-sec" id="ti-e-to" sec="tito" aria-labelledby="t-tito">
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '520px', height: '520px', top: '55%', left: '-6%' }}></div>
          <div className="esc-head">
            <h2 className="esc-h1 esc-reveal" id="t-tito" style={i(0)}>Escritório e chão de fábrica agora estão na mesma rede</h2>
            <p className="esc-lead esc-reveal" style={i(1)}>TI (tecnologia da informação) é o mundo do escritório: e-mail, planilhas, sistema de gestão. TO (tecnologia de operação) é o chão de fábrica: as máquinas e os sistemas que as controlam. Na Indústria 4.0, as duas se conectam para trocar dados de produção em tempo real. O ganho é grande, mas um problema que nasce na TI pode chegar à TO.</p>
          </div>
          <div className="esc-reveal" style={i(2)}>
            <GlassPanel padding="lg">
              <h3 className="esc-label" style={{ marginBottom: '16px' }}>Glossário</h3>
              <dl className="esc-glossario">
                {GLOSSARIO.map(([termo, def]) => (
                  <div key={termo}>
                    <dt>{termo}</dt>
                    <dd>{def}</dd>
                  </div>
                ))}
              </dl>
            </GlassPanel>
          </div>
        </Secao>

        {/* 3. As ameaças mais comuns */}
        <Secao className="esc-sec" id="ameacas" sec="ameacas" aria-labelledby="t-ameacas">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '480px', height: '480px', top: '40%', right: '-4%' }}></div>
          <div className="esc-head">
            <h2 className="esc-h1 esc-reveal" id="t-ameacas" style={i(0)}>Cinco portas de entrada</h2>
          </div>
          <ul className="esc-cards esc-cards--3">
            {AMEACAS.map((a, n) => (
              <li key={a.titulo} className="esc-reveal" style={i(n + 1)}>
                <GlassPanel as="article" padding="md">
                  <h3 className="esc-h3">{a.titulo}</h3>
                  <p className="esc-body">{a.texto}</p>
                  <div className="esc-card__foot">
                    <Button variant="ghost" href={'/guia#' + a.guia[0]} iconAfter="arrowRight" aria-label={'Ver no guia: ' + a.guia[1]}>Ver no guia</Button>
                  </div>
                </GlassPanel>
              </li>
            ))}
          </ul>
        </Secao>

        {/* 4. Casos reais */}
        <Secao className="esc-sec" id="casos" sec="casos" aria-labelledby="t-casos">
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '30%' }}></div>
          <div className="esc-head">
            <h2 className="esc-h1 esc-reveal" id="t-casos" style={i(0)}>Quando acontece de verdade</h2>
          </div>
          <ul className="esc-cards esc-cards--3">
            {CASOS.map((c, n) => (
              <li key={c.titulo} className="esc-reveal" style={i(n + 1)}>
                <GlassPanel as="article" padding="md">
                  <h3 className="esc-h3">{c.titulo}</h3>
                  <p className="esc-body">{c.texto}</p>
                  <p className="esc-body" style={{ color: 'var(--ink)' }}>{c.licao}</p>
                  <p className="esc-fonte" style={{ marginTop: 'auto' }}>Fonte: <a className="esc-inline" href={c.fonte[1]}>{c.fonte[0]}</a></p>
                </GlassPanel>
              </li>
            ))}
          </ul>
        </Secao>

        {/* 5. LGPD */}
        <Secao className="esc-sec" id="lgpd" sec="lgpd" aria-labelledby="t-lgpd">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', right: '4%', transform: 'translateY(-50%)' }}></div>
          <div className="esc-reveal" style={i(0)}>
            <GlassPanel padding="lg">
              <div className="esc-head">
                <h2 className="esc-h1" id="t-lgpd">E a LGPD com isso?</h2>
                <p className="esc-body">A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) vale para toda empresa que guarda dados de pessoas: clientes, funcionários, fornecedores. Na indústria e na obra isso inclui ponto biométrico, exames admissionais, imagens de câmeras e cadastros no sistema de gestão. A lei exige medidas de segurança para proteger esses dados.</p>
                <p className="esc-destaque" style={{ marginTop: '8px' }}>Se um incidente puder causar risco ou dano relevante às pessoas, a empresa precisa comunicar a ANPD e os titulares em até 3 dias úteis a partir do momento em que soube. Para empresas de pequeno porte, o prazo é o dobro.</p>
              </div>
              <div className="esc-card__foot" style={{ marginTop: '16px' }}>
                <Button variant="ghost" href="/guia#incidentes" iconAfter="arrowRight" aria-label="Ver no guia: Incidentes e LGPD">Ver no guia</Button>
              </div>
            </GlassPanel>
          </div>
        </Secao>

        {/* Chamada final */}
        <Secao className="esc-sec" id="chamada" sec="chamada" aria-labelledby="t-chamada">
          <div className="esc-about">
            <h2 className="esc-h1 esc-reveal" id="t-chamada" style={i(0)}>Como está a sua empresa?</h2>
            <p className="esc-lead esc-reveal" style={i(1)}>Em 5 minutos, o diagnóstico mostra onde estão as lacunas e por onde começar.</p>
            <div className="esc-reveal" style={i(2)}>
              <Button variant="primary" size="lg" href="/diagnostico" iconAfter="arrowRight">Fazer o diagnóstico</Button>
            </div>
          </div>
        </Secao>

      </main>
      <Rodape />
    </Revelacao>
  );
}
