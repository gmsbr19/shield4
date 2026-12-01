/* Privacidade: sem protótipo. Montada com as classes da Home.
 * Descreve o que o código faz (src/components/diagnostico/Diagnostico.tsx, src/lib/diagnostico/envio.ts,
 * google-sheets/Codigo.gs): ao mudar o que é enviado ou guardado, mude este texto junto. */
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import { EMAIL, GITHUB, GITHUB_ROTULO } from '@/content/site';

export const metadata: Metadata = {
  title: 'Privacidade',
  openGraph: { title: 'Privacidade · Shield 4.0' },
};

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const ATUALIZACAO = '1º de dezembro de 2026';

const BLOCOS: [string, ReactNode][] = [
  ['O diagnóstico roda no seu navegador', 'As perguntas, o cálculo da nota e o relatório em PDF acontecem no seu próprio navegador. As respostas ficam guardadas só nesta aba e somem ao fechá-la ou ao clicar em "Refazer o diagnóstico". Nada é enviado enquanto você responde nem ao ver o resultado.'],
  ['O que é enviado, e só se você escolher', 'Há três envios, todos opcionais e feitos só quando você clica no botão de cada um. "Enviar respostas anônimas", no resultado do diagnóstico: o perfil da empresa (segmento, porte, quem cuida da TI e o seu papel) e as respostas, sem nome, e-mail ou qualquer dado que identifique a empresa. "Enviar", no feedback do diagnóstico: as três respostas do feedback e, só se você marcar a autorização, o nome da empresa. "Enviar avaliação", na cartilha: as notas, a resposta sobre repassar o material, o comentário e, só se você marcar a autorização, nome, cargo e empresa.'],
  ['Guardados separados', 'As respostas do diagnóstico, o feedback e as avaliações da cartilha ficam em abas separadas, e cada envio recebe um código aleatório próprio. Nada liga um feedback ou uma avaliação às respostas de um diagnóstico.'],
  ['Nomes autorizados', 'Nome, cargo e empresa, quando autorizados, aparecem só na lista de avaliadores do relatório acadêmico, nunca junto de respostas, notas ou resultados do diagnóstico.'],
  ['O que não guardamos', 'Endereço IP, localização, identificadores do navegador, e-mail ou o nome de quem respondeu o diagnóstico. Ao receber um envio, o servidor do site não lê o IP nem os dados do navegador. O site não usa cookies.'],
  ['Onde ficam', 'Numa planilha do Google, acessível só ao grupo do projeto. O site grava nela pelo servidor, com uma chave secreta; o seu navegador nunca fala direto com a planilha.'],
  ['Para quê', 'Estatísticas do projeto de extensão, como a nota média por área e as lacunas mais comuns, e a avaliação do próprio projeto e da cartilha. No relatório acadêmico, os resultados aparecem somados, sem identificar empresas.'],
  ['Por quanto tempo', 'Até o fim da avaliação do projeto, em 31 de dezembro de 2026. Depois, mantemos só os números somados.'],
  ['Medição de visitas', 'Usamos a Vercel Web Analytics, que conta visitas sem cookies e sem identificar você.'],
  ['Código aberto', <>O código do site é público. Qualquer pessoa pode conferir o que é enviado e o que é guardado em <a className="esc-inline" href={GITHUB}>{GITHUB_ROTULO}</a>.</>],
  ['Seus direitos', <>A LGPD garante, entre outros, os direitos de confirmar se tratamos seus dados, acessá-los, corrigi-los e pedir a eliminação (art. 18). Como as respostas são anônimas, só conseguimos localizar os envios que trazem nome ou empresa. Para qualquer pedido: <a className="esc-inline" href={'mailto:' + EMAIL}>{EMAIL}</a>.</>],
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
            <p className="esc-lead esc-reveal" style={i(1)}>Este site fala de proteção de dados, então começamos pelos nossos. O diagnóstico roda no seu navegador e só envia algo se você escolher, sempre sem identificar a empresa. Não há cadastro nem pedido de nome ou e-mail.</p>
          </div>
          <div className="esc-texto">
            {BLOCOS.map(([titulo, texto], n) => (
              <section key={titulo} className="esc-reveal" style={i(n + 2)} aria-labelledby={'p-' + n}>
                <h2 className="esc-h3" id={'p-' + n}>{titulo}</h2>
                <p className="esc-body">{texto}</p>
              </section>
            ))}
            <p className="esc-small esc-reveal" style={i(BLOCOS.length + 2)}>Última atualização: {ATUALIZACAO}.</p>
          </div>
        </Secao>
      </main>
      <Rodape />
    </Revelacao>
  );
}
