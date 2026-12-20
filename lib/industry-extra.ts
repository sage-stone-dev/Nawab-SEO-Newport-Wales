export type IndustryExtra = { worries: { t: string; d: string }[]; mistakes: { t: string; d: string }[]; pageIdeas: string[]; reviews: string; firstMonth: string[]; faqs: { q: string; a: string }[] };

export const INDUSTRY_EXTRA: Record<string, IndustryExtra> = {
  plumbers: {
    worries: [
      { t: "Will the price jump?", d: "People fear a small quote turning into a huge bill. Put your call-out approach and how you quote on your website, and add your main services with a short note on how pricing works in the Services part of your profile." },
      { t: "Will you actually turn up?", d: "A no-show with a flooded kitchen is a nightmare. Keep your hours exact on Google, and say on your site how soon you can usually get to a job." },
      { t: "Is this person safe in my home?", d: "Strangers in the house make people uneasy. Show your Gas Safe number if you do gas work, add a clear photo of you and your van, and let past customers say what you were like to have around." },
    ],
    mistakes: [
      { t: "One page for everything", d: "Many plumbers have a single page that says leaks, boilers, bathrooms and drains all together. Google can't tell which job you are best at. Give each job its own page." },
      { t: "Phone left unanswered on the job", d: "You're under a sink with a spanner, so the call goes to voicemail, and the customer rings the next plumber. Use a missed-call text reply or a booking form, so the lead isn't lost." },
      { t: "Service area set too wide", d: "Listing half of South Wales makes your profile look vague. List the areas you really want, like Newport, Caerleon and Malpas, and keep the rest for when you are sure." },
    ],
    pageIdeas: ["Burst Pipe and Leak Repairs in Newport", "Boiler Servicing and Repairs for Newport Homes", "Bathroom Fitting and Refits in Newport", "Blocked Drains and Toilets in Newport: What to Do First"],
    reviews: "Ask while the tap is still running, or the radiator is warm. That's when a customer feels relieved and happy to say so. Send a short text with your review link the same day. Ask them to mention what you fixed and roughly where, in their own words, but never write it for them. Reply to every review, and keep replies calm when someone is unhappy. Offer to put things right by phone. Never pay for reviews or swap discounts for them.",
    firstMonth: ["I'd tidy your Google profile, so your categories, hours, services and area are right.", "I'd check your website for the jobs you want more of, and plan or draft the pages that are missing.", "I'd set up a simple, honest review request routine and tell you what I'm seeing in your search data."],
    faqs: [
      { q: "Should I list every town I'll travel to?", a: "No. Pick the places you really want work from and can reach quickly. A short, true list looks more trustworthy than a long one. You can add more later once the first areas are working well for you." },
      { q: "Do I need a website if my profile gets calls?", a: "It helps a lot. A website gives you room to explain each job, show photos and answer questions. It also backs up your profile, because Google can see that your business is real and what you do." },
      { q: "What do I do about a fake or unfair review?", a: "Reply politely first, saying you can't find a record of the job. Then flag it to Google as against its policies. Don't argue in public. Removal isn't guaranteed, so a calm reply is what other customers will read." },
    ],
  },
  electricians: {
    worries: [
      { t: "Is the work safe and legal?", d: "Nobody wants wiring that fails later. Show your scheme membership and insurance on your site, and mention them in your Google description in plain words." },
      { t: "Will the mess be cleaned up?", d: "Chasing walls for cables sounds dusty. Add a short note on how you protect floors and tidy up, with a tidy photo of a finished job." },
      { t: "Do you understand my kind of job?", d: "A landlord, a new homeowner and a shop owner need different things. Speak to each one on a separate page, so they see their own situation straight away." },
    ],
    mistakes: [
      { t: "Hiding the paperwork", d: "Qualifications sit in a drawer or on one page nobody opens. Put your accreditation badges where people see them first, with a line saying what each one means." },
      { t: "Only showing finished-looking photos", d: "A shiny consumer unit photo says little. Add a few before-and-after shots with a sentence on what was wrong and what you did." },
      { t: "Ignoring landlord searches", d: "Landlords search for certificates, not for electricians. If you do EICRs and don't have a page for them, you're invisible to that group. Build a page and explain the process in simple steps." },
    ],
    pageIdeas: ["EICR Electrical Safety Reports in Newport", "Fuse Board and Consumer Unit Upgrades in Newport", "Full and Partial Rewires for Newport Houses", "Electric Car Charger Installation in Newport"],
    reviews: "Electrical work is invisible once it's finished, so reviews carry a lot of weight. Ask when you hand over the certificate, because that's when the customer sees you've done a proper job. A short message with your link works well. Invite them to say what the job was and how you left the place. Don't script it. Answer every review the same week, and reply to complaints by offering to talk, never by arguing.",
    firstMonth: ["I'd check your Google profile categories and services, and add the work you most want more of.", "I'd list the exact jobs people search for in Newport and see which ones your site doesn't cover yet.", "I'd draft one or two key pages, like EICRs, and set up a simple way to ask for reviews."],
    faqs: [
      { q: "Can I show scheme logos on my site?", a: "Usually yes if you are a current member, but use them as the scheme allows. Check the scheme's own rules on logo use. Link to the scheme's checker, so visitors can confirm you for themselves." },
      { q: "Do I need a page for every town?", a: "Not usually. One strong page per job, plus your real service area, is better than lots of near-copies. Only add a town page if you have something true and useful to say about work there." },
      { q: "How often should I post photos?", a: "Whenever you finish a job you're proud of, with the customer's permission. Even two or three a month keeps your profile looking alive. Avoid showing house numbers or anything private in the picture." },
    ],
  },
  roofers: {
    worries: [
      { t: "Is the damage as bad as you say?", d: "People fear being told a small fix is a full new roof. Show photos on your website of what you found on real jobs, and explain how you check a roof before quoting." },
      { t: "Will the work last?", d: "A roof is a big spend. Say plainly what guarantee you offer, if any, and put it in writing on your site." },
      { t: "Is it safe to let you up there?", d: "Customers wonder about insurance if someone falls or a tile smashes a car. Show your insurance cover and how you work safely, in a short, plain section." },
    ],
    mistakes: [
      { t: "No emergency page", d: "After a storm, people want a fast answer. Make one page with your number at the top, what you can do quickly and your area." },
      { t: "Gallery without details", d: "A wall of roof pictures tells Google nothing. Add a caption to each with the job type and the area, so the photos work for you." },
      { t: "Ignoring chimney and gutter jobs", d: "Smaller jobs are often how people first meet you. Pages for gutters, chimneys and fascias catch searches that a 'roofing' page misses." },
    ],
    pageIdeas: ["Storm Damage and Emergency Roof Repairs in Newport", "Flat Roof Replacement and Repairs in Newport", "Slate and Tile Roof Repairs in Newport", "Chimney Repairs, Guttering and Fascias in Newport"],
    reviews: "Roofers have a small problem: the customer can't see the work. So reviews do the talking. Ask once the scaffolding is down and the customer has looked at the result, ideally from the garden. Send a short text with your link. Suggest they say what was done and which part of Newport. Never write it for them. Reply to all feedback, and if someone is cross, ask them to ring you. Don't offer discounts for reviews.",
    firstMonth: ["I'd get your profile set to the right roofing category, with every service and your real area listed.", "I'd turn your best jobs into captioned gallery entries and plan an emergency repairs page.", "I'd set up a gentle review routine for after each job and check what people search before storms."],
    faqs: [
      { q: "Should I name streets in my photos?", a: "No. Name the area, like Maindee or Caerleon, but not the street or house number. It keeps customers' homes private, and it still tells Google and visitors where you work." },
      { q: "Is a Google profile enough without a site?", a: "It works for some, but a site gives you room for proof. Photos, guarantees and explanations help a nervous customer say yes. Think of your profile as the front door and the site as the living room." },
      { q: "What if a competitor posts a fake review?", a: "Reply politely, then flag it to Google with the reason. Keep your own record of the dates. Removal is not certain, but a calm, factual reply shows readers which business they can trust." },
    ],
  },
  builders: {
    worries: [
      { t: "Will the project run over?", d: "Delays and rising costs are the big fear. Be open on your site about how you plan, how you communicate and how changes are handled." },
      { t: "Can I see real work?", d: "People want to know you've done this before. Build project pages with photos, the type of job and what the owners asked for." },
      { t: "Will you stay in touch?", d: "Homeowners hate being left in the dark. Say how often you update clients and who their main contact is." },
    ],
    mistakes: [
      { t: "Thin project pages", d: "A single picture and 'lovely extension' won't convince anyone. Add the brief, the challenge and the result, in plain words." },
      { t: "Quote form that asks too much", d: "Long forms make people give up. Ask for the basics, a phone number and a photo, and follow up by phone." },
      { t: "Competing on 'builder' alone", d: "That word is crowded. Aim at your strongest jobs, such as loft conversions or kitchen extensions, where you can be clearly the better match." },
    ],
    pageIdeas: ["House Extensions in Newport: What Is Involved", "Loft Conversions for Newport Homes", "Kitchen Fitting and Full Renovations in Newport", "Garage Conversions and Home Improvements in Newport"],
    reviews: "Big projects make reviews special, because the customer has lived with you for weeks. Ask at the handover, when the dust has settled and the new space is in use. A personal message works better than a form. Invite them to mention the project and how the team behaved. Reply to every review with thanks. If a project had trouble, respond openly and say how you'd put it right. Don't write reviews yourself, and don't pay for them.",
    firstMonth: ["I'd review your Google profile and services, and make sure each type of building work is listed.", "I'd choose two or three of your best projects and plan better pages for them.", "I'd check how your quote form works on a phone and suggest a simpler version."],
    faqs: [
      { q: "How many project pages do I need?", a: "Start with your best three to five. Quality beats quantity. Each should show the brief, photos, what was done and roughly how long it took. Add a new one whenever you finish something you're proud of." },
      { q: "Should I show prices?", a: "You don't have to give exact prices, but a rough guide for what drives cost helps. People feel less scared of ringing. Make sure anything you publish is accurate and explained, not just a number." },
      { q: "Do I need to be on directories?", a: "A few good ones help, especially trade bodies and local business lists. Keep your name, address and phone number the same everywhere. Don't pay for dozens of low-quality directories. They rarely help." },
    ],
  },
  dentists: {
    worries: [
      { t: "Will it hurt?", d: "Fear of pain stops people booking. Explain what happens at a first visit in gentle, plain words on your site, without making promises about comfort." },
      { t: "Can I afford it?", d: "Cost is a big barrier. Show your fee information clearly for NHS and private care, and say how payment plans work if you offer them." },
      { t: "Are you taking new patients?", d: "Nothing is more annoying than ringing and finding out you're full. Keep new-patient details current on your profile and your site." },
    ],
    mistakes: [
      { t: "Using superlatives", d: "Words like 'best dentist in Newport' can fall foul of advertising rules unless you can prove them. Describe what you do instead, and check the GDC and ASA guidance." },
      { t: "Out-of-date patient status", d: "Saying you're taking NHS patients when the list is closed frustrates people and leads to bad reviews. Update it whenever it changes." },
      { t: "Before-and-after photos with no context", d: "Results vary, and adverts need care. Check the current rules and add clear, fair information about the treatment, not just the picture." },
    ],
    pageIdeas: ["Dental Check-ups and Hygiene Visits in Newport", "Emergency Dental Care in Newport: Who to Call", "Dental Implants in Newport: Questions People Ask", "Teeth Whitening and Cosmetic Dentistry in Newport"],
    reviews: "Patients may be happy to share their experience, but be careful about how you ask. Keep requests low-key, for example a note on a receipt or a link in a follow-up email, and never pressure anyone. Don't offer rewards. Reply to every review in a general, kind way, and never confirm that someone was a patient or mention treatment. Check the GDC's current guidance on feedback and advertising before you start, as rules can change.",
    firstMonth: ["I'd check your Google profile for accuracy, especially hours, new-patient details and categories.", "I'd map your treatments to what people search and plan clear pages, with your team's GDC details.", "I'd set up a careful, low-pressure review routine and give you reply templates that protect privacy."],
    faqs: [
      { q: "Can I show before-and-after photos?", a: "Often yes, but with care. Adverts must not mislead, so you need consent and a fair picture. Check the GDC's and ASA's current guidance before publishing, and ask your compliance contact if you aren't sure." },
      { q: "How do I reply to a negative review?", a: "Stay calm, thank them for the feedback and invite them to contact the practice. Never reveal anything about their care or even confirm they're a patient. Keep it short and kind, and take the detail offline." },
      { q: "Should NHS and private be on separate pages?", a: "Usually it helps. They answer different questions about cost and waiting. Keep both clear, and say plainly who you're currently accepting. That cuts down on unhelpful calls and disappointed patients." },
    ],
  },
  solicitors: {
    worries: [
      { t: "How much will this cost?", d: "Fear of open-ended bills puts people off. Publish clear fee information where the rules require it, and explain what can change the price in simple words." },
      { t: "Will they understand me?", d: "Legal talk can feel cold. Write your pages in everyday language and introduce the people who'll handle the work." },
      { t: "How long will it take?", d: "People want a rough idea of the steps. Add a simple step-by-step on each page, and make clear that timing varies." },
    ],
    mistakes: [
      { t: "One page called 'Our Services'", d: "It's too general for anyone searching for conveyancing or wills. Give each area of law its own page and its own plain explanation." },
      { t: "Promising results", d: "Phrases like 'we'll win your case' are risky and unfair to clients. Describe how you work and what clients can expect, not outcomes." },
      { t: "Missing regulatory details", d: "SRA details, complaints information and price transparency items are often hard to find. Keep them easy to reach, and check the SRA's current rules." },
    ],
    pageIdeas: ["Conveyancing in Newport: Buying and Selling Your Home", "Wills and Lasting Powers of Attorney in Newport", "Family Law Support in Newport: Where to Start", "Probate and Dealing with an Estate in Newport"],
    reviews: "Legal matters are private, so review requests need a light touch. Ask after the matter is closed, in a short, polite message, and tell clients that leaving a review is optional. Never offer a gift or discount. Don't write reviews for anyone, and reply without mentioning case detail or confirming someone was a client. Check the SRA's current rules on client feedback and publicity, and keep a record of how you ask.",
    firstMonth: ["I'd check your Google profile and your site for the SRA details and fee information people expect to see.", "I'd list the main areas of work people search for in Newport and plan a plain-English page for each.", "I'd suggest a careful, optional review routine and a template for replies that protects confidentiality."],
    faqs: [
      { q: "Can I publish client testimonials?", a: "Be cautious. Rules on testimonials and publicity can limit what is fair and confidential. Check the SRA's current guidance and get client consent in writing. If in doubt, ask your compliance officer before publishing." },
      { q: "Should I blog about changes in the law?", a: "Short, clear guides can help, but they must be accurate and dated. Make clear they are general information, not advice. Update or remove old posts, because outdated legal content can mislead readers." },
      { q: "How do I handle a bad review?", a: "Reply politely and briefly, without revealing any detail about the matter. Invite them to contact the firm or use your complaints process. Don't argue. The aim is to show future clients that you listen." },
    ],
  },
  accountants: {
    worries: [
      { t: "Will they speak plain English?", d: "Many owners fear being talked down to. Write your pages like a chat and explain any tax word in one line." },
      { t: "What will it cost me?", d: "Fear of a surprise bill is common. Show fixed fees or clear ranges where you can, and explain what's included." },
      { t: "Can I trust you with my numbers?", d: "Your clients hand over private records. Show your professional body membership and a short note on how you keep data safe." },
    ],
    mistakes: [
      { t: "Waiting until deadline week", d: "Guides published the day before 31 January are too late. Publish early, so people find them while they are still planning." },
      { t: "Selling 'accountancy' only", d: "That word is too broad. Make separate pages for the sole trader, the limited company and the landlord, because each has different questions." },
      { t: "Bold claims about saving tax", d: "Promising large savings can break professional body advertising rules. Describe the help you give and check your body's current guidance." },
    ],
    pageIdeas: ["Self Assessment Tax Returns for Newport Sole Traders", "Limited Company Accounts and Tax in Newport", "Bookkeeping and Payroll for Newport Small Businesses", "Starting a Business in Newport: Your First Year Accounts"],
    reviews: "Accountancy clients often like to share how a clear explanation calmed them down, so ask at a quiet moment, such as after accounts are filed. A short email with your link is enough. Let them mention the kind of business they run, in their own words, if they're happy to. Don't give rewards, and never share client financial details in replies. Check your professional body's current rules on client feedback and advertising.",
    firstMonth: ["I'd tidy your Google profile and add every service, with your professional body details where they fit.", "I'd plan a calendar of helpful guides around tax deadlines and draft the first one.", "I'd check which services have no page on your site and plan the missing ones."],
    faqs: [
      { q: "Should I publish my fees?", a: "If you can, yes. Even a starting point or a fixed-fee package helps. It saves wasted calls and shows you are open. Make sure it's accurate, explains what's included and is updated when prices change." },
      { q: "What should my guides cover?", a: "Questions your clients ask every year. Think deadlines, what records to keep and how to register as self-employed. Keep it general, date the page and link to official guidance rather than giving advice for one person." },
      { q: "Can I name clients in case studies?", a: "Only with their written permission, and keep private figures out. Many firms use anonymous examples instead, like 'a Newport cafe owner'. Check your professional body's rules on confidentiality and advertising before publishing." },
    ],
  },
  "estate-and-letting-agents": {
    worries: [
      { t: "Is the valuation honest?", d: "Sellers fear being flattered to win the listing. Explain how you value a home, and show recent local sales without overselling." },
      { t: "Will tenants be looked after?", d: "Landlords worry about bad tenants and missed rent. Explain your tenant checks and how you handle problems." },
      { t: "What are the fees?", d: "Hidden charges upset people. Publish your fees clearly, as the rules require, and keep them easy to find." },
    ],
    mistakes: [
      { t: "Everything on one page", d: "Sellers, landlords and tenants are all lumped together. Give each group their own page and tone." },
      { t: "Inconsistent branch details", d: "A different phone number on a portal than on your site confuses people and Google. Keep your name, address and number identical everywhere." },
      { t: "Only reviews from tenants", d: "Landlord and seller reviews matter just as much. Ask them too, at the right moment." },
    ],
    pageIdeas: ["Free Property Valuation in Newport: What to Expect", "Landlord Services and Property Management in Newport", "Selling Your Home in Newport: Step by Step", "Renting in Newport: A Guide for Tenants"],
    reviews: "Agents deal with several groups, so ask each at the right time. Sellers are happiest on completion day, landlords after a smooth tenant move-in, and tenants after they settle. Send a brief message with your link and invite honest feedback, good or bad. Reply to every review, including critical ones, by offering to talk. Never write your own or pay for reviews. Check the rules from your redress scheme and trading standards on how you present feedback.",
    firstMonth: ["I'd check that your branch name, address and phone match across your profile, website and portals.", "I'd plan separate pages for sellers and landlords, with local area guides you can fill with real knowledge.", "I'd set up a review routine for sellers and landlords, and not just tenants."],
    faqs: [
      { q: "Do I need area guides?", a: "They help a lot if they're real. Write about the streets, schools, transport and feel of each area from what you know. Copied or generic text won't help. Keep each guide short, honest and updated." },
      { q: "How do I show my fees?", a: "Plainly, on a page easy to find, with what is included. Rules require clear fee information for lettings in Wales, so check the current rules. Clear fees build trust and save time on calls." },
      { q: "Should I list properties on my own site?", a: "Yes if you can. Listings give people reasons to come back, and they bring in searches. Keep them current and remove sold or let ones quickly, because stale listings frustrate buyers." },
    ],
  },
  "private-clinics": {
    worries: [
      { t: "Is this clinic properly regulated?", d: "People want to know who checks you. Show your regulator registration and each clinician's details on your site and in your profile description." },
      { t: "What are the risks?", d: "Honest treatment pages calm worries better than glossy ones. Explain risks and who a treatment may not suit, and point to a consultation for personal questions." },
      { t: "What will it all cost?", d: "Hidden extras upset patients. Show clear prices or ranges, and what is included, so people can decide calmly." },
    ],
    mistakes: [
      { t: "Results claims without proof", d: "Words like 'guaranteed' or 'cure' break advertising rules. Describe the treatment and check ASA, CAP and regulator guidance." },
      { t: "Health details in review replies", d: "Replying with treatment detail can breach privacy. Keep replies general and never confirm the person is a patient." },
      { t: "Vague service lists", d: "'Health services' tells Google little. List each treatment clearly and match your Google category to what you really do." },
    ],
    pageIdeas: ["Private GP Appointments in Newport: How They Work", "Health Screening and Check-ups in Newport", "Skin Clinic Treatments in Newport: Safety and Aftercare", "Meet Our Clinicians: Qualifications and Registration"],
    reviews: "Health is personal, so tread softly. Make feedback optional, ask in a gentle message after care has ended and never pressure anyone. Don't offer rewards. Reply in general terms without confirming someone was a patient or mentioning treatment. Don't use patient testimonials as promotional claims about results. Check your regulator's current rules (CQC, HIW) and the ASA and CAP guidance on testimonials in health and cosmetic adverts before you begin.",
    firstMonth: ["I'd check your Google profile category, hours and services against what you really offer.", "I'd review your treatment pages for clear information and flag any wording to run past your compliance contact.", "I'd plan a safe, optional review routine and privacy-friendly reply templates."],
    faqs: [
      { q: "Can I use patient stories on my site?", a: "Be very careful. Health adverts have strict rules, and testimonials about results can mislead. Check your regulator's and the ASA's current guidance, get written consent, and ask your compliance contact before publishing anything." },
      { q: "Which Google category should I choose?", a: "Pick the one closest to your main service, such as Medical clinic or Skin care clinic. Add others only if they're truly accurate. A wrong category can bring the wrong enquiries and may break Google's rules." },
      { q: "Should I list prices?", a: "It usually helps, and many patients expect it. Be clear about what's included and what costs extra. For some treatments, you may need a consultation first, so say that plainly instead of guessing." },
    ],
  },
  "physiotherapists-and-chiropractors": {
    worries: [
      { t: "Will this help my pain?", d: "People in pain want hope but also honesty. Describe what you assess and how treatment usually works, without promising a cure." },
      { t: "Are you properly registered?", d: "Anyone can say they treat backs. Show your HCPC or GCC registration, and link to the public register." },
      { t: "How many visits will I need?", d: "Open-ended treatment worries people. Explain what a first appointment involves and how a plan is agreed, without guessing for any one person." },
    ],
    mistakes: [
      { t: "Writing only in clinical terms", d: "Patients search 'sore neck', not your technique's name. Write pages around the problems and describe things in everyday words." },
      { t: "Hard-to-find booking", d: "Someone in pain won't hunt for a form. Put a booking link on your profile and a button on every page." },
      { t: "Treatment claims that go too far", d: "Claiming to cure conditions can break ASA rules. Check CAP guidance for your profession, and stick to what you can back up." },
    ],
    pageIdeas: ["Back Pain Treatment in Newport: What a First Visit Involves", "Neck and Shoulder Pain Help in Newport", "Sports Injury Physiotherapy in Newport", "Rehabilitation After Surgery in Newport"],
    reviews: "Patients often like to say thank you once they are moving freely, so ask at the end of a course of care. A short, friendly message with your link is enough. Keep it optional, and don't offer rewards. Reply in general terms and never mention someone's condition or confirm they were a patient. Check your regulator's current guidance (HCPC or GCC) and the ASA and CAP rules on testimonials before you ask.",
    firstMonth: ["I'd set your Google profile to the right category and add a booking link and every service.", "I'd list the problems people search for, like back pain, and plan pages in plain words.", "I'd check your registration details show on key pages and set up a light, optional review routine."],
    faqs: [
      { q: "Should I write about conditions I treat?", a: "Yes, in simple words and without promising outcomes. Say what the problem often feels like, how you assess it and when to see a GP. Keep it general. Don't give advice that is meant for one person." },
      { q: "Can I use patient before-and-after stories?", a: "Take care. Claims about results need proof, and testimonials can mislead. Check your regulator's and the ASA's current rules, get written consent and keep private health details out." },
      { q: "Is online booking worth it?", a: "For most clinics, yes. People often search in pain, in the evening. A booking link lets them act straight away. Keep slots up to date, and make sure the confirmation email is clear and kind." },
    ],
  },
  opticians: {
    worries: [
      { t: "Is it NHS or private?", d: "People wonder about cost before they book. Explain who may get an NHS eye test and what private services cost, in short, clear lines." },
      { t: "Can I get a quick appointment?", d: "Waiting is annoying. Add an online booking link and say how soon slots usually are." },
      { t: "Will they pressure me to buy?", d: "Many fear a hard sell on glasses. Say plainly that you'll explain the choices, with a range of frames at different prices." },
    ],
    mistakes: [
      { t: "No booking link", d: "Making people phone during opening hours loses the evening searchers. Add online booking to your profile and site." },
      { t: "Only showing frames", d: "A page of glasses doesn't answer health questions. Add pages on eye tests, children's checks and contact lenses." },
      { t: "Vague health or product claims", d: "Strong claims about lenses or eye health can breach GOC and ASA guidance. Keep wording factual and check current rules." },
    ],
    pageIdeas: ["Eye Tests in Newport: What Happens and How Long It Takes", "Children's Eye Tests in Newport", "Contact Lens Fittings and Aftercare in Newport", "Designer and Everyday Glasses in Newport: Our Frame Range"],
    reviews: "An eye test is a calm, routine visit, so people tend to be happy to leave a short review if you ask at the right time. Mention it at the desk, or send a link after they've collected glasses. Keep it optional and never offer discounts or prizes for reviews. Reply to each one politely, without confirming health details. Check the GOC's current guidance on advertising and testimonials, and follow ASA rules.",
    firstMonth: ["I'd check your Google profile for the right category, hours, booking link and NHS or private details.", "I'd improve how eye test, children's and contact lens services are described on your site.", "I'd add a simple review prompt for the shop floor and suggest photos for your profile."],
    faqs: [
      { q: "Should I show who gets a free NHS test?", a: "Yes, in a short, plain list that links to official NHS Wales information. It saves phone calls and builds trust. Check the details now and then, as rules can change." },
      { q: "Can I advertise offers on glasses?", a: "Yes, but offers must be clear, honest and not misleading. State the terms and end dates, and check the GOC and ASA rules. Don't leave old offers on your site once they've finished." },
      { q: "What photos work best?", a: "Real ones of your shop, your team and the testing room. People like to know what to expect. Keep them bright and current. Avoid showing patients, and don't use stock photos only." },
    ],
  },
  vets: {
    worries: [
      { t: "Who do I call at night?", d: "A worried owner needs out-of-hours information fast. Put it at the top of your site and in your Google profile." },
      { t: "What will it cost?", d: "Vet bills can be frightening. Be open on pricing where you can, and say how you give estimates for treatment." },
      { t: "Will my pet be looked after kindly?", d: "People treat pets like family. Show your team with warm photos, and describe how you handle nervous animals." },
    ],
    mistakes: [
      { t: "Burying emergency details", d: "If out-of-hours advice is on page three, panicked owners give up. Make it the first thing visitors see." },
      { t: "Only talking about illness", d: "Routine care is the start of the relationship. Make pages for jabs, neutering and puppy and kitten checks too." },
      { t: "Unclear prices or services", d: "RCVS guidance asks for clear information. Keep your fees and what's included easy to find and correct." },
    ],
    pageIdeas: ["Emergency and Out-of-Hours Vet Care in Newport", "Puppy and Kitten First Visits in Newport", "Pet Vaccinations and Health Checks in Newport", "Looking After an Older Pet: Senior Check-ups in Newport"],
    reviews: "Pet owners love to talk about the animal, so reviews come naturally if you ask kindly. Send a short message after a routine visit, not during a crisis. Invite honest feedback and keep it optional. Reply warmly, and mention the pet's name only if the owner did. Never share clinical detail in a public reply. Don't offer rewards. Check the RCVS's current guidance on advertising and client communication.",
    firstMonth: ["I'd make sure your emergency and out-of-hours details are clear on your profile and website.", "I'd check that every service is listed on your profile and plan simple pages for routine care.", "I'd set up a gentle review routine for after routine visits and suggest team photos."],
    faqs: [
      { q: "Can I post pet photos?", a: "Yes, with the owner's permission. Happy photos make your profile feel warm. Don't include anything that identifies the owner, and avoid pictures of animals in distress. Keep captions simple and kind." },
      { q: "How do I handle a review about a pet that died?", a: "Reply with great care. Offer sympathy, avoid clinical detail and invite them to talk privately. Don't be defensive in public. Remember that other pet owners read your reply to see how you treat people." },
      { q: "Should I list prices online?", a: "Where you can, yes. Common prices like jabs and check-ups help owners plan. Say what's included, and make clear that treatment costs vary. Check the RCVS's current guidance on transparency about fees." },
    ],
  },
  "architects-and-surveyors": {
    worries: [
      { t: "Where do I even start?", d: "Most clients have never hired an architect. Add a simple page that walks through the stages, from first chat to site." },
      { t: "Will planning permission be a nightmare?", d: "People fear refusals and delays. Explain how you help with applications, without promising any outcome." },
      { t: "Can I see what you've done?", d: "Clients want proof of taste and skill. Show a tidy portfolio, with the type of job and the place." },
    ],
    mistakes: [
      { t: "Portfolio with no explanation", d: "Beautiful photos say little to Google or a nervous client. Add the brief, the challenge and what you did." },
      { t: "Hidden registration details", d: "ARB or RICS membership builds trust only if people can see it. Show it clearly and link to the public register." },
      { t: "Skipping the beginner guides", d: "People search 'do I need planning permission' long before they hire. Write simple guides and invite them to get in touch." },
    ],
    pageIdeas: ["House Extension Design and Planning in Newport", "Do You Need Planning Permission? A Newport Homeowner Guide", "Building Surveys and Home Buyer Reports in Newport", "Structural Engineer Reports for Wall Removal in Newport"],
    reviews: "Design and survey projects run for weeks or months, so ask when a stage finishes, like planning approval or handover. A personal message works best. Invite clients to say what the project was and what working with you was like. Don't write it for them, and don't offer rewards. Reply to all feedback, including criticism, politely. Check your professional body's rules (ARB, RICS) on how you use client feedback in marketing.",
    firstMonth: ["I'd review your Google profile for the right category and a clear list of services.", "I'd choose your strongest projects and plan portfolio pages with real detail.", "I'd plan two or three beginner guides on planning and surveys, and check your registration details are easy to find."],
    faqs: [
      { q: "Do guides really bring clients?", a: "They can. People often research for weeks before hiring anyone. A helpful, honest guide puts you in front of them early. Keep it general and clear, and make it easy for readers to get in touch." },
      { q: "Can I show client homes in my portfolio?", a: "Only with their permission. Avoid addresses and personal details. Many firms show the area rather than the street. Agree this with clients at the start, so it never becomes awkward." },
      { q: "How should I describe my fees?", a: "Say how you charge, such as fixed fees or stages, and what drives the cost. A few clear lines help people feel safe. Don't promise exact figures before you know the job." },
    ],
  },
  "financial-advisers-and-mortgage-brokers": {
    worries: [
      { t: "How do you get paid?", d: "People worry about hidden commission. Say plainly how you're paid, on every service page, in simple words." },
      { t: "Are you properly authorised?", d: "Anyone can say they give advice. Show your FCA authorisation and Register number, and link to the Financial Services Register." },
      { t: "Will I be pushed into something?", d: "Pushy selling puts people off. Describe how an appointment works and what the person is not obliged to do." },
    ],
    mistakes: [
      { t: "Publishing without approval", d: "Every page and post is a financial promotion. Have your compliance contact approve content before it goes live." },
      { t: "Missing authorisation details", d: "FCA details tucked away in the footer aren't enough. Make them clear and consistent." },
      { t: "One page for all services", d: "A first-time buyer, a pension saver and someone remortgaging want different things. Make a page for each, with simple, fair wording." },
    ],
    pageIdeas: ["First-Time Buyer Mortgages in Newport: How a Broker Helps", "Remortgaging Your Newport Home: Things to Think About", "Pension and Retirement Planning Conversations in Newport", "How We Are Paid: Fees and Commission Explained"],
    reviews: "Reviews in financial services need care. Ask only if your compliance team agrees, and keep the request neutral and optional. Never suggest a review about returns or outcomes, and don't offer rewards. Reply without mentioning any advice or personal finances. Because reviews can count as financial promotions, check the FCA's current rules and ask your compliance contact how to handle them, including how you display ratings on your site.",
    firstMonth: ["I'd check your Google profile and website show your FCA details clearly and consistently.", "I'd plan plain-English pages for each service, and send each draft to your compliance contact for approval.", "I'd agree with you, and your compliance team, a safe way to ask for and reply to reviews."],
    faqs: [
      { q: "Does social media count as a financial promotion?", a: "Often yes. Posts, videos and web pages can all be financial promotions if they invite people to take up a service. Have them approved by an authorised firm, and check the FCA's current rules." },
      { q: "Can I show review stars on my site?", a: "Maybe, but treat it carefully. Selecting only good reviews can mislead. Ask your compliance contact and check the FCA's current rules before showing ratings or quoting reviews, and keep dates visible." },
      { q: "What should my guides cover?", a: "Questions people ask in plain words, such as what a deposit is or how remortgaging works. Keep it general and fair, state risks where needed and avoid anything that sounds like personal advice." },
    ],
  },
  "tutors-and-schools": {
    worries: [
      { t: "Is the tutor safe with my child?", d: "Parents want to be sure. Say clearly whether you hold an enhanced DBS check, and explain how lessons work, at home, online or in a centre." },
      { t: "Does the tutor know the exam?", d: "Parents want the right subject and level. Show your qualifications and teaching experience on a clear page for each subject." },
      { t: "What happens in a first lesson?", d: "Not knowing puts people off. Describe the first session simply, and how progress is shared with parents." },
    ],
    mistakes: [
      { t: "Offering 'all subjects, all levels'", d: "It sounds unfocused. Pick your strongest subjects and levels and give each a page." },
      { t: "Posting only in September", d: "Searches peak before exams and at the start of term. Post tips and openings several weeks earlier." },
      { t: "Hiding the safety details", d: "DBS status and insurance should be visible. Put them in one clear place on your site and profile." },
    ],
    pageIdeas: ["GCSE Maths Tutor in Newport", "11 Plus and Primary Tutoring in Newport", "A Level Science Tutoring in Newport", "Short Training Courses for Newport Businesses and Staff"],
    reviews: "Parents and learners are often glad to share how lessons went, so ask at a natural point, such as the end of a term or after an exam block. A friendly message with your link is enough. For children, ask the parent, and don't use a child's name or photo without clear consent. Never offer free lessons for reviews. Reply politely and keep pupil results private unless the family has agreed.",
    firstMonth: ["I'd set up your Google profile with the right subjects, levels, area and online options.", "I'd plan a page for each subject and level you teach, with qualifications and DBS information shown clearly.", "I'd draft a simple calendar of posts ahead of exams and the next term."],
    faqs: [
      { q: "Should I mention exam results?", a: "Only if they are true, recent and not misleading, and with permission. Avoid promising grades. Say what you do to help, rather than what a pupil will achieve. Keep private details out of anything public." },
      { q: "Do I need a website if I teach online?", a: "It helps. Parents like to check who you are before they book. A simple site with your subjects, qualifications and how lessons work is enough. Add a contact form and keep it current." },
      { q: "How do I show I'm safe to work with children?", a: "Say if you hold an enhanced DBS check and when it was issued, and mention any safeguarding training. Be clear on how lessons run. Parents notice honesty and appreciate straightforward detail." },
    ],
  },
  "insurance-brokers": {
    worries: [
      { t: "Will I get the right cover?", d: "People fear finding out too late that they weren't covered. Explain in plain words what each type of cover usually includes, and point to a call for personal advice." },
      { t: "Are you really independent?", d: "Customers wonder who you work for. Be open about the insurers you use and how you're paid." },
      { t: "Who helps if I need to claim?", d: "Claims are when a broker proves their worth. Say how you support clients during a claim, and who to ring." },
    ],
    mistakes: [
      { t: "Generic 'insurance' content", d: "A van driver and a landlord need different things. Give each type of cover its own page and examples." },
      { t: "Quote forms that are too long", d: "Long forms lose people. Offer a phone number and a short form, then collect the detail in conversation." },
      { t: "Unclear regulatory information", d: "FCA registration and complaints details should be easy to see. Make them obvious on every key page." },
    ],
    pageIdeas: ["Business Insurance for Newport Small Firms", "Landlord Insurance in Newport: What to Check", "Van and Tradesperson Insurance in Newport", "What Public Liability Insurance Covers: A Plain Guide"],
    reviews: "Many people only think about their broker when something goes wrong, so reviews often come after a claim or a good renewal. Ask kindly and keep it optional, and don't offer rewards. Reply politely and don't share any policy detail in public. Because your marketing must be fair, clear and not misleading, don't pick only the flattering quotes on your site. Check the FCA's current rules and ask your compliance contact.",
    firstMonth: ["I'd check your Google profile and make sure FCA details show on your site.", "I'd plan separate pages for each type of cover, in everyday language.", "I'd look at your quote form and call-to-action and suggest simpler options."],
    faqs: [
      { q: "Can I explain what policies cover?", a: "Yes, in general terms, but be careful. Say cover varies by policy and insurer, and avoid anything that reads like personal advice. Make it fair and clear, and have it checked by your compliance contact." },
      { q: "How do I compete with comparison sites?", a: "Offer what they can't: a real person, local knowledge and help with claims. Say so clearly, with examples of how you help. Don't run down comparison sites. Just show your own value." },
      { q: "Do I need case studies?", a: "They can help if they're true and anonymous. Describe the situation and the kind of cover discussed, without client names or any claim of outcomes. Get consent and check your compliance team is happy." },
    ],
  },
  "it-support-and-software": {
    worries: [
      { t: "How fast will you respond?", d: "When systems are down, minutes matter. State your usual response times and your support hours plainly on your site and profile." },
      { t: "Will they talk in jargon?", d: "Business owners don't want to feel lost. Use simple words and explain each technical term in one line." },
      { t: "Is my data safe with you?", d: "Handing over access is a big step. Explain how you protect client data, and show any accreditations you actually hold." },
    ],
    mistakes: [
      { t: "Listing services as buzzwords", d: "Words like 'digital transformation' mean little. Say what you do, such as 'fix email problems' or 'set up new laptops'." },
      { t: "No proof of results", d: "Buyers want examples. Share short stories with the problem, your work and what changed, without naming clients unless they agree." },
      { t: "Ignoring small local firms", d: "You may chase big accounts, but a local shop or surgery often needs you most. Have a page speaking to them." },
    ],
    pageIdeas: ["Managed IT Support for Newport Small Businesses", "Cyber Security Checks and Cyber Essentials Help in Newport", "Microsoft 365 Setup and Support in Newport", "Computer and Laptop Repairs in Newport"],
    reviews: "Business customers are busy, so make reviews easy. Ask after you've solved something, with a short message and a direct link. Suggest they mention the type of help and how quick you were, in their own words. Don't offer discounts for reviews. Reply to each one, and if something went wrong, say what you changed. Don't reveal client systems or security details in a public reply.",
    firstMonth: ["I'd check your Google profile and categories, and list your main services in plain words.", "I'd review your site for jargon and plan pages for your three most important services.", "I'd turn one or two real fixes into short, anonymous case stories."],
    faqs: [
      { q: "Can I show client logos?", a: "Only with permission. Some clients prefer privacy, especially for security work. An anonymous description, like 'a Newport dental practice', often works just as well. Get agreement in writing if you do name them." },
      { q: "Should I list prices?", a: "A starting price or sample packages helps. IT can vary a lot, so explain what changes the cost. Don't promise exact totals without knowing the setup. Clear, honest ranges calm nervous buyers." },
      { q: "What about security badges?", a: "Show only ones you really hold, and link to proof where you can. Explain in one line what each badge means. Out-of-date or unearned badges damage trust, so check them yearly." },
    ],
  },
  restaurants: {
    worries: [
      { t: "Is the food what I fancy?", d: "People decide by looking. Put your full menu on your website as text and upload bright, current photos to your profile." },
      { t: "Can I eat here with my dietary needs?", d: "Allergies and diets matter. Mark halal, vegetarian, vegan and gluten-free options clearly, and say how allergens are handled." },
      { t: "Will we get a table?", d: "Nobody wants to turn up and be turned away. Give a booking link, keep hours exact and update bank holiday opening early." },
    ],
    mistakes: [
      { t: "Menu as a PDF only", d: "It's slow on phones and hard for Google to read. Put it on a normal page too." },
      { t: "Wrong holiday hours", d: "Showing 'open' when you're shut gets angry reviews. Set special hours in your profile before each holiday." },
      { t: "Dark or old photos", d: "A gloomy picture puts people off. Update photos regularly with real dishes and the room as it looks now." },
    ],
    pageIdeas: ["Our Menu: Dishes, Prices and Allergen Information", "Book a Table in Newport: Groups, Birthdays and Celebrations", "Halal and Vegetarian Dining in Newport", "Takeaway and Delivery from Our Newport Kitchen"],
    reviews: "Diners are happiest when the plates are cleared, so a small card or QR code on the table or bill works nicely. You can also message booked guests the next day. Keep it friendly and optional, and don't give free desserts for reviews. Reply to every review in a warm, personal way. For complaints, say sorry, say what you'll do and invite them to talk to the manager.",
    firstMonth: ["I'd check your Google profile for categories, hours, menu and dining options.", "I'd put your menu and booking details into clear pages on your site.", "I'd suggest a simple photo schedule and a table-card review routine."],
    faqs: [
      { q: "How often should I post on Google?", a: "A post a week is plenty. Share a special, an event or a new dish. Keep it short and use a good photo. It shows your profile is alive, which helps people trust that you're open." },
      { q: "Should I use delivery apps?", a: "They bring orders but take a cut, so decide with your own numbers. Whatever you choose, link your own ordering option too, so regulars can order direct. Keep menus and prices the same across all places." },
      { q: "What do I do about a bad review?", a: "Reply quickly and politely, apologise where it fits and offer to put things right offline. Never argue. Future diners often judge you by how you respond, more than by the complaint itself." },
    ],
  },
  "salons-and-barbers": {
    worries: [
      { t: "Will I like the result?", d: "Hair is personal. Show recent photos of your own work, labelled by service, so people can picture themselves in the chair." },
      { t: "How much will it cost?", d: "Nobody likes a surprise at the till. List your services with prices or a range, and say if length or thickness changes things." },
      { t: "Can I fit it in my day?", d: "Time is tight. Show an easy booking link and how long each service usually takes." },
    ],
    mistakes: [
      { t: "Booking only by phone or DM", d: "You can't answer mid-haircut. Add a booking button to your profile and site." },
      { t: "Same old photos", d: "Photos from three years ago make the shop look closed. Add new ones weekly, with the service named." },
      { t: "Forgetting quiet days", d: "Tuesdays stay empty if nobody knows about offers. Post a midweek deal on your profile." },
    ],
    pageIdeas: ["Gents Haircuts and Beard Trims in Newport", "Colour, Balayage and Highlights in Newport", "Wedding and Event Hair in Newport", "Prices and Booking: Our Full Service List"],
    reviews: "Clients are at their happiest right after a great cut, so ask then. A friendly word at the till, plus a card or QR code, works well. You can also text the link that evening. Invite them to mention the service they had. Keep it optional, and don't give discounts for reviews. Reply to every one with thanks. If someone's unhappy, offer to put it right and invite them to ring or pop in.",
    firstMonth: ["I'd set up your Google profile with every service, a booking link and accurate hours.", "I'd plan a weekly photo routine with captions that name the service.", "I'd build a simple prices and booking page and a review prompt at the till."],
    faqs: [
      { q: "Do I need a website as well as a profile?", a: "A simple one helps. It can hold your price list, booking link and a gallery. It also gives Google more to read about what you do. Keep it quick to load and easy to use on a phone." },
      { q: "Can I post client photos?", a: "Yes, with the client's clear permission. Ask before you post, and respect a no. Some people prefer their face hidden, so offer to show only the hair. Never tag them without asking." },
      { q: "How do I deal with no-shows?", a: "Say your policy plainly on your booking page, and send reminders. Be fair and consistent. A friendly message the day before cuts no-shows. Keep it short and kind, so it feels like service, not nagging." },
    ],
  },
};
