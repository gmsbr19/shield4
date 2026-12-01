import { Logo } from '@/components/Logo';
import { GITHUB } from '@/content/site';

/* Rodapé, igual ao dos protótipos. */
export function Rodape() {
  return (
    <footer className="esc-footer">
      <div className="esc-footer__top">
        <div className="esc-footer__about">
          <p className="esc-brand" style={{ margin: '0 0 8px' }}><Logo /></p>
          <p className="esc-small">Shield 4.0 é feito por estudantes de Engenharia Civil e Engenharia Mecânica da Universidade Paulista (UNIP), com orientação do professor Álvaro Martins.</p>
          <p className="esc-small">Conteúdo educativo. Não substitui consultoria nem auditoria de segurança.</p>
        </div>
      </div>
      <nav aria-label="Rodapé">
        <ul className="esc-footer__links">
          <li><a className="esc-flink" href="/sobre">Sobre</a></li>
          <li><a className="esc-flink" href="/privacidade">Privacidade</a></li>
          <li><a className="esc-flink" href="/sobre#fontes">Fontes</a></li>
          <li><a className="esc-flink" href={GITHUB}>Código aberto (GitHub)</a></li>
        </ul>
      </nav>
      <p className="esc-footer__end">2026 · UNIP</p>
    </footer>
  );
}
