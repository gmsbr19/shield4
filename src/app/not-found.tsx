/* Página não encontrada (404): texto e botões de "Elementos comuns" do mapa do site. */
import type { Metadata } from 'next';
import { Button } from '@/components/escudo';
import { Rodape } from '@/components/Rodape';

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false },
};

export default function NaoEncontrada() {
  return (
    <>
      <main className="esc-main" id="conteudo">
        <section className="esc-sec" aria-labelledby="t-404">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
          <div className="esc-head">
            <h1 className="esc-h1" id="t-404">Esta página não existe ou mudou de endereço.</h1>
          </div>
          <div className="esc-row">
            <Button variant="primary" size="lg" href="/">Voltar ao início</Button>
            <Button variant="secondary" size="lg" href="/diagnostico" iconAfter="arrowRight">Fazer o diagnóstico</Button>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}
