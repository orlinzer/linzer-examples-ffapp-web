import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Linzer Hub',
    short_name: 'LinzerHub',
    description: 'Multi-tenant collaborative workspace, offline sync, and privacy-first operations hub.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#4338ca',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
