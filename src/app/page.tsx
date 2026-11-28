/* Home: conversão mecânica de referencias/prototipo-home/project/Main.dc.html. */
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Button, GlassPanel } from '@/components/escudo';
import { Revelacao, Secao } from '@/components/Revelar';
import { Rodape } from '@/components/Rodape';
import hero from '../../public/ilustracoes/hero-pessoa-escudo.png';
import diagnostico from '../../public/ilustracoes/diagnostico-formulario.png';
import cartilha from '../../public/ilustracoes/cartilha-pessoa-notebook.png';

export default function Home() {
  return (
    <Revelacao>
      <main className="esc-main" id="conteudo">

        {/* 1. Abertura */}
        <Secao className="esc-sec" id="inicio" sec="hero" aria-labelledby="t-abertura">
          <div className="esc-hero">
            <div className="esc-hero__text">
              <p className="esc-overline esc-reveal" style={{ '--i': 0 } as CSSProperties}>SEGURANÇA DIGITAL NA INDÚSTRIA 4.0</p>
              <h1 className="esc-display-xl esc-reveal" id="t-abertura" style={{ '--i': 1 } as CSSProperties}>Máquinas conectadas, riscos conectados.</h1>
              <p className="esc-lead esc-reveal" style={{ '--i': 2 } as CSSProperties}>Na Indústria 4.0, máquinas, sensores e sistemas trocam dados o tempo todo. Isso traz eficiência e também abre novas portas para golpes e ataques. Aqui você entende esses riscos e descobre, em 5 minutos, onde a sua empresa precisa de atenção.</p>
              <div className="esc-reveal" style={{ '--i': 3, display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' } as CSSProperties}>
                <div className="esc-row">
                  <Button variant="primary" size="lg" href="/diagnostico" iconAfter="arrowRight">Fazer o diagnóstico</Button>
                  <Button variant="secondary" size="lg" href="/riscos">Entender os riscos</Button>
                </div>
                <p className="esc-hero__note">Gratuito, anônimo e sem cadastro.</p>
              </div>
            </div>
            <div className="esc-hero__art esc-reveal" style={{ '--i': 2, position: 'relative' } as CSSProperties}>
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
              <Image className="esc-illus" src={hero} width={691} height={408} alt="" style={{ maxWidth: '691px' }} priority />
            </div>
          </div>
        </Secao>

        {/* 2. O que muda */}
        <Secao className="esc-sec" id="o-que-muda" sec="muda" aria-labelledby="t-muda">
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '520px', height: '520px', top: '55%', left: '-6%' }}></div>
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '460px', height: '460px', top: '40%', right: '-4%' }}></div>
          <div className="esc-head">
            <p className="esc-overline esc-reveal" style={{ '--i': 0 } as CSSProperties}>INDÚSTRIA 4.0</p>
            <h2 className="esc-h1 esc-reveal" id="t-muda" style={{ '--i': 1 } as CSSProperties}>O que muda quando tudo está conectado</h2>
          </div>
          <ul className="esc-cards esc-cards--3">
            <li className="esc-reveal" style={{ '--i': 2 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <h3 className="esc-h3">A fábrica entrou na rede</h3>
                <p className="esc-body">Máquinas que antes funcionavam isoladas agora conversam com o escritório, com a nuvem e com fornecedores. Cada conexão nova é uma porta que precisa de chave.</p>
              </GlassPanel>
            </li>
            <li className="esc-reveal" style={{ '--i': 3 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <h3 className="esc-h3">Um clique pode parar a produção</h3>
                <p className="esc-body">Muitos ataques começam com uma pessoa: um e-mail falso, um link, uma senha repetida. Se a rede do escritório encosta na da fábrica, o problema chega à linha de produção.</p>
              </GlassPanel>
            </li>
            <li className="esc-reveal" style={{ '--i': 4 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <h3 className="esc-h3">Dados viraram responsabilidade</h3>
                <p className="esc-body">Projetos, receitas de produção e dados de clientes e funcionários têm valor. A LGPD exige que a empresa proteja os dados pessoais que guarda.</p>
              </GlassPanel>
            </li>
          </ul>
          <div className="esc-reveal" style={{ '--i': 5, marginLeft: '-24px' } as CSSProperties}>
            <Button variant="ghost" href="/riscos" iconAfter="arrowRight">Entender os riscos</Button>
          </div>
        </Secao>

        {/* 3. Como funciona o diagnóstico */}
        <Secao className="esc-sec" id="como-funciona" sec="diag" aria-labelledby="t-diag">
          <div className="esc-head">
            <p className="esc-overline esc-reveal" style={{ '--i': 0 } as CSSProperties}>DIAGNÓSTICO</p>
            <h2 className="esc-h1 esc-reveal" id="t-diag" style={{ '--i': 1 } as CSSProperties}>Descubra em 5 minutos onde está a sua empresa</h2>
            <p className="esc-lead esc-reveal" style={{ '--i': 2 } as CSSProperties}>Perguntas simples, pensadas para gestores e donos, não para especialistas em TI.</p>
          </div>
          <div className="esc-diag">
            <div className="esc-diag__art esc-reveal" style={{ '--i': 3, position: 'relative' } as CSSProperties}>
              <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '460px', height: '460px', top: '50%', left: '40%', transform: 'translate(-50%, -50%)' }}></div>
              <Image className="esc-illus" src={diagnostico} width={475} height={383} alt="" style={{ maxWidth: '475px' }} />
            </div>
            <div className="esc-diag__panel esc-reveal" style={{ '--i': 4, position: 'relative' } as CSSProperties}>
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '60%', transform: 'translate(-50%, -50%)' }}></div>
              <GlassPanel padding="lg">
                <ol className="esc-steps">
                  <li className="esc-step">
                    <span className="esc-step__num" aria-hidden="true">1</span>
                    <div className="esc-step__text">
                      <h3 className="esc-h3">Responda de 17 a 24 perguntas</h3>
                      <p className="esc-body">Sobre regras, equipamentos, acessos e backup. Indústria e construção recebem perguntas específicas do setor.</p>
                    </div>
                  </li>
                  <li className="esc-step">
                    <span className="esc-step__num" aria-hidden="true">2</span>
                    <div className="esc-step__text">
                      <h3 className="esc-h3">Veja a nota de cada área</h3>
                      <p className="esc-body">São seis áreas, as mesmas do NIST Cybersecurity Framework 2.0: Governar, Identificar, Proteger, Detectar, Responder e Recuperar.</p>
                    </div>
                  </li>
                  <li className="esc-step">
                    <span className="esc-step__num" aria-hidden="true">3</span>
                    <div className="esc-step__text">
                      <h3 className="esc-h3">Saiba o que fazer primeiro</h3>
                      <p className="esc-body">As 3 prioridades da sua empresa, cada uma com uma ação simples e barata, e um relatório em PDF.</p>
                    </div>
                  </li>
                </ol>
                <div className="esc-panel-foot">
                  <p className="esc-small">Baseado no NIST CSF 2.0 e no guia de segurança da ANPD para pequenas empresas. O diagnóstico é educativo e não substitui uma auditoria.</p>
                  <Button variant="primary" href="/diagnostico" iconAfter="arrowRight">Fazer o diagnóstico</Button>
                </div>
              </GlassPanel>
            </div>
          </div>
        </Secao>

        {/* 4. Por onde começar */}
        <Secao className="esc-sec" id="por-onde-comecar" sec="comecar" aria-labelledby="t-comecar">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '30%' }}></div>
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '480px', height: '480px', top: '35%', right: '6%' }}></div>
          <div className="esc-head">
            <p className="esc-overline esc-reveal" style={{ '--i': 0 } as CSSProperties}>GUIA</p>
            <h2 className="esc-h1 esc-reveal" id="t-comecar" style={{ '--i': 1 } as CSSProperties}>Quatro cuidados que já fazem diferença</h2>
          </div>
          <ul className="esc-cards esc-cards--4">
            <li className="esc-reveal" style={{ '--i': 2 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4.1 12 6"></path><path d="m5.1 8-2.9-.8"></path><path d="m6 12-1.9 2"></path><path d="M7.2 2.2 8 5.1"></path><path d="M9.04 9.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.07.95l-4.35 1.04a1 1 0 0 0-.74.74l-1.04 4.35a.5.5 0 0 1-.95.07z"></path></svg></span>
                <h3 className="esc-h3">Desconfie antes de clicar</h3>
                <p className="esc-body">Boleto falso, falso suporte técnico, mensagem urgente do &quot;chefe&quot;: golpes chegam por e-mail e WhatsApp.</p>
                <div className="esc-card__foot">
                  <Button variant="ghost" href="/guia#boas-praticas" iconAfter="arrowRight" aria-label="Ver no guia: Boas práticas">Ver no guia</Button>
                </div>
              </GlassPanel>
            </li>
            <li className="esc-reveal" style={{ '--i': 3 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path><path d="m9.5 10 1.75 1.75L14.5 8.5"></path></svg></span>
                <h3 className="esc-h3">Ligue a verificação em duas etapas</h3>
                <p className="esc-body">Com um código no celular, uma senha vazada deixa de bastar para invadir a conta.</p>
                <div className="esc-card__foot">
                  <Button variant="ghost" href="/guia#boas-praticas" iconAfter="arrowRight" aria-label="Ver no guia: Boas práticas">Ver no guia</Button>
                </div>
              </GlassPanel>
            </li>
            <li className="esc-reveal" style={{ '--i': 4 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg></span>
                <h3 className="esc-h3">Tenha uma cópia fora da empresa</h3>
                <p className="esc-body">Regra 3-2-1: três cópias, em dois tipos de mídia, uma fora da empresa ou desconectada.</p>
                <div className="esc-card__foot">
                  <Button variant="ghost" href="/guia#backup" iconAfter="arrowRight" aria-label="Ver no guia: Backup e continuidade">Ver no guia</Button>
                </div>
              </GlassPanel>
            </li>
            <li className="esc-reveal" style={{ '--i': 5 } as CSSProperties}>
              <GlassPanel as="article" padding="md">
                <span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg></span>
                <h3 className="esc-h3">Separe a rede da fábrica</h3>
                <p className="esc-body">Máquinas numa rede própria impedem que um vírus do escritório chegue à produção.</p>
                <div className="esc-card__foot">
                  <Button variant="ghost" href="/guia#industria" iconAfter="arrowRight" aria-label="Ver no guia: Indústria 4.0">Ver no guia</Button>
                </div>
              </GlassPanel>
            </li>
          </ul>
        </Secao>

        {/* 5. Cartilha */}
        <Secao className="esc-sec" id="cartilha" sec="cartilha" aria-labelledby="t-cartilha">
          <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '50%', right: '4%', transform: 'translateY(-50%)' }}></div>
          <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '420px', height: '420px', top: '20%', left: '8%' }}></div>
          <div className="esc-reveal" style={{ '--i': 0 } as CSSProperties}>
            <GlassPanel padding="lg">
              <div className="esc-band">
                <div className="esc-band__text">
                  <h2 className="esc-h2" id="t-cartilha">Leve as orientações para a sua equipe</h2>
                  <p className="esc-body" style={{ maxWidth: '560px' }}>Uma cartilha em PDF, para imprimir ou mandar no grupo do trabalho, com os cuidados mais importantes em linguagem direta.</p>
                  <div style={{ marginTop: '8px' }}>
                    <Button variant="secondary" size="lg" href="/cartilha">Baixar a cartilha (PDF)</Button>
                  </div>
                </div>
                <Image className="esc-illus" src={cartilha} width={713} height={342} alt="" style={{ maxWidth: '713px' }} />
              </div>
            </GlassPanel>
          </div>
        </Secao>

        {/* 6. Sobre o projeto */}
        <Secao className="esc-sec" id="sobre-o-projeto" sec="sobre" aria-label="Sobre o projeto">
          <div className="esc-about">
            <p className="esc-lead esc-reveal" style={{ '--i': 0 } as CSSProperties}>Somos estudantes de Engenharia da UNIP.</p>
            <div className="esc-row esc-reveal" style={{ '--i': 1 } as CSSProperties}>
              <Button variant="ghost" href="/sobre" iconAfter="arrowRight">Conheça o projeto</Button>
              <Button variant="ghost" href="#instagram">Siga no Instagram [@PERFIL]</Button>
            </div>
          </div>
        </Secao>

      </main>

      <Rodape />
    </Revelacao>
  );
}
