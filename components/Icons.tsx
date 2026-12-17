// Small inline icon set (stroke icons, 24px grid). Decorative: always aria-hidden.
const P: Record<string, React.ReactNode> = {
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  sparkle: <><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>,
  megaphone: <><path d="M3 11v3a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z" /><path d="M19 9a4 4 0 0 1 0 6" /></>,
  code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" /></>,
  pen: <><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" /><path d="M14 7l3 3" /></>,
  clipboard: <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4h6v3H9zM9 12h6M9 16h4" /></>,
  key: <><circle cx="8" cy="15" r="3.5" /><path d="m10.5 12.5 9-9M16 7l3 3M14 9l2 2" /></>,
  shield: <><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  whatsapp: <><path d="M4 20l1.2-4.1A8 8 0 1 1 8.2 18.9z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.500 6L20.500 7" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  star: <path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z" />,
};
export type IconName = keyof typeof P;
export default function Icon({ name, size = 22, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {P[name]}
    </svg>
  );
}
export const SERVICE_ICON: Record<string, IconName> = {
  'local-seo-newport': 'pin',
  'google-business-profile-optimisation': 'shield',
  'aeo-geo-ai-search-optimisation': 'sparkle',
  'google-ads-management': 'megaphone',
  'technical-and-on-page-seo': 'code',
  'seo-content-and-link-building': 'pen',
  'seo-audit': 'clipboard',
  'keyword-and-niche-research': 'key',
};
