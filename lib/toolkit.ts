import type { IconName } from '@/components/Icons';

// What each tool is actually used for, in plain words.
export const TOOLKIT: { name: string; job: string; use: string; icon: IconName }[] = [
  { name: 'Ahrefs', job: 'Links and competitors', use: 'See who links to your rivals, which pages bring them traffic, and what is broken on your site.', icon: 'chart' },
  { name: 'Semrush', job: 'Rank tracking', use: 'Track where you show up in Google for the searches that matter, and spot gaps your competitors fill.', icon: 'search' },
  { name: 'Keywords Everywhere', job: 'Search demand', use: 'Check how many people search each phrase, and what related questions they ask.', icon: 'key' },
  { name: 'Google Search Console', job: 'Real Google data', use: 'See the exact searches that brought people to you, and whether Google has indexed your pages.', icon: 'clipboard' },
  { name: 'Google Ads', job: 'Paid search', use: 'Run and tidy paid campaigns, and use the search-term data to guide the free SEO work too.', icon: 'megaphone' },
  { name: 'Google Business Profile', job: 'Maps and calls', use: 'Edit your profile, then watch calls, direction requests and website taps.', icon: 'pin' },
  { name: 'ChatGPT', job: 'AI answer checks', use: 'Ask the questions your customers ask, and see which local businesses get named.', icon: 'sparkle' },
  { name: 'Claude', job: 'Drafting and fact checks', use: 'Help with outlines and first drafts. I check every fact and rewrite in your voice by hand.', icon: 'pen' },
];
