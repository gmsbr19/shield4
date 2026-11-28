import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resultado do diagnóstico',
  openGraph: { title: 'Resultado do diagnóstico · Escudo 4.0' },
  // O resultado depende das respostas guardadas na aba de quem respondeu: não há o que indexar.
  robots: { index: false },
};

// O conteúdo vem do layout (componente Diagnostico), que lê as respostas do sessionStorage.
export default function PaginaResultado() {
  return null;
}
