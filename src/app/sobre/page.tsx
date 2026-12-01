/* Sobre: sem protótipo. Montada com os componentes e as classes da Home e os textos do mapa do site.
 * As fontes (/sobre#fontes) são a lista da seção "Fontes" do mapa do site. */
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { GlassPanel } from '@/components/escudo';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import { EMAIL, GITHUB, GITHUB_ROTULO } from '@/content/site';

export const metadata: Metadata = {
  title: 'Sobre',
  openGraph: { title: 'Sobre · Shield 4.0' },
};

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const ETAPAS = [
  'Pesquisa em artigos, publicações e materiais oficiais (LGPD, ANPD, NIST, CERT.br).',
  'Conteúdo em linguagem simples, neste site e numa cartilha em PDF.',
  'Diagnóstico aplicado com empresas parceiras, respondido por gestores.',
  'Resultados reunidos no relatório final do projeto.',
];

// [texto, link, complemento]. O banco de perguntas fica sem link: o endereço é de um documento interno do grupo.
const FONTES: [string, string | null, string?][] = [
  ['Banco de perguntas do diagnóstico', null, ' (perguntas, opções, pesos, faixas e ações)'],
  ['IEEE Spectrum: The Real Story of Stuxnet', 'https://spectrum.ieee.org/the-real-story-of-stuxnet'],
  ['Microsoft News: Hackers hit Norsk Hydro with ransomware', 'https://news.microsoft.com/en-my/2019/12/17/hackers-hit-norsk-hydro-with-ransomware-the-company-responded-with-transparency/'],
  ['NPR: JBS paid an $11 million ransom to cyberattackers', 'https://www.npr.org/2021/06/09/1004964822/jbs-paid-an-11-million-ransom-to-cyberattackers'],
  ['Lei nº 13.709/2018 (LGPD)', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'],
  ['Resolução CD/ANPD nº 15/2024, comunicação de incidentes', 'https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024'],
  ['ANPD: Guia de segurança da informação para agentes de tratamento de pequeno porte', 'https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-vf.pdf/@@display-file/file'],
  ['NIST CSF 2.0: guia de início rápido para pequenas empresas', 'https://doi.org/10.6028/NIST.SP.1300.por'],
  ['CERT.br: Cartilha de Segurança para Internet', 'https://cartilha.cert.br/'],
  ['IEC 62443: série de normas de segurança para automação industrial (sem link público)', null],
];

export default function Sobre() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">

        <Secao className="esc-sec" id="abertura" sec="abertura" aria-labelledby="t-sobre">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '50%', left: '70%', transform: 'translate(-50%, -50%)' }}></div>
          <div className="esc-head">
            <p className="esc-overline esc-reveal" style={i(0)}>SOBRE</p>
            <h1 className="esc-display esc-reveal" id="t-sobre" style={i(1)}>Um projeto de extensão da UNIP</h1>
            <p className="esc-lead esc-reveal" style={i(2)}>O Shield 4.0 faz parte do projeto de extensão &quot;Segurança digital e proteção de dados: desafios da engenharia na era da Indústria 4.0&quot;, dos cursos de Engenharia Civil e Engenharia Mecânica da Universidade Paulista. O objetivo é levar conhecimento sobre segurança digital e proteção de dados a estudantes, profissionais e empresas, de forma clara e prática.</p>
          </div>
        </Secao>

        <Secao className="esc-sec" id="quem-somos" sec="quem" aria-labelledby="t-quem">
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '480px', height: '480px', top: '50%', left: '-6%' }}></div>
          <div className="esc-duas">
            <div className="esc-reveal" style={i(0)}>
              <GlassPanel padding="lg" style={{ height: '100%' }}>
                <div className="esc-bloco">
                  <h2 className="esc-h2" id="t-quem">Quem somos</h2>
                  <p className="esc-body" style={{ color: 'var(--ink)' }}>Amanda Anselmo de Sousa · Rafaella Souza da Silva · Thiago Portela Gomes.</p>
                  <p className="esc-body">Orientação: professor Álvaro Martins.</p>
                </div>
              </GlassPanel>
            </div>
            <div className="esc-reveal" style={i(1)}>
              <GlassPanel padding="lg" style={{ height: '100%' }}>
                <div className="esc-bloco">
                  <h2 className="esc-label">Contato</h2>
                  <p className="esc-body" style={{ color: 'var(--ink)' }}><a className="esc-inline" href={'mailto:' + EMAIL}>{EMAIL}</a></p>
                  <h2 className="esc-label">Código aberto</h2>
                  <p className="esc-body">O código do site é público. Lá dá para conferir o que o diagnóstico envia e o que é guardado: <a className="esc-inline" href={GITHUB}>{GITHUB_ROTULO}</a>.</p>
                </div>
              </GlassPanel>
            </div>
          </div>
        </Secao>

        <Secao className="esc-sec" id="como-foi-feito" sec="como" aria-labelledby="t-como">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', right: '-4%' }}></div>
          <div className="esc-head">
            <h2 className="esc-h1 esc-reveal" id="t-como" style={i(0)}>Como o projeto foi feito</h2>
          </div>
          <div className="esc-reveal" style={i(1)}>
            <GlassPanel padding="lg">
              <ol className="esc-steps">
                {ETAPAS.map((e, n) => (
                  <li key={e} className="esc-step">
                    <span className="esc-step__num" aria-hidden="true">{n + 1}</span>
                    <div className="esc-step__text">
                      <p className="esc-body" style={{ color: 'var(--ink)' }}>{e}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </GlassPanel>
          </div>
        </Secao>

        <Secao className="esc-sec" id="fontes" sec="fontes" aria-labelledby="t-fontes">
          <div className="esc-head">
            <h2 className="esc-h1 esc-reveal" id="t-fontes" style={i(0)}>Fontes</h2>
            <p className="esc-small esc-reveal" style={i(1)}>Acesso em 28 nov. 2026.</p>
          </div>
          <div className="esc-reveal" style={i(2)}>
            <GlassPanel padding="lg">
              <ul className="esc-fontes">
                {FONTES.map(([texto, link, resto]) => (
                  <li key={texto}>
                    {link ? <a className="esc-inline" href={link}>{texto}</a> : texto}
                    {resto}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </div>
        </Secao>

      </main>
      <Rodape />
    </Revelacao>
  );
}
