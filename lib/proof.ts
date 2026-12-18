// ─────────────────────────────────────────────────────────────
// PROOF: the ONLY place to set your star rating and client numbers.
//
// Why it is built this way:
//  - Fake or unverifiable ratings can get a site penalised by Google, and since April 2025 UK law
//    (the DMCC Act) bans fake reviews. So a rating only shows on the site once it has a real
//    source name AND a review count. Nothing is shown until you fill these in.
//  - We never add "AggregateRating" schema for your own business. Google does not show stars
//    for self-written reviews of your own business, so it only creates risk.
//
// To switch the rating on, fill in ALL four fields below, for example:
//   rating: { value: 4.7, count: 38, source: 'Fiverr', url: 'https://www.fiverr.com/your-profile' }
// ─────────────────────────────────────────────────────────────

export const PROOF = {
  rating: {
    value: 4.7, // the rating you told us about
    count: 0, // number of real reviews behind it
    source: '', // where people can see them: 'Fiverr', 'Upwork', 'Google', 'Trustpilot', ...
    url: '', // link to the real review page
  },
  // Real number of clients you have worked with. Leave 0 to hide.
  clientsServed: 0,
  // Optional extras, shown only if filled in (real numbers only):
  projectsDone: 0,
  yearsExperience: 3,
  // Short real client quotes. Leave empty to hide. Needs permission from the client.
  testimonials: [] as { quote: string; name: string; business: string; url?: string }[],
};

export const ratingIsReal = () =>
  PROOF.rating.count > 0 && PROOF.rating.source.trim() !== '' && PROOF.rating.url.trim() !== '';

// Real Search Console numbers from one of Nawab's own projects (his own live site).
// Compared period: 17 Nov to 16 Dec 2026 vs 17 Aug to 16 Sep 2026. Update these when you have newer data.
export const OWN_PROJECT = {
  label: 'One of my own SEO projects',
  source: 'Google Search Console',
  now: { range: '17 Nov to 16 Dec 2026', clicks: '1.55K', impressions: '128K', position: '6.9', ctr: '1.2%' },
  before: { range: '17 Aug to 16 Sep 2026', clicks: '527', impressions: '36K', position: '9.5', ctr: '1.5%' },
  image: '/results/search-console-own-project.webp',
};
