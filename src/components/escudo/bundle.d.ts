import type * as React from 'react';

export type IconName = 'monitor' | 'sun' | 'moon' | 'menu' | 'close' | 'arrowRight' | 'arrowLeft' | 'critica' | 'vulneravel' | 'evolucao' | 'boa';
export interface IconProps { name: IconName; size?: number; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: the one main action of the screen; secondary: glass with border; ghost: text in accent-ink. Default primary. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** md = 44px tall (default), lg = 52px for hero and end-of-flow actions. */
  size?: 'md' | 'lg';
  /** Renders an <a> instead of a <button>. */
  href?: string;
  iconBefore?: IconName;
  iconAfter?: IconName;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface GlassPanelProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'aside' | 'li';
  /** strong = more opaque, for things that sit over content. Default base. */
  level?: 'base' | 'strong';
  /** md = space-5 (default), lg = space-7 with radius-xl, none = no padding. */
  padding?: 'none' | 'md' | 'lg';
  /** Lifts 2px with shadow-raised on hover. Only when the whole panel is a link or button target. */
  interactive?: boolean;
}
export declare function GlassPanel(props: GlassPanelProps): React.ReactElement;

export type ThemeChoice = 'system' | 'light' | 'dark';
export interface ThemeToggleProps {
  value?: ThemeChoice;
  defaultValue?: ThemeChoice;
  /** Receives the choice. The page applies it (data-theme on <html>) and stores it. */
  onChange?: (value: ThemeChoice) => void;
  /** Icons only, with aria-label. Use inside the NavBar. */
  compact?: boolean;
  label?: string;
  className?: string;
}
export declare function ThemeToggle(props: ThemeToggleProps): React.ReactElement;

export interface NavLink { label: string; href: string; current?: boolean }
export interface NavBarProps {
  links: NavLink[];
  /** The primary action, usually { label: 'Fazer o diagnóstico', href: '/diagnostico' }. Hidden on the diagnostic itself. */
  cta?: { label: string; href: string };
  /** Extra controls before the CTA, usually <ThemeToggle compact />. */
  actions?: React.ReactNode;
  /** Conteúdo da marca no menu (o logotipo). Sem ele, mostra o texto "Shield 4.0". */
  brand?: React.ReactNode;
  homeHref?: string;
  id?: string;
  className?: string;
}
export declare function NavBar(props: NavBarProps): React.ReactElement;

export type Answer = 'sim' | 'parcial' | 'nao' | 'nao-sei' | 'na';
export interface QuestionCardProps {
  /** Question ID from the question bank, e.g. "PR2". */
  id?: string;
  /** NIST CSF function in Portuguese, e.g. "Proteger". */
  functionName?: string;
  question: string;
  hint?: string;
  /** Shows "Não se aplica" (only for questions marked N/A in the bank). */
  allowNA?: boolean;
  step?: number;
  total?: number;
  value?: Answer | null;
  defaultValue?: Answer | null;
  onChange?: (value: Answer) => void;
  onBack?: () => void;
  onNext?: (value: Answer | null) => void;
  nextLabel?: string;
  className?: string;
}
export declare function QuestionCard(props: QuestionCardProps): React.ReactElement;

export type Band = 'critica' | 'vulneravel' | 'evolucao' | 'boa';
export interface ScoreBarProps {
  /** Function name, e.g. "Proteger". */
  label: string;
  /** 0–100. */
  score: number;
  /** Overrides the band computed from the score. */
  band?: Band;
  hideBadge?: boolean;
  className?: string;
}
export declare function ScoreBar(props: ScoreBarProps): React.ReactElement;

export interface RiskBadgeProps { band?: Band; score?: number; className?: string }
export declare function RiskBadge(props: RiskBadgeProps): React.ReactElement;

/** 0–39 critica, 40–59 vulneravel, 60–79 evolucao, 80–100 boa. */
export declare function bandFor(score: number): Band;

declare global {
  interface Window {
    Escudo: {
      Button: typeof Button; GlassPanel: typeof GlassPanel; ThemeToggle: typeof ThemeToggle; NavBar: typeof NavBar;
      QuestionCard: typeof QuestionCard; ScoreBar: typeof ScoreBar; RiskBadge: typeof RiskBadge; Icon: typeof Icon; bandFor: typeof bandFor;
    };
  }
}
