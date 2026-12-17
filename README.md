# Nawab Khan: Local SEO Newport (Next.js + Tailwind)

Portfolio and lead site for Nawab Khan, local SEO / AEO / GEO specialist targeting Newport, Wales.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New > Project**, import the repo. Framework is detected automatically (Next.js). Click **Deploy**.
3. After you have a domain (recommended: a `.co.uk` or `.com`, for example `nawabkhan.co.uk`), add it in **Project > Settings > Domains**.
4. Add an environment variable in **Settings > Environment Variables**:
   `NEXT_PUBLIC_SITE_URL = https://your-domain.com` (no trailing slash), then redeploy. This drives canonical URLs, sitemap and schema.

## Go-live SEO checklist
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Add Google Search Console property, verify (uncomment `verification` in `app/layout.tsx`), submit `/sitemap.xml`
- [ ] Add Bing Webmaster Tools (feeds ChatGPT search results too)
- [ ] Add real profile links to `sameAs` in `lib/site.ts` (LinkedIn, Facebook, Upwork, X, etc.)
- [ ] Add Vercel Analytics (`npm i @vercel/analytics`, add `<Analytics />` in the layout) and/or GA4 and Microsoft Clarity
- [ ] Create and verify a Google Business Profile as a **service-area business**. Do not use a fake or virtual Newport address, it breaks Google guidelines and risks suspension. The site schema deliberately has no street address
- [ ] Add a real photo of Nawab (About page and hero) and a logo
- [ ] Publish real case studies in `lib/case-studies.ts` as soon as there is permission and data
- [ ] Add real testimonials when available (with name and link)
- [ ] Run PageSpeed Insights and the Google Rich Results Test on the home, a service and an area page

## How to edit content
Contact details, services, FAQs and blog posts are in **`lib/site.ts`**. Neighbourhoods are in `lib/areas.ts`, industries in `lib/industries.ts`, and the long-form Local SEO and GBP page text in `lib/service-content.ts`. Case studies live in `lib/case-studies.ts`. Keyword plan: `KEYWORDS.md`. Competitor review and gaps: `COMPETITORS.md`.

## What is built in
- Home, About, Contact, Privacy, custom 404
- Services: 2 main (Local SEO, Google Business Profile) with long-form pages, plus 6 more (AEO & GEO, Google Ads, technical and on-page, content and link building, free SEO audit, keyword and niche research)
- 22 Newport neighbourhood pages grouped by Central, North, West and East
- 19 industry pages in 3 groups: Professionals and healthcare (dentists, solicitors, accountants, agents, private clinics, physios, opticians, vets, architects, financial advisers, tutors, insurance brokers, IT support), Trades (plumbers, electricians, roofers, builders) and Food, beauty and lifestyle (restaurants, salons). Regulated ones carry a compliance note
- Glossary page with DefinedTermSet schema
- Case Studies (empty state until real data is added), Blog (6 posts)
- Optional published-pricing section (`lib/pricing.ts`, hidden until you add plans)
- Photo of Nawab on the home and About pages (`public/nawab-khan.jpg`)
- Mobile-first responsive layout, sticky WhatsApp/Email bar on phones, keyboard-accessible menu and skip link
- JSON-LD: Person, ProfessionalService, WebSite, Service, FAQPage, Article, BreadcrumbList
- `sitemap.xml`, `robots.txt` (AI crawlers allowed), `llms.txt`, Open Graph image, favicon
- Self-hosted fonts, static pages, no heavy scripts, for fast Core Web Vitals
- Audit form that opens WhatsApp or email with the details filled in (no backend needed)

## Honest content notes
- No fake testimonials, logos, statistics or case studies are included. Empty states explain this.
- Area pages each have their own local angle, but several use generic landmark wording because I could not verify specific places. Check them against your own knowledge of Newport and add real examples and photos as you work with clients there.
- The site states that Nawab works remotely from Pakistan. This builds trust; remove or change it only if it is no longer true.
- Pricing is not listed. If you add it, put prices in GBP and keep them consistent with what you quote.

## Quick start for the final step
`.env.example` shows the one variable to set on Vercel (`NEXT_PUBLIC_SITE_URL`). Everything else works as is.

## Rating, clients served and reviews (important)
Set these in **`lib/proof.ts`**. The 4.7 rating is already filled in, but it stays hidden until you add the real source (for example Fiverr, Upwork or Google), the real number of reviews and a link to them. This keeps the site honest. Fake or unverifiable ratings can get a site penalised by Google, and UK law now bans fake reviews. Client count, projects done and written testimonials work the same way: add real numbers and they appear.

## New in this version
- Checklist tool at `/free-checklist` (13 questions, instant score, sends the score on WhatsApp)
- Author box, last-checked date and source links on service, industry, area and blog pages
- "Example only" illustrations of a profile, a report, an AI answer, an audit and a keyword sheet
- Security headers, RSS feed (`/feed.xml`), web manifest and page-type schema (About, Contact, Collection)
- Photos: `public/nawab-khan-work.webp` (45 KB) and `public/nawab-khan.webp` (13 KB), both under 100 KB


## Name, URL and domain (personal portfolio)

- Site name used everywhere: **Nawab Khan | SEO Specialist** (`SITE.brand` in `lib/site.ts`).
- In Vercel: Project > Settings > General > rename the project to `nawab-khan` (gives `nawab-khan.vercel.app`).
  Better: buy a personal domain such as `nawabkhan.com`, `nawabkhan.co.uk` or `nawabkhan.dev`, add it under Settings > Domains.
- Then add the env var `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` and redeploy. Canonicals, sitemap and schema follow it.
  Without it, the site uses Vercel's own production URL automatically.

## Brand pack

`public/brand/` holds the logo mark (SVG + PNG), horizontal logos (dark and white text), a 400px social avatar and a 1584x396 LinkedIn banner.
Favicon files: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`.

## CTA popup

`components/CtaPopup.tsx`. Opens after ~40s, a 60% scroll, or (desktop) when the mouse leaves the window; never on first load, never on
/contact, /free-checklist, /privacy. Closing it hides it for 7 days. Change the delay or days at the top of the file.
