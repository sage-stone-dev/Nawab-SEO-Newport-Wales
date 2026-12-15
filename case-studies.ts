// Add REAL case studies here (with client permission). The page and homepage update automatically.
// Put screenshots in /public/case-studies/ and reference them as '/case-studies/name.webp'.
export type CaseStudy = {
  title: string;
  sector: string;
  timeline: string;
  problem: string;
  work: string;
  result: string;
  image?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  // Example shape (delete the comment markers and use your real data):
  // {
  //   title: 'Plumber in Rogerstone: from page 2 to the Map Pack',
  //   sector: 'Plumbing',
  //   timeline: '4 months',
  //   problem: 'Profile used the wrong primary category and had 6 reviews.',
  //   work: 'Fixed categories and services, added service pages, ran a review campaign.',
  //   result: 'Calls from the profile up from X to Y per month (Search Console and GBP screenshots).',
  //   image: '/case-studies/example.webp',
  // },
];
