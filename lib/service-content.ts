export type Section = { h: string; p: string[]; list?: string[] };

// Long-form content for the two core services. Keys are service slugs.
export const SERVICE_SECTIONS: Record<string, Section[]> = {
  'local-seo-newport': [
    {
      h: 'How Google picks who gets the map spots',
      p: [
        'Why does one business show up above another? Google says local results come mainly from three things: relevance, distance and prominence.',
        'Relevance is how well you match the search. Distance is how close you are to the person. Prominence is how well known you are, partly from reviews and links from other websites. You cannot change distance. You can work on the other two.',
        'One more thing worth knowing. Google says there is no way to pay for a better local ranking. Real work is the only route.',
      ],
      list: [
        'Relevance: your categories, services, descriptions and the words on your pages',
        'Prominence: reviews, ratings, replies, links and mentions',
        'Website: fast on phones, clear local pages, matching contact details',
        'Behaviour: calls and direction requests that show people choose you',
      ],
    },
    {
      h: 'How I work, step by step',
      p: ['Four steps, always in the same order, so you know where we are.'],
      list: [
        'Audit: I check your profile, website, listings and the three businesses winning your searches.',
        'Plan: I research the searches, then give you a fix list with the quick wins first.',
        'Build: I fix the profile, repair the website, write the pages and tidy the listings.',
        'Track: each month I show you calls, clicks and what to do next.',
      ],
    },
    {
      h: 'What a normal month looks like',
      p: ['Local SEO is steady work, not a one-off fix. Most months include:'],
      list: [
        'Checking where you show up for your main Newport searches',
        'Profile updates, new photos and posts',
        'New or better pages, based on what people search',
        'Review requests and reply templates',
        'Listings and local links',
        'A short report in plain English',
      ],
    },
    {
      h: 'Why Newport businesses get stuck',
      p: ['When I audit a business, I often find a few simple causes.'],
      list: [
        'The main category is wrong or too wide',
        'The website has one page for everything, not one per service',
        'The name, address or phone differs on different sites',
        'Few reviews, or reviews nobody replies to',
        'Rivals have more photos, posts and local mentions',
        'The site is slow on phones',
      ],
    },
    {
      h: 'Is this right for you?',
      p: [
        'Local SEO suits businesses that serve people in a certain area and want calls, bookings or visits. Think trades, clinics, cafes, salons, shops and professional firms.',
        'It is not for you if you need results in a few days, or want a guaranteed ranking. Nobody honest can promise that. If ads suit your timing better, I will tell you.',
      ],
    },
  ],
  'google-business-profile-optimisation': [
    {
      h: 'Why your profile matters so much',
      p: [
        'Search "barber Newport" on your phone. The map and three listings appear before anything else. Those listings come from Google Business Profiles (the free listing once called Google My Business, or GMB).',
        'For many local businesses, a complete and trusted profile is the quickest way to get more calls.',
      ],
    },
    {
      h: 'Who can have a profile?',
      p: [
        'Google says a business can have a profile if it has a place customers can visit, or if it travels to customers where they are.',
        'If you only work online, or only have a mailbox or virtual office, you do not qualify. Better to know that now than get suspended later.',
      ],
    },
    {
      h: 'What I fix on your profile',
      p: ['A full clean-up covers every part Google reads.'],
      list: [
        'Your main category and a few extras. Google says to use as few categories as possible, and to pick ones that say what you are, not what you sell.',
        'Your services, each with a short, clear note',
        'A description in plain words, with no keyword stuffing',
        'Opening hours, including holidays',
        'Your website, phone number and booking link',
        'Photos, a logo and, if you have it, a short video',
        'Posts and answers to common questions',
      ],
    },
    {
      h: 'Name, address and service area: the rules',
      p: ['These three cause most suspensions, so we get them right.'],
      list: [
        'Name: use your real business name, the one on your sign and website. Do not add keywords, taglines or phone numbers.',
        'Address: use a real address. Virtual offices and remote mailboxes are not allowed.',
        'Service area: if you go to customers, use one profile for your base, set a service area and hide your address. Google says the area should not stretch much beyond about 2 hours of driving from where you are based.',
      ],
    },
    {
      h: 'Reviews: the honest way',
      p: [
        'Reviews help your standing, and Google says more reviews and good ratings help. So how do you get them the right way?',
        'Ask every customer, not just the happy ones. Keep the ask simple, like a short link or a QR code. Never pay for reviews or give discounts or freebies for them. Never write your own or use more than one account. Google can remove reviews and penalise profiles for this.',
        'Then reply to every review, good or bad, in a calm and friendly way. Replies show you care.',
      ],
    },
    {
      h: 'If your profile is suspended',
      p: [
        'A suspension is scary, but often fixable. Common causes are a wrong business name, an address that does not qualify or a category problem.',
        'I find the cause, fix it, and send Google a clear request with the right proof. I cannot promise Google will say yes, but I will not guess blindly.',
      ],
    },
  ],
};
