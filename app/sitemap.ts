import type { MetadataRoute } from 'next';
import { SITE, SERVICES, AREAS, POSTS, INDUSTRIES } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(SITE.updated);
  const u = (path: string, priority: number) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority,
  });
  return [
    u('', 1),
    u('/services', 0.9),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 0.9)),
    u('/areas', 0.8),
    ...AREAS.map((a) => u(`/areas/${a.slug}`, 0.7)),
    u('/industries', 0.8),
    ...INDUSTRIES.map((i) => u(`/industries/${i.slug}`, 0.7)),
    u('/case-studies', 0.7),
    u('/blog', 0.6),
    ...POSTS.map((p) => u(`/blog/${p.slug}`, 0.6)),
    u('/about', 0.6),
    u('/contact', 0.7),
    u('/free-checklist', 0.7),
    u('/glossary', 0.6),
    u('/privacy', 0.2),
  ];
}
