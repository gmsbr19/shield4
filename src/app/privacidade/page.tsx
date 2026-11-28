/* Privacidade: sem protótipo. Montada com as classes da Home e os textos do mapa do site.
 * Os trechos entre colchetes ainda faltam definir e ficam visíveis assim. */
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';

export const metadata: Metadata = {
  title: 'Privacidade',
  openGraph: { title: 'Privacidade · Escudo 4.0' },
};

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const BLOCOS: [string, string][] = [
  ['O que guardamos', 'As respostas do perfil (segmento, porte, quem cuida da TI e o seu papel na empresa), as respostas e as notas do diagnóstico e as respostas do feedback. O nome da empresa, só se você marcar a autorização.'],
  ['O que não guardamos', 'O nome de quem respondeu, e-mail, endereço IP, localização ou identificadores do navegador. O relatório em PDF é gerado no seu próprio navegador.'],
  ['Para quê', 'Estatísticas do projeto de extensão, como a nota média por área e as lacunas mais comuns, e a avaliação do próprio projeto. No relatório acadêmico, os resultados aparecem somados, sem identificar empresas, exceto as que autorizarem.'],
  ['Por quanto tempo', 'Até o fim da avaliação do projeto, em [DATA]. Depois, mantemos só os números somados.'],
  ['Medição de visitas', 'Usamos [FERRAMENTA], que conta visitas sem cookies e sem identificar você.'],
  ['Seus direitos', 'A LGPD garante, entre outros, os direitos de confirmar se tratamos seus dados, acessá-los, corrigi-los e pedir a eliminação (art. 18). Como as respostas são anônimas, só conseguimos localizar as que trazem o nome da empresa. Para qualquer pedido: [E-MAIL DO PROJETO].'],
  ['Responsáveis', 'Os estudantes do projeto, com orientação do professor Álvaro Martins, na UNIP.'],
];

export default function Privacidade() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">
        <Secao className="esc-sec" id="politica" sec="politica" aria-labelledby="t-privacidade">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '20%', left: '70%', transform: 'translate(-50%, -50%)' }}></div>
          <div className="esc-head">
            <h1 className="esc-display esc-reveal" id="t-privacidade" style={i(0)}>Política de privacidade</h1>
            <p className="esc-lead esc-reveal" style={i(1)}>Este site fala de proteção de dados, então começamos pelos nossos. O diagnóstico é anônimo: você não precisa se cadastrar nem informar nome ou e-mail.</p>
          </div>
          <div className="esc-texto">
            {BLOCOS.map(([titulo, texto], n) => (
              <section key={titulo} className="esc-reveal" style={i(n + 2)} aria-labelledby={'p-' + n}>
                <h2 className="esc-h3" id={'p-' + n}>{titulo}</h2>
                <p className="esc-body">{texto}</p>
              </section>
            ))}
            <p className="esc-small esc-reveal" style={i(BLOCOS.length + 2)}>Última atualização: [DATA].</p>
          </div>
        </Secao>
      </main>
      <Rodape />
    </Revelacao>
  );
}
