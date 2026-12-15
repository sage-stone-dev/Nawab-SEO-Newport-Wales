export type Source = { title: string; url: string };

export const SRC = {
  rank: { title: 'Google: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091' },
  guide: { title: 'Google: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177' },
  ai: { title: 'Google Search Central: Optimizing your website for generative AI features', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
  starter: { title: 'Google Search Central: SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
} satisfies Record<string, Source>;

export const SERVICE_SOURCES: Record<string, Source[]> = {
  'local-seo-newport': [SRC.rank, SRC.guide],
  'google-business-profile-optimisation': [SRC.guide, SRC.rank],
  'aeo-geo-ai-search-optimisation': [SRC.ai, SRC.starter],
  'technical-and-on-page-seo': [SRC.starter],
  'seo-content-and-link-building': [SRC.starter],
  'keyword-and-niche-research': [SRC.starter],
  'seo-audit': [SRC.rank, SRC.starter],
};
