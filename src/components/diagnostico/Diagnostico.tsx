'use client';
/* Diagnóstico: conversão mecânica de referencias/prototipo-diagnostico/project/Main.dc.html.
 * Mesma sequência de telas (abertura → perfil → perguntas → [transição + bloco] → resultado + feedback),
 * mesmas classes, ids e aria-*, mesmos tempos (160 ms de saída, entrada alternando in1/in2).
 * Diferenças forçadas pelo Next.js: o resultado tem endereço próprio (/diagnostico/resultado) e o estado
 * fica no sessionStorage para sobreviver à troca de endereço e ao recarregar a página.
 * Nada sai do navegador sem a pessoa escolher: as respostas só vão para /api/respostas quando ela clica em
 * "Enviar respostas anônimas", e o feedback só quando clica em "Enviar", com um id próprio a cada envio. */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Button, GlassPanel, QuestionCard, RiskBadge, ScoreBar, type Answer } from '@/components/escudo';
import { Rodape } from '@/components/Rodape';
import { EXEMPLO, FEEDBACK, FUNCOES, LEGENDA_FUNCAO, MENSAGEM_FAIXA, NOME_FUNCAO, PERFIL, SECAO_GUIA } from '@/content/diagnostico/textos';
import { blocoDoSegmento, calcular, etapas, perguntasDaEmpresa, PERGUNTA_POR_ID, textoPontosCegos, totalDePerguntas } from '@/lib/diagnostico/calculo';
import { apagarSessao, enviar, feedbackVazio, guardarSessao, lerSessao, type Feedback, type Sessao } from '@/lib/diagnostico/sessao';
import type { Respostas } from '@/lib/diagnostico/tipos';
import { embaralhar, movimentoPermitido } from '@/lib/efeitos';

const INICIO = '/diagnostico';
const RESULTADO = '/diagnostico/resultado';
const EM_DESENVOLVIMENTO = process.env.NODE_ENV !== 'production';

type Estado = Sessao & { phase: '' | 'out' | 'in1' | 'in2'; dir: 'f' | 'b' };
type StatusContribuicao = 'idle' | 'sending' | 'error';

const estadoInicial = (): Estado => ({
  pos: -1, answers: {}, fb: feedbackVazio(), id: null, enviado: null, exemplo: false, phase: '', dir: 'f',
});

/** Perfil e respostas com nota desta empresa, no formato de /api/respostas. */
function paraEnvio(a: Respostas) {
  const perfil = { P1: a.P1!, P2: a.P2!, P3: a.P3!, P4: a.P4! };
  const respostas = Object.fromEntries(perguntasDaEmpresa(a).map((q) => [q.id, a[q.id]!]));
  return { perfil, respostas };
}

export function Diagnostico() {
  const pathname = usePathname() || INICIO;
  const router = useRouter();
  const naPaginaDoResultado = pathname === RESULTADO;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  const [s, setS] = useState<Estado>(estadoInicial);
  // Espelho do estado para os tratadores de evento (como o this._s() do protótipo).
  const sRef = useRef(s);
  useLayoutEffect(() => {
    sRef.current = s;
  });
  const set = useCallback((patch: Partial<Estado>) => setS((prev) => ({ ...prev, ...patch })), []);
  const [pronto, setPronto] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const motionOK = useRef(true);
  const goT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const flip = useRef(false);
  const silencioso = useRef(true);

  // ---------- Endereço ↔ tela ----------
  const steps = etapas(s.answers);
  const screen = !pronto && naPaginaDoResultado ? 'vazio' : s.pos < 0 ? 'abertura' : s.pos >= steps.length ? 'resultado' : steps[s.pos].tipo;

  const ajustarEndereco = useCallback(
    (pos: number, answers: Respostas) => {
      const noResultado = pos >= etapas(answers).length;
      if (noResultado && window.location.pathname !== RESULTADO) router.push(RESULTADO, { scroll: false });
      else if (!noResultado && window.location.pathname === RESULTADO) router.push(INICIO, { scroll: false });
    },
    [router],
  );

  // Restaura a sessão ao abrir a página.
  useEffect(() => {
    motionOK.current = movimentoPermitido();
    const salvo = lerSessao();
    const base = estadoInicial();
    const r: Estado = {
      ...base,
      ...(salvo ?? {}),
      fb: { ...base.fb, ...(salvo?.fb ?? {}), status: salvo?.fb?.status === 'sent' ? 'sent' : 'idle' },
      phase: '',
      dir: 'f',
    };
    const total = etapas(r.answers).length;
    if (typeof r.pos !== 'number' || r.pos < -1) r.pos = -1;
    if (window.location.pathname === RESULTADO) {
      if (r.pos < total) {
        // Sem resultado nesta aba: volta ao começo do diagnóstico.
        router.replace(INICIO, { scroll: false });
      }
    } else if (r.pos >= total) {
      r.pos = -1;
    }
    silencioso.current = true;
    /* eslint-disable react-hooks/set-state-in-effect -- leitura única do sessionStorage após a hidratação */
    setS(r);
    setPronto(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    return () => clearTimeout(goT.current);
  }, [router]);

  // Voltar e avançar do navegador entre /diagnostico e /diagnostico/resultado.
  useEffect(() => {
    if (!pronto) return;
    const cur = sRef.current;
    const total = etapas(cur.answers).length;
    if (naPaginaDoResultado && cur.pos < total) {
      if (cur.answers && etapas(cur.answers).every((e) => e.tipo === 'trans' || !!cur.answers[e.id])) set({ pos: total, phase: '' });
      else router.replace(INICIO, { scroll: false });
    } else if (!naPaginaDoResultado && cur.pos >= total) {
      set({ pos: total - 1, phase: '' });
    }
  }, [naPaginaDoResultado, pronto, router, set]);

  // Guarda a sessão; depois de "Refazer o diagnóstico", apaga.
  useEffect(() => {
    if (!pronto) return;
    const sessao: Sessao = { pos: s.pos, answers: s.answers, fb: s.fb, id: s.id, enviado: s.enviado, exemplo: s.exemplo };
    if (sessao.pos < 0 && Object.keys(sessao.answers).length === 0) apagarSessao();
    else guardarSessao({ ...sessao, fb: { ...sessao.fb, status: sessao.fb.status === 'sent' ? 'sent' : 'idle' } });
  }, [s, pronto]);

  // ---------- Navegação entre telas ----------
  const go = useCallback(
    (pos: number, dir: 'f' | 'b', extra?: Partial<Estado>) => {
      clearTimeout(goT.current);
      const answers = extra?.answers ?? sRef.current.answers;
      if (!motionOK.current) {
        set({ pos, phase: '', ...(extra ?? {}) });
        ajustarEndereco(pos, answers);
        return;
      }
      set({ phase: 'out', dir });
      goT.current = setTimeout(() => {
        flip.current = !flip.current;
        set({ pos, phase: flip.current ? 'in1' : 'in2', dir, ...(extra ?? {}) });
        ajustarEndereco(pos, answers);
      }, 160);
    },
    [set, ajustarEndereco],
  );

  const setAnswer = (id: string, v: string) => setS((prev) => ({ ...prev, answers: { ...prev.answers, [id]: v } }));

  const start = () => go(0, 'f');
  const loadSample = (e: ReactMouseEvent) => {
    e.preventDefault();
    const a: Respostas = { ...EXEMPLO };
    go(etapas(a).length, 'f', { answers: a, fb: feedbackVazio(), id: null, enviado: null, exemplo: true });
  };
  const next = () => {
    const cur = sRef.current;
    const st = etapas(cur.answers)[cur.pos];
    if (!st) return;
    if (st.tipo !== 'trans' && !cur.answers[st.id]) return;
    go(cur.pos + 1, 'f');
  };
  const back = () => go(sRef.current.pos - 1, 'b');
  const pick = (v: Answer) => {
    const cur = sRef.current;
    const st = etapas(cur.answers)[cur.pos];
    if (st) setAnswer(st.id, v);
  };
  const restart = () => {
    apagarSessao();
    go(-1, 'b', { answers: {}, fb: feedbackVazio(), id: null, enviado: null, exemplo: false });
  };
  const setFb = (patch: Partial<Feedback>) => setS((prev) => ({ ...prev, fb: { ...prev.fb, ...patch } }));

  // ---------- Troca de tela: rolagem, foco e sobrelinhas ----------
  const lastPos = useRef<number | null>(null);
  useEffect(() => {
    if (lastPos.current === s.pos && !silencioso.current) return;
    const primeira = silencioso.current;
    lastPos.current = s.pos;
    silencioso.current = false;
    const main = mainRef.current;
    if (!main) return;
    if (!primeira) {
      const card = main.querySelector('.esc-qstage .esc-q');
      if (card) {
        // Entre perguntas: só rola se o card não estiver à vista, e no máximo até o topo dele (logo abaixo do menu)
        const nav = document.querySelector('.esc-nav-wrap');
        const offset = (nav ? nav.getBoundingClientRect().bottom : 84) + 16;
        const top = card.getBoundingClientRect().top;
        if (top < offset || top > window.innerHeight * 0.6) {
          window.scrollTo(0, Math.max(0, window.scrollY + top - offset));
        }
      } else {
        window.scrollTo(0, 0);
      }
      main.focus({ preventScroll: true });
    }
    if (motionOK.current) main.querySelectorAll('.esc-overline').forEach((o) => embaralhar(o));
  }, [s.pos, pronto]);

  // ---------- Contribuir com as estatísticas: só quando a pessoa clica ----------
  // O id da rodada nasce no primeiro envio e serve só para atualizar a mesma linha se as respostas mudarem.
  const [contrib, setContrib] = useState<StatusContribuicao>('idle');
  const contribuir = () => {
    const cur = sRef.current;
    if (contrib === 'sending' || cur.exemplo) return;
    const corpo = paraEnvio(cur.answers);
    const chave = JSON.stringify(corpo);
    if (cur.enviado === chave) return;
    const id = cur.id ?? crypto.randomUUID();
    setContrib('sending');
    enviar({ tipo: 'diagnostico', id, ...corpo }).then((ok) => {
      setContrib(ok ? 'idle' : 'error');
      if (ok) set({ id, enviado: chave });
    });
  };

  // O feedback ganha um UUID novo a cada envio, nunca o da rodada: o nome da empresa, quando autorizado,
  // não fica ligado às respostas do diagnóstico.
  const sendFb = () => {
    const cur = sRef.current;
    if (cur.fb.status === 'sending') return;
    const { f1, f2, f3, consent, company } = cur.fb;
    const empresa = company.trim().slice(0, 120);
    setFb({ status: 'sending' });
    enviar({ tipo: 'feedback', id: crypto.randomUUID(), f1, f2, f3, consentimento: consent, ...(consent && empresa ? { empresa } : {}) }).then((ok) =>
      setFb({ status: ok ? 'sent' : 'error' }),
    );
  };

  // ---------- PDF: a biblioteca só é baixada no clique ----------
  const gerando = useRef(false);
  const baixarPdf = async () => {
    if (gerando.current) return;
    gerando.current = true;
    try {
      const { baixarRelatorio } = await import('@/lib/diagnostico/pdf');
      await baixarRelatorio(sRef.current.answers);
    } finally {
      gerando.current = false;
    }
  };

  // ---------- Valores da tela ----------
  const st = steps[s.pos] ?? null;
  const total = totalDePerguntas(s.answers);
  const isQScreen = screen === 'perfil' || screen === 'trans' || screen === 'q';
  let anim = '';
  if (s.phase === 'out') anim = 'esc-out-' + s.dir;
  else if (s.phase) anim = 'esc-in-' + s.dir + '-' + s.phase.slice(2);
  const bloco = blocoDoSegmento(s.answers.P1);
  const mainCls = isQScreen ? 'esc-main--q' : '';

  let perfil = { n: 1, pct: '25%', text: '', name: '', opts: [] as { label: string; checked: boolean; cls: string; pick: () => void }[], nextDisabled: true };
  if (screen === 'perfil' && st && st.tipo === 'perfil') {
    const p = PERFIL[st.indice];
    const cur = s.answers[p.id] || null;
    perfil = {
      n: st.indice + 1,
      pct: ((st.indice + 1) / 4) * 100 + '%',
      text: p.texto,
      name: 'perfil-' + p.id + '-' + uid,
      nextDisabled: !cur,
      opts: p.opcoes.map((o) => ({ label: o, checked: cur === o, cls: cur === o ? 'is-checked' : '', pick: () => setAnswer(p.id, o) })),
    };
  }

  let q = { chip: '', text: '', hint: '', na: false, n: 1, value: null as Answer | null, nextLabel: 'Próxima' };
  if (screen === 'q' && st) {
    const qq = PERGUNTA_POR_ID[st.id];
    let n = 0;
    for (let i = 0; i <= s.pos; i++) if (steps[i].tipo === 'q') n++;
    q = {
      chip: NOME_FUNCAO[qq.funcao] + ' · ' + qq.id,
      text: qq.texto,
      hint: qq.dica,
      na: qq.permiteNA,
      n,
      value: (s.answers[qq.id] as Answer) || null,
      nextLabel: n === total ? 'Ver resultado' : 'Próxima',
    };
  }

  const r = screen === 'resultado' ? calcular(s.answers) : null;
  const res = r && {
    score: r.nota,
    band: r.faixa,
    bandMsg: MENSAGEM_FAIXA[r.faixa],
    hasBlind: r.naoSei > 0,
    blindText: textoPontosCegos(r.naoSei),
    prios: r.prioridades.map((g, i) => ({
      id: g.pergunta.id,
      n: i + 1,
      chip: NOME_FUNCAO[g.pergunta.funcao] + ' · ' + g.pergunta.id,
      title: g.pergunta.titulo,
      risk: g.pergunta.risco,
      action: g.pergunta.acao,
      guideHref: '/guia#' + g.pergunta.guia,
      guideLabel: 'Ver no guia: ' + SECAO_GUIA[g.pergunta.guia],
    })),
    areas: FUNCOES.map((f) => ({ key: f, label: NOME_FUNCAO[f], score: r.notasPorFuncao[f], note: LEGENDA_FUNCAO[f] })),
  };

  const fb = s.fb;
  const mk = <T extends string | number>(field: 'f1' | 'f2' | 'f3', vals: readonly T[]) =>
    vals.map((val) => {
      const on = fb[field] === val;
      return { label: String(val), checked: on, cls: on ? 'is-checked' : '', pick: () => setFb({ [field]: val }) };
    });
  const fbv = {
    hid: 'fb-t-' + uid, cid: 'fb-empresa-' + uid, n1: 'fb-f1-' + uid, n2: 'fb-f2-' + uid, n3: 'fb-f3-' + uid,
    sent: fb.status === 'sent', form: fb.status !== 'sent', error: fb.status === 'error',
    f1: mk('f1', FEEDBACK.f1.opcoes), f2: mk('f2', FEEDBACK.f2.opcoes), f3: mk('f3', FEEDBACK.f3.opcoes),
  };
  const chaveAtual = screen === 'resultado' && !s.exemplo ? JSON.stringify(paraEnvio(s.answers)) : null;
  const ct = {
    hid: 'ct-t-' + uid,
    mostrar: screen === 'resultado' && !s.exemplo,
    enviado: !!s.enviado && s.enviado === chaveAtual,
    mudou: !!s.enviado && s.enviado !== chaveAtual,
    enviando: contrib === 'sending',
    erro: contrib === 'error',
  };
  const showFooter = screen === 'abertura' || screen === 'resultado';

  return (
    <>
      <main className={`esc-main ${mainCls}`} id="conteudo" tabIndex={-1} ref={mainRef}>

        {/* 1. Abertura */}
        {screen === 'abertura' && (
          <div className={`esc-screen ${anim}`}>
            <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '55%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
            <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '420px', height: '420px', top: '30%', left: '12%' }}></div>
            <div className="esc-col">
              <div className="esc-head">
                <p className="esc-overline">DIAGNÓSTICO</p>
                <h1 className="esc-display">Diagnóstico de segurança digital</h1>
                <p className="esc-lead">Responda de 17 a 24 perguntas sobre a sua empresa e veja, no fim, a nota em seis áreas e as 3 ações mais urgentes.</p>
              </div>
              <GlassPanel padding="lg">
                <ul className="esc-feats">
                  <li className="esc-feat"><span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg></span>Cerca de 5 minutos</li>
                  <li className="esc-feat"><span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="m17 8 5 5"></path><path d="m22 8-5 5"></path></svg></span>Sem cadastro; nada é enviado sem você escolher</li>
                  <li className="esc-feat"><span className="esc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M12 18v-6"></path><path d="m9 15 3 3 3-3"></path></svg></span>Relatório em PDF no final</li>
                </ul>
                <div className="esc-who">
                  <h2 className="esc-label">Quem deve responder</h2>
                  <p className="esc-body" style={{ color: 'var(--ink)' }}>Dono, sócio ou gestor. Não precisa ser da área de TI: quando não souber, marque &quot;Não sei&quot;. Isso também é um resultado.</p>
                </div>
              </GlassPanel>
              <p className="esc-small">Este diagnóstico é educativo e não substitui uma auditoria de segurança.</p>
              <div className="esc-start">
                <Button variant="primary" size="lg" iconAfter="arrowRight" onClick={start}>Começar</Button>
                <a className="esc-link" href="/privacidade">Como usamos as respostas</a>
              </div>
              {EM_DESENVOLVIMENTO && (
                <p style={{ margin: 0 }}><a className="esc-link esc-link--quiet" href="#exemplo" onClick={loadSample}>Ver exemplo de resultado</a></p>
              )}
            </div>
          </div>
        )}

        {/* 2. Perfil da empresa: mesmo visual do QuestionCard, com as opções do banco */}
        {screen === 'perfil' && (
          <div className={`esc-screen esc-qstage ${anim}`}>
            <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '60%', left: '70%', transform: 'translate(-50%, -50%)' }}></div>
            <div className="esc-stage-head">
              <h1 className="esc-h1">Primeiro, conte um pouco sobre a empresa</h1>
              <p className="esc-body">Estas respostas não entram na nota. Servem para mostrar as perguntas certas para o seu setor.</p>
            </div>
            <section className="esc-glass esc-glass--pad-lg esc-q" aria-label="Perfil da empresa">
              <div className="esc-q__meta"><span></span><span className="esc-q__step">Pergunta {perfil.n} de 4</span></div>
              <div className="esc-progress" role="progressbar" aria-label="Progresso do diagnóstico" aria-valuemin={0} aria-valuemax={4} aria-valuenow={perfil.n}><span style={{ width: perfil.pct }}></span></div>
              <fieldset className="esc-q__fieldset">
                <legend className="esc-q__title">{perfil.text}</legend>
                <div className="esc-q__options">
                  {perfil.opts.map((o) => (
                    <label key={o.label} className={`esc-opt ${o.cls}`}><input type="radio" className="esc-opt__input" name={perfil.name} value={o.label} checked={o.checked} onChange={o.pick} /><span className="esc-opt__dot" aria-hidden="true"></span><span className="esc-opt__text">{o.label}</span></label>
                  ))}
                </div>
              </fieldset>
              <div className="esc-q__nav">
                <Button variant="ghost" iconBefore="arrowLeft" onClick={back}>Voltar</Button>
                <Button variant="primary" iconAfter="arrowRight" disabled={perfil.nextDisabled} onClick={next}>Próxima</Button>
              </div>
            </section>
          </div>
        )}

        {/* 3a. Transição para o bloco do segmento */}
        {screen === 'trans' && (
          <div className={`esc-screen esc-qstage ${anim}`}>
            <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '520px', height: '520px', top: '50%', left: '30%', transform: 'translate(-50%, -50%)' }}></div>
            <section className="esc-glass esc-glass--pad-lg esc-q" aria-label="Bloco do segmento">
              {bloco === 'TO' && <h1 className="esc-trans">Agora, algumas perguntas sobre o chão de fábrica.</h1>}
              {bloco === 'CC' && <h1 className="esc-trans">Agora, algumas perguntas sobre projetos e obras.</h1>}
              <div className="esc-q__nav">
                <Button variant="ghost" iconBefore="arrowLeft" onClick={back}>Voltar</Button>
                <Button variant="primary" iconAfter="arrowRight" onClick={next}>Próxima</Button>
              </div>
            </section>
          </div>
        )}

        {/* 3b. Perguntas com nota: o QuestionCard do design system */}
        {screen === 'q' && (
          <div className={`esc-screen esc-qstage ${anim}`}>
            <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '540px', height: '540px', top: '50%', left: '72%', transform: 'translate(-50%, -50%)' }}></div>
            <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '440px', height: '440px', top: '30%', left: '20%', transform: 'translate(-50%, -50%)' }}></div>
            <QuestionCard functionName={q.chip} question={q.text} hint={q.hint} allowNA={q.na} step={q.n} total={total} value={q.value} onChange={pick} onBack={back} onNext={next} nextLabel={q.nextLabel} />
          </div>
        )}

        {/* 5. Resultado */}
        {screen === 'resultado' && res && (
          <div className={`esc-screen esc-sections ${anim}`}>

            <section className="esc-sec" aria-labelledby="t-resultado">
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '60%', left: '70%', transform: 'translate(-50%, -50%)' }}></div>
              <div className="esc-head">
                <p className="esc-overline">RESULTADO</p>
                <h1 className="esc-display" id="t-resultado">O resultado da sua empresa</h1>
              </div>
              <GlassPanel padding="lg">
                <div className="esc-score-row">
                  <p className="esc-score-num"><span className="esc-sr">Nota geral: </span>{res.score}<span aria-hidden="true">/100</span></p>
                  <RiskBadge band={res.band} />
                </div>
                <p className="esc-band-msg">{res.bandMsg}</p>
                {res.hasBlind && (
                  <p className="esc-blind"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg><span>{res.blindText}</span></p>
                )}
              </GlassPanel>
            </section>

            <section className="esc-sec" aria-labelledby="t-prioridades">
              <div className="esc-glow esc-glow--2" aria-hidden="true" style={{ width: '520px', height: '520px', top: '55%', left: '0%' }}></div>
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '460px', height: '460px', top: '40%', right: '0%' }}></div>
              <h2 className="esc-h1" id="t-prioridades">Por onde começar</h2>
              <ol className="esc-cards esc-cards--3">
                {res.prios.map((p, i) => (
                  <li key={p.id} className="esc-reveal" style={{ '--i': i } as CSSProperties}>
                    <GlassPanel as="article" padding="md">
                      <div className="esc-prio-head"><span className="esc-step__num" aria-hidden="true">{p.n}</span><span className="esc-chip">{p.chip}</span></div>
                      <h3 className="esc-h3">{p.title}</h3>
                      <p className="esc-prio-risk">{p.risk}</p>
                      <p className="esc-prio-action">{p.action}</p>
                      <div className="esc-card__foot">
                        <Button variant="ghost" href={p.guideHref} iconAfter="arrowRight" aria-label={p.guideLabel}>Ver no guia</Button>
                      </div>
                    </GlassPanel>
                  </li>
                ))}
              </ol>
            </section>

            <section className="esc-sec" aria-labelledby="t-areas">
              <div className="esc-glow esc-glow--1" aria-hidden="true" style={{ width: '560px', height: '560px', top: '60%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
              <div className="esc-head">
                <h2 className="esc-h1" id="t-areas">Nota por área</h2>
                <p className="esc-body">As áreas seguem o NIST Cybersecurity Framework 2.0.</p>
              </div>
              <GlassPanel padding="lg">
                <ul className="esc-scores">
                  {res.areas.map((a) => (
                    <li key={a.key}>
                      <ScoreBar label={a.label} score={a.score} />
                      <p className="esc-area-note">{a.note}</p>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </section>

            <section className="esc-sec esc-endnote" aria-label="Próximos passos">
              <div className="esc-actions">
                <Button variant="primary" size="lg" onClick={baixarPdf}>Baixar relatório (PDF)</Button>
                <Button variant="secondary" size="lg" href="/guia">Ver o guia completo</Button>
                <Button variant="ghost" size="lg" onClick={restart}>Refazer o diagnóstico</Button>
              </div>
              <p className="esc-small">Este diagnóstico é educativo e não substitui uma auditoria de segurança.</p>
            </section>

          </div>
        )}

        {/* Contribuir com as estatísticas: opcional, logo antes do feedback */}
        {ct.mostrar && (
          <div className="esc-screen esc-fbs">
            <GlassPanel as="section" padding="lg" aria-labelledby={ct.hid}>
              <div className="esc-fb">
                <h2 className="esc-h2" id={ct.hid}>Contribuir com as estatísticas do projeto</h2>
                <p className="esc-body">Até aqui, nada saiu do seu navegador. Se quiser, envie o perfil e as respostas para as estatísticas do projeto: sem nome nem e-mail, sem nada que identifique a empresa.</p>
                {ct.enviado && (
                  <p className="esc-msg esc-msg--ok" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg><span>Respostas enviadas. Obrigado por contribuir!</span></p>
                )}
                {ct.mudou && (
                  <p className="esc-msg" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg><span>Você mudou respostas depois de enviar. Se quiser, atualize o envio: a mesma linha é substituída.</span></p>
                )}
                {ct.erro && (
                  <p className="esc-msg" role="alert"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg><span>Não conseguimos enviar agora. Tente de novo em alguns minutos; seu resultado continua aqui.</span></p>
                )}
                {!ct.enviado && (
                  <div>
                    <Button variant="secondary" onClick={contribuir} disabled={ct.enviando}>{ct.mudou ? 'Atualizar respostas enviadas' : 'Enviar respostas anônimas'}</Button>
                  </div>
                )}
                <p className="esc-small">Veja o que é guardado na <a className="esc-inline" href="/privacidade">política de privacidade</a>.</p>
              </div>
            </GlassPanel>
          </div>
        )}

        {/* Feedback, logo abaixo do resultado */}
        {screen === 'resultado' && (
          <div className="esc-screen esc-fbs">
            <GlassPanel as="section" padding="lg" aria-labelledby={fbv.hid}>
              <div className="esc-fb">
                <h2 className="esc-h2" id={fbv.hid}>Sua opinião ajuda o projeto</h2>

                {fbv.sent && (
                  <p className="esc-msg esc-msg--ok" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg><span>Obrigado! Sua resposta ajuda a avaliar o projeto.</span></p>
                )}

                {fbv.form && (
                  <>
                    <fieldset>
                      <legend>O resultado foi útil para a sua empresa?</legend>
                      <div className="esc-choices esc-choices--scale">
                        {fbv.f1.map((o) => (
                          <label key={o.label} className={`esc-opt ${o.cls}`}><input type="radio" className="esc-opt__input" name={fbv.n1} value={o.label} checked={o.checked} onChange={o.pick} /><span className="esc-opt__dot" aria-hidden="true"></span><span className="esc-opt__text">{o.label}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend>Pretende adotar alguma das ações recomendadas nos próximos 30 dias?</legend>
                      <div className="esc-choices">
                        {fbv.f2.map((o) => (
                          <label key={o.label} className={`esc-opt ${o.cls}`}><input type="radio" className="esc-opt__input" name={fbv.n2} value={o.label} checked={o.checked} onChange={o.pick} /><span className="esc-opt__dot" aria-hidden="true"></span><span className="esc-opt__text">{o.label}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend>Que tema você gostaria de entender melhor?</legend>
                      <div className="esc-choices">
                        {fbv.f3.map((o) => (
                          <label key={o.label} className={`esc-opt ${o.cls}`}><input type="radio" className="esc-opt__input" name={fbv.n3} value={o.label} checked={o.checked} onChange={o.pick} /><span className="esc-opt__dot" aria-hidden="true"></span><span className="esc-opt__text">{o.label}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <label className="esc-check"><input type="checkbox" checked={fb.consent} onChange={(e) => setFb({ consent: e.target.checked })} /><span>Autorizo o grupo a citar o nome da minha empresa no relatório acadêmico do projeto.</span></label>
                      {fb.consent && (
                        <div className="esc-field">
                          <label htmlFor={fbv.cid}>Nome da empresa</label>
                          <input className="esc-input" id={fbv.cid} type="text" autoComplete="organization" value={fb.company} onChange={(e) => setFb({ company: e.target.value })} />
                        </div>
                      )}
                      <p className="esc-small">Opcional. Sem essa autorização, o feedback vai sem nada que identifique a empresa. Com ela, o nome fica só junto deste feedback, nunca junto das respostas ou da nota do diagnóstico. Saiba mais na <a className="esc-inline" href="/privacidade">política de privacidade</a>.</p>
                    </div>
                    {fbv.error && (
                      <p className="esc-msg" role="alert"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg><span>Não conseguimos enviar agora. Tente de novo em alguns minutos; seu resultado continua aqui.</span></p>
                    )}
                    <div>
                      <Button variant="secondary" onClick={sendFb}>Enviar</Button>
                    </div>
                  </>
                )}
              </div>
            </GlassPanel>
          </div>
        )}

      </main>

      {/* Rodapé, igual ao da Home (na abertura e no resultado) */}
      {showFooter && <Rodape />}
    </>
  );
}
