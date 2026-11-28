// Textos comuns a todas as páginas ("Elementos comuns" do mapa do site).
export const DESCRICAO =
  'Entenda os riscos digitais da indústria conectada e descubra, em 5 minutos, onde a sua empresa precisa de atenção. Projeto de extensão da UNIP.';

// Endereço público do site. Na Vercel vem do domínio de produção do projeto; localmente, do servidor de dev.
export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return 'http://localhost:3000';
}
