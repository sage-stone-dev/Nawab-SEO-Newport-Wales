import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// AI crawlers are allowed on purpose: this site wants to be cited (GEO).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'], allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
