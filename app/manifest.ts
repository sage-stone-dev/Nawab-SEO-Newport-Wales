import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nawab Khan | SEO Specialist',
    short_name: 'Nawab Khan',
    description: 'Local SEO, Google Business Profile and AI search help for Newport businesses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F5F7FB',
    theme_color: '#0B1B3A',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
