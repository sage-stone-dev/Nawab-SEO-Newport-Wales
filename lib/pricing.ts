// OPTIONAL: published pricing. Most Newport competitors hide prices, so showing them
// builds trust and filters out poor-fit enquiries. Leave the array empty to hide the section.
//
// To enable, fill in real prices you are happy to quote, for example:
//
// export const PRICING: Plan[] = [
//   {
//     name: 'Local Starter',
//     price: '£XXX',
//     period: 'per month',
//     for: 'One service area and a few core services',
//     features: ['Google Business Profile optimisation', 'On-page fixes for key pages', 'Citations', 'Monthly report'],
//   },
// ];

export type Plan = { name: string; price: string; period: string; for: string; features: string[]; featured?: boolean };

export const PRICING: Plan[] = [];
