import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shield 4.0',
    short_name: 'Shield 4.0',
    lang: 'pt-BR',
    start_url: '/',
    display: 'browser',
    background_color: '#091017',
    theme_color: '#091017',
    icons: [
      { src: '/marca/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/marca/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
