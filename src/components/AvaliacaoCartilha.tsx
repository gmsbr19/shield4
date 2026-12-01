'use client';
/* Avaliação da cartilha (/cartilha#avaliar): mesmas classes do feedback do diagnóstico.
 * Só é enviada quando a pessoa clica em "Enviar avaliação", com um UUID novo a cada envio.
 * Nome, cargo e empresa só aparecem (e só são enviados) com a caixa de autorização marcada. */
import { useId, useState } from 'react';
import { Button, GlassPanel } from '@/components/escudo';
import { LIMITE_COMENTARIO, OPCOES_REPASSARIA } from '@/content/avaliacaoCartilha';
import { enviar } from '@/lib/diagnostico/sessao';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Repassaria = (typeof OPCOES_REPASSARIA)[number];

const NOTAS = [1, 2, 3, 4, 5] as const;

const Opcao = ({ name, label, checked, onPick }: { name: string; label: string; checked: boolean; onPick: () => void }) => (
  <label className={`esc-opt ${checked ? 'is-checked' : ''}`}>
    <input type="radio" className="esc-opt__input" name={name} value={label} checked={checked} onChange={onPick} />
    <span className="esc-opt__dot" aria-hidden="true"></span>
    <span className="esc-opt__text">{label}</span>
  </label>
);

export function AvaliacaoCartilha() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [clareza, setClareza] = useState<number | null>(null);
  const [utilidade, setUtilidade] = useState<number | null>(null);
  const [repassaria, setRepassaria] = useState<Repassaria | null>(null);
  const [comentario, setComentario] = useState('');
  const [consent, setConsent] = useState(false);
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const completo = clareza !== null && utilidade !== null && repassaria !== null;

  const enviarAvaliacao = () => {
    if (!completo || status === 'sending') return;
    const t = (v: string, max: number) => v.trim().slice(0, max);
    const c = t(comentario, LIMITE_COMENTARIO);
    const n = t(nome, 120);
    const g = t(cargo, 80);
    const e = t(empresa, 120);
    setStatus('sending');
    enviar({
      tipo: 'cartilha',
      id: crypto.randomUUID(),
      clareza,
      utilidade,
      repassaria,
      ...(c ? { comentario: c } : {}),
      consentimento: consent,
      ...(consent ? { ...(n ? { nome: n } : {}), ...(g ? { cargo: g } : {}), ...(e ? { empresa: e } : {}) } : {}),
    }).then((ok) => setStatus(ok ? 'sent' : 'error'));
  };

  return (
    <GlassPanel as="section" padding="lg" aria-labelledby={'av-t-' + uid}>
      <div className="esc-fb">
        <h2 className="esc-h2" id={'av-t-' + uid}>Avalie a cartilha</h2>

        {status === 'sent' ? (
          <p className="esc-msg esc-msg--ok" role="status"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg><span>Obrigado! Sua avaliação ajuda a melhorar a cartilha.</span></p>
        ) : (
          <>
            <p className="esc-body">Leva menos de um minuto. A avaliação é guardada separada de qualquer resposta do diagnóstico.</p>
            <fieldset>
              <legend>Clareza do material (1 a 5)</legend>
              <div className="esc-choices esc-choices--scale">
                {NOTAS.map((v) => <Opcao key={v} name={'av-clareza-' + uid} label={String(v)} checked={clareza === v} onPick={() => setClareza(v)} />)}
              </div>
            </fieldset>
            <fieldset>
              <legend>Utilidade para empresas (1 a 5)</legend>
              <div className="esc-choices esc-choices--scale">
                {NOTAS.map((v) => <Opcao key={v} name={'av-utilidade-' + uid} label={String(v)} checked={utilidade === v} onPick={() => setUtilidade(v)} />)}
              </div>
            </fieldset>
            <fieldset>
              <legend>Você repassaria a cartilha?</legend>
              <div className="esc-choices">
                {OPCOES_REPASSARIA.map((v) => <Opcao key={v} name={'av-repassaria-' + uid} label={v} checked={repassaria === v} onPick={() => setRepassaria(v)} />)}
              </div>
            </fieldset>
            <div className="esc-field esc-field--largo">
              <label htmlFor={'av-comentario-' + uid}>Comentário (opcional)</label>
              <textarea
                className="esc-input esc-input--area"
                id={'av-comentario-' + uid}
                rows={4}
                maxLength={LIMITE_COMENTARIO}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                aria-describedby={'av-conta-' + uid}
              />
              <p className="esc-small" id={'av-conta-' + uid}>{comentario.length} de {LIMITE_COMENTARIO} caracteres</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <label className="esc-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>Autorizo citar meu nome, cargo e empresa como avaliador(a) no relatório acadêmico do projeto.</span></label>
              {consent && (
                <>
                  <div className="esc-field">
                    <label htmlFor={'av-nome-' + uid}>Nome (opcional)</label>
                    <input className="esc-input" id={'av-nome-' + uid} type="text" autoComplete="name" maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} />
                  </div>
                  <div className="esc-field">
                    <label htmlFor={'av-cargo-' + uid}>Cargo (opcional)</label>
                    <input className="esc-input" id={'av-cargo-' + uid} type="text" autoComplete="organization-title" maxLength={80} value={cargo} onChange={(e) => setCargo(e.target.value)} />
                  </div>
                  <div className="esc-field">
                    <label htmlFor={'av-empresa-' + uid}>Empresa (opcional)</label>
                    <input className="esc-input" id={'av-empresa-' + uid} type="text" autoComplete="organization" maxLength={120} value={empresa} onChange={(e) => setEmpresa(e.target.value)} />
                  </div>
                </>
              )}
              <p className="esc-small">Opcional. Sem essa autorização, a avaliação vai sem nome, cargo ou empresa. Com ela, esses dados aparecem só na lista de avaliadores, nunca junto de resultados do diagnóstico. Saiba mais na <a className="esc-inline" href="/privacidade">política de privacidade</a>.</p>
            </div>
            {status === 'error' && (
              <p className="esc-msg" role="alert"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg><span>Não conseguimos enviar agora. Tente de novo em alguns minutos.</span></p>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
              <Button variant="secondary" onClick={enviarAvaliacao} disabled={!completo || status === 'sending'}>Enviar avaliação</Button>
              {!completo && <p className="esc-small">Responda as três primeiras perguntas para enviar.</p>}
            </div>
          </>
        )}
      </div>
    </GlassPanel>
  );
}
