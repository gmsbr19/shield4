import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { EscRoot } from '@/components/EscRoot';
import { DESCRICAO, siteUrl } from '@/content/site';
import { SCRIPT_TEMA_HEAD } from '@/lib/tema';
import './globals.css';

// Baixadas no build e servidas pelo próprio site: nenhuma visita chama o Google Fonts.
const plexSans = IBM_Plex_Sans({ weight: ['400', '500', '600'], subsets: ['latin', 'latin-ext'], variable: '--font-plex-sans', display: 'swap' });
const plexMono = IBM_Plex_Mono({ weight: ['400', '500'], subsets: ['latin', 'latin-ext'], variable: '--font-plex-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'Shield 4.0 · Segurança digital na Indústria 4.0', template: '%s · Shield 4.0' },
  description: DESCRICAO,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Shield 4.0',
    title: 'Shield 4.0 · Segurança digital na Indústria 4.0',
    description: DESCRICAO,
    images: [{ url: '/ilustracoes/hero-pessoa-escudo.png', width: 691, height: 408, alt: '' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f6f8' },
    { media: '(prefers-color-scheme: dark)', color: '#091017' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA_HEAD }} />
        <noscript>
          <style>{'.esc-await .esc-reveal{animation:none;opacity:1}'}</style>
        </noscript>
      </head>
      <body>
        <EscRoot>{children}</EscRoot>
        <Analytics />
      </body>
    </html>
  );
}
