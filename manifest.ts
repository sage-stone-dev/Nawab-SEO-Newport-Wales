import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nawab Khan | Local SEO Newport',
    short_name: 'Nawab Khan SEO',
    description: 'Local SEO, Google Business Profile and AI search help for Newport businesses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F4F6F5',
    theme_color: '#10242B',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
