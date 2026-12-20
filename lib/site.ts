import { extendSections, BLOG_NEW } from './deep';
// ─────────────────────────────────────────────────────────────
// Single source of truth for the whole site.
// Edit this file to change contact details, services and FAQs.
// Areas live in lib/areas.ts, industries in lib/industries.ts.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Nawab Khan',
  brand: 'Nawab Khan | SEO Specialist',
  // Set NEXT_PUBLIC_SITE_URL once you own a domain (e.g. https://nawabkhan.com).
  // Until then, Vercel's own production URL is used automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://nawabkhan.vercel.app'),
  email: 'nawabkhanpk74@gmail.com',
  whatsappDisplay: '+92 330 6418738',
  whatsappNumber: '923306418738',
  jobTitle: 'Local SEO, AEO & GEO Specialist',
  city: 'Newport',
  welshName: 'Casnewydd',
  region: 'South Wales',
  tagline: 'Local SEO, Google Business Profile and AI search help for Newport businesses.',
  description:
    'Nawab Khan is a local SEO specialist helping Newport, Wales businesses show up on Google Maps and in AI search. Google Business Profile, on-page SEO, AEO, GEO and Google Ads.',
  // Add real profile URLs here. They feed the Person schema (good for GEO/entity trust).
  sameAs: [] as string[],
  // Dates shown on posts/schema. Update when you edit content.
  updated: '2026-12-14',
};

export const waLink = (text?: string) =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/areas', label: 'Newport areas' },
  { href: '/free-checklist', label: 'Free checklist' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export const TOOLS = [
  'Ahrefs',
  'Semrush',
  'Keywords Everywhere',
  'Google Search Console',
  'Google Business Profile',
  'ChatGPT',
  'Claude',
];

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  short: string;
  intro: string;
  includes: string[];
  keywords: string[];
  faqs: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: 'local-seo-newport',
    title: 'Local SEO',
    h1: 'Local SEO for Newport businesses',
    metaTitle: 'Local SEO Newport | Show Up on Google Maps',
    metaDescription:
      'Local SEO for Newport, Wales businesses. Show up on Google Maps and local search, with simple reports on calls and enquiries.',
    short: 'Get found on Google Maps and in local search when Newport customers look for what you sell.',
    intro:
      'Ever searched "plumber near me" and noticed that only three businesses get a spot on the map? Those three get most of the calls. Local SEO (the work that helps you show up in local searches) is how you try to be one of them. I look at your Google profile, your website and what people say about you, then fix what holds you back.',
    includes: [
      'Search research: what Newport customers really type in',
      'A look at the three businesses that beat you today, and why',
      'Pages for each service and area you cover, written in plain words',
      'Matching business details (name, address, phone) across the web',
      'A simple plan for getting more genuine reviews',
      'A monthly report on calls, clicks and enquiries',
    ],
    keywords: [
      'local SEO Newport',
      'SEO Newport Wales',
      'local SEO services Newport',
      'SEO consultant Newport',
      'Map Pack ranking Newport',
    ],
    faqs: [
      {
        q: 'How long does local SEO take in Newport?',
        a: 'Many businesses see first movement in about 8 to 12 weeks. Getting into the top three in a busy trade can take 3 to 6 months or more. Nobody can promise a date, because Google decides. What I can promise is steady work and honest reports.',
      },
      {
        q: 'Do I need a website for local SEO?',
        a: 'It helps a lot. A Google profile alone can show up. But a website with a page for each service and area gives Google more to read and gives customers more reasons to trust you.',
      },
    ],
  },
  {
    slug: 'google-business-profile-optimisation',
    title: 'Google Business Profile',
    h1: 'Google Business Profile (GMB) help in Newport',
    metaTitle: 'Google Business Profile Newport | GBP & GMB Help',
    metaDescription:
      'Google Business Profile (GMB) help for Newport businesses. Fix your categories, services, photos and reviews, and follow Google\'s rules.',
    short: 'A complete, honest and active Google profile, set up the way Google wants it.',
    intro:
      'Picture a customer standing outside, phone in hand, looking for a business like yours. What do they see first? Your Google Business Profile (the free listing that used to be called Google My Business, or GMB). It shows your hours, photos, reviews and a call button. If it is half empty, they tap the next one. I make sure yours is complete, correct and follows Google\'s rules.',
    includes: [
      'A full check of your profile against Google\'s rules',
      'The right categories, using as few as possible',
      'Your real business name and a real address, set up properly',
      'Services, hours, photos and a clear description',
      'A service area that fits how far you really travel',
      'A safe way to ask for reviews, plus reply templates',
      'Help with suspensions and verification',
    ],
    keywords: [
      'Google Business Profile Newport',
      'GMB optimisation Newport',
      'Google Maps ranking Newport',
      'Google My Business expert Newport',
      'Google Business Profile management',
    ],
    faqs: [
      {
        q: 'What is the difference between GMB and Google Business Profile?',
        a: 'They are the same thing. Google My Business (GMB) was renamed Google Business Profile (GBP) in 2021. People still search both names, so you will see both here.',
      },
      {
        q: 'Can you fix a suspended Google Business Profile?',
        a: 'Often, yes. Most suspensions come from a rule problem, like a wrong business name, a bad address or the wrong category. I find the cause, fix it, then ask Google to look again with the right proof. I cannot promise Google will agree.',
      },
    ],
  },
  {
    slug: 'aeo-geo-ai-search-optimisation',
    title: 'AEO & GEO (AI search)',
    h1: 'AEO and GEO: be easy for AI tools to find and trust',
    metaTitle: 'AEO & GEO Newport | AI Search Help for Local Business',
    metaDescription:
      'Help for Newport businesses to appear correctly in ChatGPT, Gemini, Perplexity and Google AI answers. Honest advice, no magic tricks.',
    short: 'Check what AI tools say about you, fix what is wrong, and make your pages clear and easy to quote.',
    intro:
      'Try this. Ask ChatGPT, "Who is a good electrician in Newport?" What does it say? More people ask questions like this every month. AEO (Answer Engine Optimisation) and GEO (Generative Engine Optimisation) are names for helping your business show up in those answers. Here is the honest bit. Google says this is still just good SEO, and nobody can control what an AI tool says. So I focus on the things that help: clear pages, true facts and useful answers.',
    includes: [
      'An AI check: what ChatGPT, Gemini and Perplexity say about you today',
      'Fixing wrong or old facts about your business, where you can',
      'Pages with short, clear answers under each question',
      'The same business facts on your site, profile and directories',
      'Checks that Google can find and read your pages',
      'Structured data (code that labels your page content) for rich results',
      'A re-check every three months, because AI answers change',
    ],
    keywords: [
      'AEO services',
      'GEO services UK',
      'AI search optimisation Newport',
      'generative engine optimisation',
      'AI Overviews local business',
    ],
    faqs: [
      {
        q: 'What is the difference between SEO, AEO and GEO?',
        a: 'SEO helps your pages show up in search. AEO shapes pages so they give quick, clear answers. GEO is about being a source AI tools use in their answers. Google says its AI features still rely on normal SEO, so all three share the same base: helpful, clear and honest pages.',
      },
      {
        q: 'Can you make ChatGPT recommend my business?',
        a: 'No, and be careful of anyone who says they can. AI answers change often and nobody controls them. What I can do is make your facts clear and correct, so you are easier to find and less likely to be described wrongly.',
      },
    ],
  },
  {
    slug: 'google-ads-management',
    title: 'Google Ads',
    h1: 'Google Ads for Newport businesses',
    metaTitle: 'Google Ads Newport | Local PPC Management',
    metaDescription:
      'Google Ads for Newport businesses. Campaigns built on real search research and tracked to calls and enquiries, not just clicks.',
    short: 'Paid ads that can bring calls this week, while your SEO grows for the long run.',
    intro:
      'SEO is like planting a tree. It takes time. Google Ads is like lighting a fire. You get heat fast, but it stops when you stop feeding it. If you need calls soon, ads can help. I set them up for Newport and the places you serve, and I track calls and form fills, so you know what your money is doing.',
    includes: [
      'Account setup with Newport-only targeting',
      'Keyword research, plus words to block so you do not pay for the wrong clicks',
      'Ad wording that matches what people search',
      'Call and form tracking, so you see real enquiries',
      'A budget you set, and checks every week',
      'A short monthly report with no jargon',
    ],
    keywords: [
      'Google Ads Newport',
      'PPC management Newport',
      'Google Ads for local business',
      'local PPC Wales',
    ],
    faqs: [
      {
        q: 'How much should I spend on Google Ads in Newport?',
        a: 'It depends on your trade. Some clicks cost pennies and some cost many pounds. I check the likely cost per click in Semrush or Ahrefs first, then we pick a budget you are happy with. Start small, learn what an enquiry costs, then decide.',
      },
    ],
  },
  {
    slug: 'technical-and-on-page-seo',
    title: 'Technical & on-page SEO',
    h1: 'Technical and on-page SEO fixes',
    metaTitle: 'Technical & On-Page SEO Newport | Website SEO Fixes',
    metaDescription:
      'Technical SEO and on-page fixes for Newport websites: speed, mobile, titles, headings and links. A plain-English list of what to fix first.',
    short: 'A fast website that Google can read, with pages that match what Newport customers search.',
    intro:
      'Is your website a shop with the door stuck shut? If Google cannot read your pages, or they load slowly on a phone, customers and search engines both walk away. Technical SEO (the behind-the-scenes health of your site) and on-page SEO (the words and headings on each page) fix that. I find the problems and tell you what to fix first.',
    includes: [
      'A full site check using Ahrefs or Semrush',
      'Speed and mobile checks',
      'Page titles, headings and descriptions that fit real searches',
      'Links between your own pages, so people and Google can find things',
      'A check of structured data and your sitemap',
      'Clean-up of duplicate or very thin pages',
      'A fix list in plain English, with the biggest wins first',
    ],
    keywords: [
      'technical SEO audit Newport',
      'on-page SEO Newport',
      'SEO audit Wales',
      'website SEO fixes',
    ],
    faqs: [
      {
        q: 'What do I get from a technical SEO check?',
        a: 'A list of problems, put in order of how much they matter, with simple steps to fix each one. It covers speed, mobile, page titles, links and anything stopping Google from reading your site.',
      },
    ],
  },
  {
    slug: 'seo-content-and-link-building',
    title: 'Content & off-page SEO',
    h1: 'SEO content writing and link building',
    metaTitle: 'SEO Content Writing & Link Building Newport',
    metaDescription:
      'SEO content writing and off-page SEO for Newport businesses: useful service pages, blog posts, listings and good local links.',
    short: 'Useful pages and real mentions that show people you are the genuine local choice.',
    intro:
      'What do your customers ask before they ring you? How much does it cost? How long will it take? Good content answers those questions before anyone has to ask. Off-page SEO (things that happen outside your website) means other trusted sites mention or link to you. I write the pages, and I help you earn the mentions, the honest way.',
    includes: [
      'Niche and keyword research, so we write about what people search',
      'Service, area and FAQ pages in plain, friendly words',
      'Blog posts that answer real customer questions',
      'Business listings (called citations) with matching details',
      'Local link ideas: chambers of commerce, suppliers, sponsorships and local news',
      'AI helps with research and first drafts, then I edit and fact-check every page',
    ],
    keywords: [
      'SEO content writing Newport',
      'link building UK local',
      'local citations Wales',
      'niche research',
      'keyword research service',
    ],
    faqs: [
      {
        q: 'Do you use AI to write the content?',
        a: 'I use AI tools like ChatGPT and Claude to help with research and rough drafts. Then I rewrite, check the facts and add real local detail. Google says it is fine to use AI as long as the content is helpful and honest, so that is my rule.',
      },
    ],
  },
  {
    slug: 'seo-audit',
    title: 'SEO audit',
    h1: 'Free local SEO audit for Newport businesses',
    metaTitle: 'Free SEO Audit Newport | Profile & Website Check',
    metaDescription:
      'Get a free local SEO audit for your Newport business. I check your Google profile, website and competitors, then list the fixes in order.',
    short: 'A plain-English check of your profile, website and rivals, with the fixes in order.',
    intro:
      'Not sure why the phone is quiet? The audit is how I find out. I look at your Google profile, your website and the businesses that beat you. Then I send you a short list of what to fix, biggest wins first. You can do it yourself, ask me to help, or do nothing. No pressure.',
    includes: [
      'A check of your Google Business Profile against Google\'s rules',
      'A website check for speed, mobile and page basics',
      'A look at your name, address and phone across the web',
      'A look at your reviews and how you reply',
      'A comparison with the three businesses ahead of you',
      'A check of what AI tools say about your business',
      'A fix list with quick wins first',
    ],
    keywords: ['SEO audit Newport', 'free SEO audit', 'local SEO audit', 'Google Business Profile audit'],
    faqs: [
      {
        q: 'Is the audit really free?',
        a: 'Yes. The first audit is free, so you can see what your business needs. You do not have to buy anything after.',
      },
      {
        q: 'What do you need from me to start?',
        a: 'Your website address or Google profile link, the type of business you run, and the areas you cover. Send them on WhatsApp or use the form.',
      },
    ],
  },
  {
    slug: 'keyword-and-niche-research',
    title: 'Keyword & niche research',
    h1: 'Keyword and niche research for local businesses',
    metaTitle: 'Keyword & Niche Research UK | Local Keywords',
    metaDescription:
      'Keyword and niche research for UK local businesses, using Ahrefs, Semrush and Keywords Everywhere. Find searches that bring customers, not just visitors.',
    short: 'Find the exact words Newport customers type, and which ones are worth going after.',
    intro:
      'Would you rather show up for a search nobody makes, or one that brings a customer tomorrow? Keyword research finds the words people type into Google. It tells you which ones are worth it. Niche research is a close look at your type of business. It shows what your rivals do well and where they slip. Together they give you a clear plan before you write a single page.',
    includes: [
      'A close look at your niche and the businesses in it',
      'Keyword lists by service and area, from Ahrefs, Semrush and Keywords Everywhere',
      'Search intent (what the person really wants): ready to buy, or just looking',
      'A map of which keyword belongs on which page',
      'Questions people ask, for FAQs and answer pages',
      'Keyword priorities for content and for Google Ads',
    ],
    keywords: ['keyword research service', 'niche research', 'local keyword research', 'SEO keyword research UK'],
    faqs: [
      {
        q: 'Why does keyword research matter for a small local business?',
        a: 'It stops you wasting time on pages nobody searches for. In a smaller city like Newport, a few well-chosen searches and area names can bring more customers than a long list of broad words.',
      },
    ],
  },
];

export * from './areas';
export * from './industries';

export const HOME_FAQS: Faq[] = [
  {
    q: 'What does a local SEO specialist in Newport do?',
    a: 'I help nearby customers find your business on Google Maps, Google Search and AI tools. I fix your Google profile, improve your web pages, tidy your business listings, help you get genuine reviews and show you the results every month.',
  },
  {
    q: 'How much does local SEO cost in Newport?',
    a: 'It depends on your trade, how busy your market is and how many areas you want to cover. You get a free audit first, so you know what you need and what it would cost before you pay anything.',
  },
  {
    q: 'How long until I show up in the Google Map Pack?',
    a: 'Often you will see some movement in 8 to 12 weeks. Reaching the top three in a busy trade can take 3 to 6 months or longer. Nobody can promise a date. Fixing a weak Google profile is usually the quickest win.',
  },
  {
    q: 'Are you based in Newport?',
    a: 'No. I work from Pakistan and help Newport businesses online. Local SEO is done through your Google profile, website, listings and reviews, so I do not need to sit in the city. I learn how Newport searches, and we can talk by phone, WhatsApp or video at times that suit the UK.',
  },
  {
    q: 'What should I send for the free audit?',
    a: 'Three things: your website address (or Google profile link), what kind of business you run, and the areas you cover. A photo of nothing, no logins. If I ever need access later, I will ask, and you stay the owner.',
  },
  {
    q: 'How will I know it is working?',
    a: 'Every month you get a short report. It shows phone calls, direction requests, website enquiries and where you show up in search. I explain what moved, what did not and what I plan next. If something is not working, I will say so.',
  },
  {
    q: 'Do you work with businesses outside Newport?',
    a: 'Newport and nearby South Wales is my focus, including Caerleon, Cwmbran, Cardiff and Pontypool. Other UK places are possible. Send me a message and we will see.',
  },
  {
    q: 'What is AEO and GEO?',
    a: 'They are short names for helping your business show up in AI answers from tools like ChatGPT, Gemini and Google AI Overviews. Google says this is still just good SEO. So I focus on clear pages, true facts and helpful answers, and I check what AI tools say about you.',
  },
  {
    q: 'Which tools do you use?',
    a: 'Ahrefs, Semrush and Keywords Everywhere for research. Google Search Console and Google Business Profile for real results. ChatGPT and Claude help me with research and rough drafts, and I always edit and fact-check the final work.',
  },
  {
    q: 'Do I have to sign a long contract?',
    a: 'No. You can start with a one-off audit, and ongoing work can run month by month. Local SEO takes time, so I will be honest about what is working.',
  },
  {
    q: 'Should I hire a freelance specialist or an SEO agency?',
    a: 'A specialist is a good fit if you want to deal with the person doing the work and keep things flexible. An agency can suit bigger jobs that need web design, branding and a bigger team. If you need that, I will tell you straight.',
  },
  {
    q: 'Can you guarantee a number one spot on Google?',
    a: 'No, and nobody honest can. Google says there is no way to pay for a better local ranking. What I can promise is a clear plan, good methods, honest reports and steady work.',
  },
  {
    q: 'Is local SEO better than Google Ads?',
    a: 'They do different jobs. Ads can bring enquiries fast, but stop when you stop paying. Local SEO builds slowly and keeps working. Many Newport businesses fix their Google profile first, then add ads if they need calls sooner.',
  },
  {
    q: 'Do I own my Google profile and website?',
    a: 'Yes. Your profile, website and analytics stay in your name. I am added as a helper. If we stop working together, you keep everything.',
  },
];

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  keyword: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  sources?: { title: string; url: string }[];
};

const SRC_RANK = { title: 'Google: Tips to improve your local ranking on Google', url: 'https://support.google.com/business/answer/7091' };
const SRC_GUIDE = { title: 'Google: Guidelines for representing your business on Google', url: 'https://support.google.com/business/answer/3038177' };
const SRC_REVIEWS = { title: 'Google: Prohibited and restricted content (reviews)', url: 'https://support.google.com/contributionpolicy/answer/7400114' };
const SRC_AI = { title: 'Google Search Central: Optimizing your website for generative AI features', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' };

const BASE_POSTS: Post[] = [
  {
    slug: 'how-to-rank-in-google-map-pack-newport',
    title: 'How to get into the Google Map Pack in Newport',
    description:
      'A simple guide for Newport businesses who want to show up in the top three Google Maps results. What to fix, in what order.',
    date: '2026-12-14',
    keyword: 'how to rank in Google Map Pack Newport',
    sections: [
      {
        h: 'First, what is the Map Pack?',
        p: [
          'Search "dentist Newport" and look at the top of the page. You will see a map and three businesses. That is the Map Pack. Those three get a big share of the calls.',
          'Want to be one of them? There is no secret button. But there is a clear list of jobs, and most businesses have not done them all.',
        ],
      },
      {
        h: 'The jobs, in order',
        p: ['Start at the top. The first few give the quickest wins.'],
        list: [
          'Claim and verify your Google profile, so Google knows it is really yours.',
          'Pick the best main category. Use as few categories as you can.',
          'List your services and write a clear description in everyday words.',
          'Add real photos of your work, your team and your place.',
          'Ask every customer for a genuine review, and reply to each one.',
          'Make your name, address and phone number match everywhere.',
          'Build a page on your website for each main service and area.',
          'Check your calls and direction requests every month.',
        ],
      },
      {
        h: 'Where Newport businesses trip up',
        p: [
          'Adding keywords to your business name looks clever, but it can get your profile suspended. Using a fake or virtual address breaks Google\'s rules too. And copying one page for every area gives Google nothing new to read.',
          'The good news? Each of these is fixable. An audit shows you which ones hit you.',
        ],
      },
    ],
    sources: [SRC_RANK, SRC_GUIDE],
  },
  {
    slug: 'how-google-ranks-local-businesses',
    title: 'How Google ranks local businesses: relevance, distance and prominence',
    description:
      'Google uses three main things to order local results. Here is what they mean, what you can change and why you cannot pay for a better spot.',
    date: '2026-12-14',
    keyword: 'how Google ranks local businesses',
    sections: [
      {
        h: 'Three words that explain most of it',
        p: [
          'Ever wondered why one café shows up above another? Google says local results come mainly from three things: relevance, distance and prominence. Let\'s take them one at a time.',
        ],
      },
      {
        h: 'Relevance: do you match the search?',
        p: [
          'Relevance means how well your profile fits what the person typed. Google says a complete profile with detailed information helps it understand what you do.',
          'So fill in everything. Categories, services, hours and description. A half-empty profile is a half-answered question.',
        ],
      },
      {
        h: 'Distance: how close are you?',
        p: [
          'Distance means how far you are from the person searching. If they do not share their location, Google uses what it knows about where they are.',
          'You cannot move your shop for a search. But you can make sure your address or service area is true and clear. That is a rule, not a trick.',
        ],
      },
      {
        h: 'Prominence: how well known are you?',
        p: [
          'Prominence is how well known you are. Google says this comes partly from how many websites link to you and how many reviews you have. More reviews and good ratings help.',
          'This is the slow one. It grows when you do good work and people say so.',
        ],
      },
      {
        h: 'What you can control, and what you cannot',
        p: ['Here is the quick split.'],
        list: [
          'You can control: your profile, photos, replies to reviews, your website and your listings.',
          'You cannot control: where each searcher is standing, or what your rivals do.',
          'You cannot buy it: Google says there is no way to request or pay for a better local ranking.',
        ],
      },
      {
        h: 'So what should you do first?',
        p: [
          'Verify your profile and fill in every field. Then add photos and reply to reviews. Those are the tips Google itself gives. After that, build your website and your reputation, one honest step at a time.',
        ],
      },
    ],
    sources: [SRC_RANK, SRC_GUIDE],
  },
  {
    slug: 'seo-vs-aeo-vs-geo',
    title: 'SEO, AEO and GEO: what they mean for a local business',
    description:
      'SEO, AEO and GEO explained in plain words, plus what Google says about AI search and what to do about it.',
    date: '2026-12-14',
    keyword: 'SEO vs AEO vs GEO',
    sections: [
      {
        h: 'Three short names, one big question',
        p: [
          'You may have seen "AEO" and "GEO" pop up lately. Do you need new things on top of SEO? Let\'s clear it up.',
        ],
      },
      {
        h: 'What each one means',
        p: ['Here is each one in a line.'],
        list: [
          'SEO (Search Engine Optimisation): helping your pages show up in search.',
          'AEO (Answer Engine Optimisation): giving short, clear answers that search tools can use.',
          'GEO (Generative Engine Optimisation): trying to be a source that AI tools such as ChatGPT use when they write an answer.',
        ],
      },
      {
        h: 'What Google says',
        p: [
          'Google says that optimising for its AI features is still SEO. There is no special trick. Its advice is simple. Write helpful, original content. Keep it correct and up to date. Use clear headings. Make sure Google can find and read your pages.',
          'Google also says its search does not use llms.txt files or special AI markup. And you do not need to chop your pages into tiny pieces.',
        ],
      },
      {
        h: 'What about ChatGPT and other tools?',
        p: [
          'Other AI tools work in their own ways, and they change often. So no one can promise you a mention. What helps is being clear, correct and easy to find.',
        ],
      },
      {
        h: 'Do this month',
        p: ['Try these small steps.'],
        list: [
          'Put a short, clear answer under each question on your service pages.',
          'Make your Google profile match your website exactly.',
          'Ask ChatGPT, Gemini and Perplexity the questions your customers ask.',
          'Write down what they say about you. That is your starting point.',
        ],
      },
    ],
    sources: [SRC_AI],
  },
  {
    slug: 'google-business-profile-checklist-newport',
    title: 'Google Business Profile checklist for Newport businesses',
    description:
      'A simple checklist to set up your Google Business Profile (GMB) the right way: name, address, categories, photos and posts.',
    date: '2026-12-14',
    keyword: 'Google Business Profile checklist',
    sections: [
      {
        h: 'Start with the rules',
        p: [
          'Most profile trouble starts with a small mistake at the start. These basics keep you safe.',
        ],
        list: [
          'Use your real business name, the one on your sign and website. No extra keywords.',
          'Use a real address. Virtual offices and remote mailboxes are not allowed.',
          'Travel to customers? Set a service area and hide your address.',
          'Keep your service area within about 2 hours of driving from where you are based.',
          'Pick as few categories as you can, ones that say what you are.',
        ],
      },
      {
        h: 'Fill in the details',
        p: ['A full profile is easier for Google and for customers.'],
        list: [
          'Add your hours, including holidays.',
          'Add your website and phone number.',
          'List each service with a short note.',
          'Write a clear description in everyday words.',
          'Add real photos and, if you can, a short video.',
        ],
      },
      {
        h: 'Keep it alive',
        p: [
          'Reply to each review, good or bad, in a calm and friendly way. Add a post now and then. Check your numbers each month: calls, direction requests and the searches that found you.',
          'A live profile tells Google, and customers, that you are open for business.',
        ],
      },
    ],
    sources: [SRC_GUIDE, SRC_RANK],
  },
  {
    slug: 'how-much-does-seo-cost-in-newport',
    title: 'How much does SEO cost in Newport?',
    description:
      'What changes the price of local SEO in Newport, what to ask before you pay, and how to compare quotes.',
    date: '2026-12-14',
    keyword: 'how much does SEO cost Newport',
    sections: [
      {
        h: 'The honest answer',
        p: [
          'It depends. That is not a dodge. A plumber in a quiet area and a solicitor in the city centre need very different amounts of work.',
          'As of December 2026, at least one Newport firm lists local SEO packages from a few hundred pounds a month plus VAT, with a six-month minimum. Many others do not show prices at all. So always ask what you get.',
        ],
      },
      {
        h: 'What moves the price',
        p: ['These things change a quote the most.'],
        list: [
          'How busy your trade is.',
          'How many services and areas you want to cover.',
          'How much work your profile and website need today.',
          'Whether you also need new pages, writing and links.',
          'How many branches you have.',
        ],
      },
      {
        h: 'Questions to ask before you pay',
        p: ['A good provider will answer all of these plainly.'],
        list: [
          'What exactly do I get each month?',
          'Will I own my Google profile, website and accounts?',
          'Is there a minimum term? What if I want to stop?',
          'How will you show results: calls, or only rankings?',
          'Do you ever pay for or fake reviews? (The answer must be no.)',
        ],
      },
      {
        h: 'Watch out for promises',
        p: [
          'Google says there is no way to pay for a better local ranking. If someone guarantees you the top spot, walk away.',
        ],
      },
    ],
    sources: [SRC_RANK],
  },
  {
    slug: 'seo-freelancer-or-agency-newport',
    title: 'SEO specialist or agency in Newport: which to choose?',
    description:
      'The honest differences between hiring a one-person SEO specialist and an agency for a Newport business.',
    date: '2026-12-14',
    keyword: 'SEO agency or freelancer Newport',
    sections: [
      {
        h: 'Quick answer',
        p: [
          'Want to talk to the person doing the work, with simple monthly terms? A specialist suits you. Need a new website, branding and social media done together? An agency may suit you better.',
        ],
      },
      {
        h: 'Where a specialist shines',
        p: ['Here is what you usually get.'],
        list: [
          'You talk to the person doing the work, not a go-between.',
          'One clear focus, like local search.',
          'Flexible month-by-month terms are easier to offer.',
          'Often less overhead in the price.',
        ],
      },
      {
        h: 'Where an agency shines',
        p: ['An agency can be the better pick when:'],
        list: [
          'You need a new site, branding and marketing built together.',
          'You want several channels run at once.',
          'You need a team to cover holidays and busy spells.',
        ],
      },
      {
        h: 'How to choose',
        p: [
          'Ask for a free audit from each. Compare them. Is the advice clear and specific? Are prices and terms plain? Will you own your accounts? The one who explains things simply, and does not promise rankings, is usually the safer pick.',
        ],
      },
    ],
  },
  {
    slug: 'local-seo-for-professionals-and-clinics',
    title: 'Local SEO for professionals and clinics: what is allowed',
    description:
      'How Newport dentists, solicitors, clinics and advisers can use local SEO and still follow advertising rules.',
    date: '2026-12-14',
    keyword: 'local SEO for professionals',
    sections: [
      {
        h: 'Can regulated professionals do SEO?',
        p: [
          'Yes. Dentists, solicitors, clinics and advisers can all show up on Google Maps and in search. The catch? Every page, post and review reply counts as advertising. So it has to follow your regulator\'s rules and the Advertising Standards Authority (ASA) rules.',
        ],
      },
      {
        h: 'Rules to check first',
        p: ['Rules differ by job, so ask your own regulator. A few examples:'],
        list: [
          'Solicitors: Solicitors Regulation Authority (SRA) price and service rules.',
          'Dentists and opticians: General Dental Council and General Optical Council guidance.',
          'Clinics: CQC or HIW registration, plus ASA rules on treatment claims.',
          'Financial advisers and brokers: Financial Conduct Authority (FCA) rules on promotions.',
        ],
      },
      {
        h: 'What works inside the rules',
        p: ['The good news is that honest content is also good SEO.'],
        list: [
          'Show your registration numbers and qualifications.',
          'Explain services honestly, including limits and risks.',
          'Share fees, or a fee guide, where the rules say you should.',
          'Reply to reviews without sharing private details.',
          'Ask all clients for reviews. Do not offer rewards for them.',
          'Skip words like "best" and promises of results you cannot prove.',
        ],
      },
    ],
    sources: [SRC_REVIEWS],
  },
  {
    slug: "what-is-local-seo-plain-english-guide",
    title: "What is local SEO? A plain-English guide for Newport business owners",
    description: "No jargon. What local SEO is, why it matters when customers search near them, and the first five things any Newport business can do.",
    date: '2026-12-18',
    keyword: "what is local SEO",
    sections: [
      { h: "Start with a simple picture", p: ["Imagine you need a plumber right now. A pipe is leaking. You pick up your phone and type \"plumber Newport\". Google shows a map with three businesses and a button to ring each one. You tap the first one that looks good.", "That moment is what local SEO is about. SEO stands for search engine optimisation. It sounds technical, but it only means helping Google understand your business, so it can show you to the right people. The word \"local\" means those people are nearby and ready to buy."] },
      { h: "Why it can beat a leaflet", p: ["A leaflet reaches people who may not need you today. A Google search reaches people who need you right now. They are already looking, and they often call or visit the same day.", "That is why being one of the first few businesses people see matters so much for a shop, clinic, trade or small office. It is the digital version of having the shop on the busiest corner."] },
      { h: "What Google looks at", p: ["Google says local results come mainly from three things: how well you match the search (relevance), how far you are from the person (distance) and how well known you are (prominence).", "You cannot change distance. You can work on the other two. Relevance means your profile and website clearly say what you do and where. Prominence comes from real reviews, mentions on other websites and being easy to find."] },
      { h: "The five things to do first", p: ["You do not need to be technical. Start here, in this order:"], list: ["Claim and complete your Google Business Profile: the right main category, opening hours, phone number, a short description and real photos.", "Check your name, address and phone number match everywhere (your website, Facebook, directories). Small differences confuse Google.", "Ask happy customers for a Google review, and reply to every review, good or bad.", "Give each main service its own page on your website, written in the words customers use.", "Make sure your website is fast and easy to use on a phone, because most local searches happen on one."] },
      { h: "How long does it take?", p: ["Small fixes, like a complete profile, can show effects within weeks. Reviews, links and a stronger website build over months. Treat it like a garden, not a firework: steady work, then steady results.", "Your results depend on your business, your competition and how much work goes in. Anyone who promises a fixed result is guessing."] },
      { h: "Where to go from here", p: ["If you want to see where you stand today, the free 2-minute checklist on this site gives you a score out of 13 and the first thing to fix. If you would rather have it done for you, send me your link and I will send back a free audit in plain English."] },
    ], sources: [SRC_RANK, SRC_GUIDE],
  },
  {
    slug: "how-to-get-more-google-reviews-newport",
    title: "How to get more Google reviews the right way (and what never to do)",
    description: "Reviews help people choose you and help Google trust you. Here is how to ask politely, make it easy, and avoid the mistakes that can get you penalised.",
    date: '2026-12-18',
    keyword: "how to get more Google reviews",
    sections: [
      { h: "Why reviews matter so much", p: ["Think about how you choose a restaurant or a dentist. You look at the stars, and you read a few reviews. Your customers do exactly the same with you.", "Reviews also help Google. Google lists reviews as part of how well known a business is, which is one of the three things behind local rankings. A steady flow of real, recent reviews tells both people and Google that you are active and trusted."] },
      { h: "Ask at the right moment", p: ["The best time to ask is straight after a good moment: the job is finished, the customer says thank you, the treatment went well. Ask then, in person or by message, while they are happy.", "Keep it short and friendly. For example: \"Thanks so much. If you have a minute, a Google review would really help a small local business like ours.\" Then make it easy by sending the direct review link, which you can copy from your Google Business Profile."] },
      { h: "Make it a habit, not a campaign", p: ["One big push gives you a pile of reviews in a week, then nothing for months. A steady trickle looks more natural and helps more. A simple routine works well:"], list: ["After each finished job, send a thank-you message with your review link.", "Put a small card or QR code at the counter or in the invoice.", "Set a reminder every Friday to ask the week's happy customers.", "Reply to every new review within a couple of days."] },
      { h: "How to reply, including to bad reviews", p: ["Reply to good reviews with a short, warm thank you and, if you can, a detail that shows you remember the job. Reply to bad reviews calmly. Say sorry that they had a poor experience, explain briefly what you will do, and offer to talk offline. Do not argue. Future customers read the replies, and a calm answer can win trust even when the review is negative."] },
      { h: "What never to do", p: ["Some shortcuts can get your reviews removed or your profile suspended, and can break the law. Google does not allow fake reviews, reviews written by the owner or staff, or paying people for reviews. It also does not allow \"review gating\", which means only asking happy customers for a review. In the UK, fake reviews are also banned by the Digital Markets, Competition and Consumers Act 2024.", "So never buy reviews, never write your own, and never offer a discount or gift in return for one. Ask everyone, take what you get, and respond well."] },
      { h: "Quick checklist", p: ["Print this and stick it near the till or the desk:"], list: ["Ask every customer, not just the happy ones.", "Send the direct review link.", "Never pay or give gifts for reviews.", "Reply to every review.", "Aim for a steady flow, not one big burst."] },
    ], sources: [SRC_REVIEWS, SRC_RANK],
  },
  {
    slug: "ai-search-for-local-businesses-newport",
    title: "What is AI search, and why should a Newport business care?",
    description: "More people ask ChatGPT, Gemini and Google AI answers who to call. Here is what that means for a small local business, in plain words.",
    date: '2026-12-18',
    keyword: "AI search local business",
    sections: [
      { h: "What changed", p: ["For years, searching meant typing a few words and getting ten blue links. Now many people ask a full question, such as \"Who is a good family dentist in Newport?\", and get a written answer from an AI tool. Google shows AI summaries at the top of some searches. Tools like ChatGPT, Gemini and Perplexity answer questions directly too.", "These answers often name a small number of businesses. That is a bit like the map's top three, but with less room. If the AI does not know you, you are not in the answer."] },
      { h: "Where do these tools get their information?", p: ["They use a mix of sources: your website, your Google Business Profile, reviews, directories, news and other pages that mention you. They try to work out who you are, where you are, what you do and whether other people vouch for you.", "Google says there is no special trick for its AI features. Its advice is to keep doing the basics well: helpful pages, clear information, and a good experience. That is good news, because it means the same honest work helps in both places."] },
      { h: "What this means in practice", p: ["The tools prefer businesses whose facts are clear and agree with each other. If your website says you are open on Saturdays and your profile says closed, or your phone number differs between places, the tools can get confused, or leave you out."], list: ["Say plainly what you do, where you do it and who it is for, on your website.", "Keep your name, address, phone number and hours the same everywhere.", "Answer real customer questions on your pages, such as prices, how long things take and what to expect.", "Collect real reviews, because they are strong proof.", "Get mentioned honestly on other local sites, for example a local directory or a news story."] },
      { h: "What this is not", p: ["AEO (answer engine optimisation) and GEO (generative engine optimisation) are new names, but they are not magic. Nobody can buy a place in an AI answer, and anyone who guarantees one is guessing. What you can do is make it easy for these tools to understand and trust you."] },
      { h: "A simple test you can do today", p: ["Open ChatGPT or Gemini and ask the question your customer would ask, for example \"best plumber in Newport, Wales\". Note who is named, and whether the information about them is right. Then ask about your own business by name. If the answer is wrong, thin or missing, you have found your to-do list. I do this check as part of every free audit."] },
    ], sources: [SRC_AI],
  },
  {
    slug: "name-address-phone-matching-citations",
    title: "Why your name, address and phone number must match everywhere",
    description: "A boring-sounding detail that quietly affects your ranking. What NAP and citations are, how to check yours, and how to fix them without any tools.",
    date: '2026-12-18',
    keyword: "NAP citations local SEO",
    sections: [
      { h: "The idea in one sentence", p: ["Google and AI tools check facts about you across the internet. If the facts agree, they trust you more. If they disagree, they are less sure which one is right."] },
      { h: "NAP and citations, explained", p: ["NAP stands for name, address and phone number. A citation is any place online that lists those details: your website, Facebook, Bing Places, Apple Maps, Yell and other directories.", "Small differences count. \"Ltd\" on one site and \"Limited\" on another, an old phone number, a moved address, or a different spelling of the road. A person sees these as the same. A machine may treat them as different businesses."] },
      { h: "If you work from home or travel to customers", p: ["Many Newport trades work from home and travel to customers. In that case, Google lets you hide your home address and instead list the areas you serve. Only do this if customers do not visit you at that address. Never use a fake or borrowed address, because that is against Google's rules and can get your profile suspended."] },
      { h: "How to check yours in 20 minutes", p: ["You only need a spreadsheet and a cup of tea."], list: ["Write your correct name, address, phone number and website on the first row.", "Search your business name in Google and note the first 10 places that list you.", "Add each place to the sheet and tick if the details match exactly.", "Fix the ones that do not. Most sites let you claim and edit your listing.", "Check again in a month, especially after you change an opening time, a phone number or an address."] },
      { h: "Common mistakes", p: ["Most problems come from simple things. Watch out for these:"], list: ["Changing your phone number or opening hours on your website but forgetting your Google profile.", "Using a different business name on each site, such as a short name on one and the full name on another.", "Leaving old listings from a previous address or a closed shop.", "Using a tracking phone number in place of your main number on some listings without keeping your main number visible."] },
      { h: "Where to start fixing", p: ["Fix the big ones first: your own website, your Google Business Profile, Facebook, Bing Places and Apple Business Connect. Then the main directories for your trade. You do not need to chase hundreds of small sites. A handful of correct, active listings beats a long list of neglected ones."] },
    ], sources: [SRC_RANK],
  },
  {
    slug: "google-ads-or-seo-first-newport",
    title: "Google Ads or SEO: which should a small Newport business start with?",
    description: "Both bring customers from Google. One is rented, one is built. Here is how to decide in a few minutes, with an honest look at the costs and risks.",
    date: '2026-12-18',
    keyword: "Google Ads or SEO",
    sections: [
      { h: "The simplest way to think about it", p: ["Google Ads is like renting a shop window. You pay every time someone clicks, and when you stop paying, the window goes dark. SEO is like owning the shop. It takes longer to build, but once it works you are not paying for each visit."] },
      { h: "When Google Ads makes sense", p: ["Ads are fast. If you need customers this month, are launching something new, or sell a high-value service where one customer pays for a lot of clicks, ads can be the right first step.", "The risks are real, though. Bad ad settings waste money quickly. Clicks cost more in busy trades. And you need a landing page that makes people ring, or the clicks are wasted."] },
      { h: "When SEO makes sense", p: ["SEO takes months, not days. But if you are planning to be around for years, it gives you steady customers that do not stop when the budget does. For local businesses, a strong Google Business Profile can bring calls without any ad spend."] },
      { h: "Which one first?", p: ["Use this as a rough guide:"], list: ["You need leads within weeks and have a monthly budget you can afford to lose: start with Google Ads, with a daily cap.", "You can wait a few months and want lasting results: start with SEO and your Google Business Profile.", "You have a small budget: fix your free Google profile first, then add small, carefully targeted ads.", "You are not sure: do both lightly, then put more into whichever brings real calls."] },
      { h: "Mistakes to avoid with ads", p: ["If you do try ads, these are the usual ways money gets wasted:"], list: ["Sending every click to your home page instead of a page about the one thing they searched for.", "Letting ads show all over the country when you only serve Newport and nearby.", "Never checking which searches triggered your ads, so you pay for clicks that were never going to buy.", "Not tracking calls, so you cannot tell which clicks became customers.", "Setting no daily cap, so one busy day uses the whole month's money."] },
      { h: "How they help each other", p: ["The two work well together. Ads show you which searches turn into calls, and you can use that to guide your SEO pages. SEO pages and a good profile make your ads cheaper to run, because a clear, trustworthy page turns more clicks into customers."] },
      { h: "How I would decide with you", p: ["I look at what your customers search, how many competitors are bidding, how much one new customer is worth to you, and how fast you need results. Then I suggest the cheapest sensible mix and tell you what I would not spend money on. Send me your link and I will give you a free, honest recommendation."] },
    ],
  },
];

export const KEYWORD_CLUSTERS = [
  { term: 'local SEO Newport', page: '/services/local-seo-newport' },
  { term: 'Google Business Profile Newport', page: '/services/google-business-profile-optimisation' },
  { term: 'AEO and GEO services', page: '/services/aeo-geo-ai-search-optimisation' },
];

export const POSTS: Post[] = [
  ...BASE_POSTS.map((p) => ({ ...p, sections: extendSections(p.slug, p.sections) })),
  ...BLOG_NEW,
];
