import type { Sec } from './types';
import { SERVICE_DEEP } from './services';
import { INDUSTRY_DEEP_A } from './industries-a';
import { INDUSTRY_DEEP_B } from './industries-b';
import { AREA_DEEP_A } from './areas-a';
import { AREA_DEEP_B } from './areas-b';
import { BLOG_EXTRA } from './blog-extend';
export { BLOG_NEW } from './blog-new';

export const INDUSTRY_DEEP = { ...INDUSTRY_DEEP_A, ...INDUSTRY_DEEP_B };
export const AREA_DEEP = { ...AREA_DEEP_A, ...AREA_DEEP_B };
export { SERVICE_DEEP };

// Insert the extra sections before a post's closing section, so the ending still reads as an ending.
export function extendSections(slug: string, base: Sec[]): Sec[] {
  const extra = BLOG_EXTRA[slug];
  if (!extra || !extra.length) return base;
  return [...base.slice(0, -1), ...extra, ...base.slice(-1)];
}
