# Newport competitor analysis and how this site beats them

Reviewed on 14 December 2026 from the visible page text of the four URLs below. I could not see their JSON-LD, rankings, backlinks or traffic, so confirm those in Ahrefs or Semrush (set country to United Kingdom) before making decisions.

## 1. What each competitor does

| Site | Target keywords | What they do well | Weak points |
|---|---|---|---|
| **newportseo.co.uk** (Newport SEO Services) | Newport SEO, SEO/AEO/GEO agency, South Wales SEO | Early AEO/GEO positioning; very long page (about 4,000 words); 10+ FAQs; Newport address; free consultation CTA | No case studies, reviews or named team; says "agency" in the title but "not an agency" in the copy; unsourced statistics; typos; no industry or neighbourhood pages; some FAQ anchors go nowhere; pinch-zoom disabled on mobile |
| **portside.wales** (Portside) | Newport SEO, web design, digital marketing | Named testimonials with photos; real industry examples; company details; WhatsApp CTA | Inconsistent results claims (£1m vs £400k); about 20 keyword-stuffed town links; no prices; duplicated headings; typos; pinch-zoom disabled |
| **allianceagency.co.uk** (Alliance) | SEO agency Newport | Clear 5-step process; related projects; company and VAT numbers | Thin copy (about 800 to 1,000 words); confuses Newport with Cwmbran; industries only in the menu; meta description typo; image alt text is file names; dead "#" links; phone number formatted wrongly |
| **icwebdesign.co.uk/seo** (IC Web Design) | SEO Newport & Cardiff, local SEO, Google Ads, GEO | Published prices (from £250 + VAT a month); 22 years; eight case studies; review widget; tool logos; candid FAQ ("nobody can honestly promise number one"); sticky header and phone | 6-month minimum term; case studies lack SEO numbers; review count mismatch (70 vs 49); many reviews are about web design; placeholder text visible; no industry or neighbourhood pages; no visible schema |

## 2. The gaps nobody fills (your opening)

1. **Neighbourhood pages.** None of them has a page for Maindee, Rogerstone, Caerleon, Lliswerry and so on. This site has 22, each with its own local angle.
2. **Industry pages.** Only menu labels or a few example clients elsewhere. This site has 19 pages, including regulated professions (clinics, physios, opticians, vets, architects, financial advisers, solicitors, accountants, insurance brokers) with compliance notes.
3. **Entity clarity.** Naming is inconsistent on competitor sites (Alliance, Portside). This site uses one name everywhere, an About page as the "entity home", Person and ProfessionalService schema linked by `@id`, `areaServed` listing every neighbourhood, and an offer catalogue.
4. **Honest commitments instead of claims.** No guarantees, no fake reviews, month to month, you own your accounts. Competitors make unsourced claims.
5. **AEO structure.** "In short" answer boxes, definition-first glossary with DefinedTermSet schema, FAQ schema on service, area and industry pages, and `llms.txt`.
6. **Accessibility and mobile.** Two competitors disable pinch-zoom. This site does not, has a skip link, visible focus states and a sticky thumb-friendly contact bar.
7. **A personal brand.** One named expert with photo and credentials. Competitors show no team, or a single first name.

## 3. Where competitors still lead (to close over time)

| Their advantage | What to do |
|---|---|
| Published prices (IC Web Design) | Fill in `lib/pricing.ts`. The Pricing section appears automatically |
| Reviews and case studies | Collect 3 to 5 real reviews and publish 1 to 2 case studies with Search Console screenshots in `lib/case-studies.ts` |
| Company age and Newport address | Cannot be copied. Compete on specialism and transparency, and be upfront about remote working |
| Nearby-town pages (Cwmbran, Cardiff, Monmouth, Chepstow) | Phase 2: add genuinely different pages for towns you win clients in. Avoid a block of near-identical town links |
| Many more backlinks (probable) | Check in Ahrefs. Start local link building: chambers of commerce, supplier pages, sponsorships and guest guides |

## 4. Keyword and entity targeting decisions

- Home page title and H1 now lead with the exact-match phrase the competitors target: **"SEO Newport"** and **"Newport SEO specialist"**, in natural wording.
- "Local SEO Newport" and "Google Business Profile Newport" own the two main service pages.
- Long-tail pages competitors lack: area pages ("local SEO Maindee"), industry pages ("SEO for dentists Newport"), and question content ("how much does SEO cost in Newport").
- AEO and GEO is covered by a service page, a glossary and a comparison post, so the site can be cited, not just ranked.
- Cost, "specialist or agency" and compliance posts target questions buyers actually ask and competitors avoid.

## 5. UX/UI decisions taken from the review

- Hero has one strong visual idea (the Newport map with the local-pack result) instead of stock illustrations
- One primary action per section, with WhatsApp first because it is how the audience contacts you
- Four-step process (Audit, Plan, Optimise, Grow), modelled on the clearest competitor flow but without their text walls
- Short sections, quote-ready answers, no duplicated navigation or headings, no dead anchors, no placeholder text
- Photo of Nawab on the home and About pages for trust

## 6. Open items that need real information from Nawab

1. Real prices (or confirmation to keep them hidden)
2. 3 to 5 genuine client reviews and 1 to 2 case studies with data
3. LinkedIn, Facebook and any other profile links for the `sameAs` list
4. The meaning of the Search Console style chart he supplied. It had no labels, so it was not used as proof
