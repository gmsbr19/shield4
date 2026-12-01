/* Cartilha: sem protótipo. Montada com os componentes e as classes da Home e os textos do mapa do site.
 * Abaixo do conteúdo, a avaliação (#avaliar, o link do e-mail aos gestores aponta para cá).
 * O PDF fica em public/; o atributo download (passado por spread, fora da tipagem do Button) baixa o arquivo com nome legível. */
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { AvaliacaoCartilha } from '@/components/AvaliacaoCartilha';
import { Button, GlassPanel } from '@/components/escudo';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import cartilha from '../../../public/ilustracoes/cartilha-pessoa-notebook.png';

export const metadata: Metadata = {
  title: 'Cartilha',
  openGraph: { title: 'Cartilha · Shield 4.0' },
};

const PDF = '/shield-4-0-cartilha-seguranca-digital.pdf';

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const CONTEUDO = [
  'Como reconhecer um golpe',
  'Senhas e verificação em duas etapas',
  'Backup que funciona',
  'Cuidados com as máquinas conectadas',
  'O que fazer se algo der errado',
  'LGPD em uma página',
];

export default function Cartilha() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">
        <Secao className="esc-sec" id="cartilha" sec="cartilha" aria-labelledby="t-cartilha">
          <div className="esc-hero">
            <div className="esc-hero__text">
              <p className="esc-overline esc-reveal" style={i(0)}>CARTILHA</p>
              <h1 className="esc-display esc-reveal" id="t-cartilha" style={i(1)}>Cartilha de segurança digital</h1>
              <p className="esc-lead esc-reveal" style={i(2)}>Um resumo em PDF dos cuidados mais importantes, para imprimir, colar no mural ou mandar no grupo da equipe.</p>
            </div>
            <div className="esc-hero__art esc-reveal" style={{ ...i(2), position: 'relative' }}>
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
              <Image className="esc-illus" src={cartilha} width={713} height={342} alt="" style={{ maxWidth: '713px' }} priority />
            </div>
          </div>
        </Secao>

        <Secao className="esc-sec" id="conteudo-da-cartilha" sec="conteudo" aria-labelledby="t-dentro">
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '480px', height: '480px', top: '40%', left: '8%' }}></div>
          <div className="esc-reveal" style={i(0)}>
            <GlassPanel padding="lg">
              <div className="esc-band__text">
                <h2 className="esc-h2" id="t-dentro">O que tem dentro</h2>
                <ul className="esc-lista">
                  {CONTEUDO.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="esc-panel-foot">
                <Button variant="primary" size="lg" href={PDF} {...{ download: 'Shield 4.0 - Cartilha de segurança digital.pdf' }}>Baixar a cartilha (PDF, 4,2 MB)</Button>
                <p className="esc-small">Pode imprimir e compartilhar à vontade, citando o projeto.</p>
              </div>
            </GlassPanel>
          </div>
        </Secao>

        <Secao className="esc-sec" id="avaliar" sec="avaliar" aria-label="Avaliação da cartilha">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '480px', height: '480px', top: '50%', right: '-4%' }}></div>
          <div className="esc-reveal" style={i(0)}>
            <AvaliacaoCartilha />
          </div>
        </Secao>
      </main>
      <Rodape />
    </Revelacao>
  );
}
