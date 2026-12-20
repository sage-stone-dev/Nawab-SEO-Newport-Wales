import type { IndustryDeep } from './types';

export const INDUSTRY_DEEP_A: Record<string, IndustryDeep> = {
  plumbers: {
    sections: [
      {
        h: "What a stressed customer checks in ten seconds",
        p: [
          "Someone with water on the floor is not in a reading mood. They glance at three things: the star rating, the photos, and whether the phone number is easy to tap. If one of those is missing, they swipe to the next plumber.",
          "So build your online presence around that glance. A rating with plenty of recent reviews, a few real photos of your van and your work, and a number at the top of every page. That is most of the battle.",
        ],
      },
      {
        h: "Setting up the Google profile for a plumbing business",
        p: [
          "Your main category is Plumber. If you also fit a second category truthfully, such as Boiler repair service or Drainage service, add it. Do not pile on categories you do not really offer.",
          "Use your real trading name, with no extra keywords. If you work from home and visit customers, you can hide your address and show a service area instead. Choose the places you genuinely want to work in.",
        ],
        list: [
          "Services: add each job as its own line, such as tap repairs, radiator swaps, toilet repairs and leak tracing, with a short plain description.",
          "Photos: a clear shot of you, the van with your name on it, and before and after pictures of tidy work. Keep customers' faces and house numbers out of shot.",
          "Questions and answers: add your own common questions, such as whether you work weekends, and answer them yourself.",
          "Hours: if you do emergencies, say so in the description. Only set 24 hours if you truly answer the phone then.",
        ],
      },
      {
        h: "Gas work, registration and what to show",
        p: [
          "In Great Britain, anyone who works on gas appliances must be on the Gas Safe Register. If you do boilers, gas fires or hobs, show your Gas Safe registration number on your website and in your profile description. Customers are told to check it, so make that easy.",
          "If you do not do gas work, say so plainly. It saves wasted calls. Rules and wording change, so check the current Gas Safe guidance. If you are a member of a trade body, name it, but only if you really are.",
        ],
      },
      {
        h: "What a boiler page should answer",
        p: [
          "People who type 'boiler service Newport' have a short list of worries. Answer them in the order they think of them. What does a service include? How long does the visit take? Do I need to be in? What happens if you find a fault?",
          "Add the makes you work on, how a customer can book, and a line on how you handle a boiler that cannot be fixed. Be careful with price words. If you give a rough range, say what it depends on. Do not copy another firm's page. Write it as if you were talking to a neighbour.",
        ],
      },
      {
        h: "A realistic month for a small plumbing firm",
        p: [
          "Picture a one-van firm. In week one, the owner fixes the profile: categories, services, area, hours, and a missed-call text so jobs under a sink are not lost. In week two, they write one proper page, say for leak repairs, with photos from three real jobs.",
          "In week three, they start a habit: a review request text sent from the van before driving off. In week four, they check Google Search Console (a free Google tool that shows what people searched before finding you) and see which phrases bring visits. Then they write the next page. Small, steady work adds up. Nobody can promise a rank, but a tidy, honest profile gives you a fair chance.",
        ],
      },
    ],
    faqs: [
      { q: "Should I list every town in South Wales as my service area?", a: "No. A long, vague list looks like you cover nowhere properly. Pick the places you can reach quickly and want work from. You can widen it later once you are sure those jobs are worth the drive." },
      { q: "Do I need to show my Gas Safe number if I only fit bathrooms?", a: "If you do not touch gas appliances, you do not need to show one, but say clearly that you do not do gas work. If any job involves gas, the work must be done by someone on the Gas Safe Register. Check the current rules." },
      { q: "Can I use a stock photo of a plumber on my profile?", a: "It is better not to. Stock photos look fake, and people notice. A plain phone photo of your own van, your tools or a finished job tells a customer you are real. Just make sure private details like house numbers are not visible." },
      { q: "How many pages should a plumber's website have?", a: "Enough to cover each main job on its own: leaks, boilers, bathrooms, drains. Four or five good pages beat twenty thin ones. Add a contact page and an about page with your photo and credentials." },
    ],
    checklist: [
      "Add your Gas Safe number to the profile description and website footer, if you do gas work.",
      "Write the three questions customers ask most on the phone, and answer them in the profile Q&A.",
      "Set up a missed-call text that sends your booking link.",
      "Take five fresh photos this week: you, the van, and three finished jobs.",
      "List each job you do as a separate service line with a short description.",
      "Check your hours match what you really do, including bank holidays.",
      "Put your phone number at the top of every page, as a tap-to-call link.",
      "Send one review request text after your next job, and reply to every review you get.",
    ],
  },

  electricians: {
    sections: [
      {
        h: "How people decide who to let into the house",
        p: [
          "Electrical work worries people more than most jobs, because the risk is hidden behind the wall. So they look for signs that you are careful. Do you have proper schemes behind your name? Do your photos show tidy work? Do your reviews mention that you explained things?",
          "A customer may not know a consumer unit from a socket. What they do know is whether you sound clear. Plain English on your page is a trust signal on its own.",
        ],
      },
      {
        h: "Registration and proof: what to show and where",
        p: [
          "In the UK, many electricians join a competent person scheme, such as NICEIC or NAPIT, which lets them self-certify certain work. Some also show TrustMark. If you belong to one, show the name and your membership number on your profile description, website footer and quotes.",
          "Do not copy a badge you are not entitled to use. Schemes check this. Also state your insurance cover in general terms. Wales has its own building rules, so check the current guidance and what applies to each job. If unsure what you can claim, ask your scheme.",
        ],
      },
      {
        h: "Writing for the landlord who just needs a certificate",
        p: [
          "A letting agent's phone rings. A tenancy is ending and the landlord needs an electrical safety report. They search, compare two or three firms, and pick the one that explains the process fastest.",
          "Your EICR page (an Electrical Installation Condition Report, a check of the fixed wiring) should say what happens on the visit, how long it may take, what the report looks like, what codes like C1 or C2 mean in simple terms, and what happens if a fault is found. Add how to book several flats at once. That one detail can win a repeat customer.",
        ],
      },
      {
        h: "Profile details specific to electricians",
        p: [
          "Primary category: Electrician. Secondary only if true, for example Electrical installation service. Add services such as fuse board changes, extra sockets, outdoor lighting, smoke alarm fitting and EV charger installs.",
        ],
        list: [
          "Photos: a neat consumer unit after a change, labelled circuits, a tidy socket install. Make sure no customer details show.",
          "Description: lead with who you serve and your scheme, then the work you do.",
          "Q&A: 'Do you give a written quote?' and 'Will you certify the work?' are ideal.",
          "Posts: a short note when you finish a notable job type, such as a garage supply for a charger.",
        ],
      },
      {
        h: "Mistakes seen with electrical firms",
        p: [
          "Using a trade badge image that links to nothing. Show the number so people can check it. Another slip is a single 'services' page listing twelve jobs in one paragraph. Google and customers both struggle to see what you are best at.",
          "A third is vague reviews. 'Great service' helps a little. A review that says you explained the fuse board and left the place clean helps far more. You cannot write it for them, but a polite message asking them to say what you did gives them the nudge.",
        ],
      },
    ],
    faqs: [
      { q: "Is an EICR page really worth writing separately?", a: "Yes. Landlords and letting agents search for that exact job. A page that explains the visit, the report and next steps lets Google match you to those searches. Mixed into a long services page, the details usually get lost." },
      { q: "Can I show NICEIC or NAPIT logos on my website?", a: "Only if you are a current member and the scheme's own rules allow it. Show your membership number too, so customers can check. Rules about logo use change, so ask your scheme for the current guidance before you add anything." },
      { q: "Should I put prices on my electrician website?", a: "You do not have to, but some guidance helps. A line like 'quotes are free and written' or 'most socket jobs are priced by the point' reassures people. If you do show figures, keep them current and say what is included." },
      { q: "Do EV charger pages bring real enquiries?", a: "They can, because people search very specifically for that work. Explain the survey, the type of supply needed, and who applies for any grant or network approval. Do not promise what a grant covers, as schemes change. Say to check current details." },
    ],
    checklist: [
      "Add your scheme name and membership number to the profile description and website footer.",
      "Write a separate page for EICR reports aimed at landlords and agents.",
      "State your insurance in plain words on the about page.",
      "Photograph a neat consumer unit job, with no customer details in view.",
      "Add 'Will you certify the work?' to the profile Q&A and answer it.",
      "List fuse boards, extra sockets, lighting, smoke alarms and EV chargers as separate services.",
      "Put a short 'what happens on the visit' section on every service page.",
      "Ask your next landlord customer to mention the type of report in their review.",
    ],
  },

  roofers: {
    sections: [
      {
        h: "The photo test every roofer faces",
        p: [
          "Few homeowners can climb a ladder and check a roof for themselves. So they judge you by pictures. A gallery of real slates, tiles, flat roofs and chimneys does more selling than any slogan.",
          "Take photos safely and always from the ground, a drone-free angle or the scaffold, never by risking yourself. Show before and after. Note the roof type, the problem and the fix in a line underneath.",
        ],
      },
      {
        h: "Profile settings for a roofing business",
        p: [
          "Primary category: Roofing contractor. Add a second only if it is true. Your services could include slate repairs, tile replacement, flat roof coverings, fascias and soffits, guttering, chimney repointing and leadwork.",
          "If you work out of a yard or unit with a real address, you can show it. If you work from home, hide it and use a service area. Pick the districts you really visit often.",
        ],
        list: [
          "Hours: roofers are often on a roof by 8am. Say so, and say when you answer the phone.",
          "Q&A: 'Do you give free quotes?', 'Can you work in the rain?' and 'Do you put up scaffolding?' are good ones.",
          "Photos: lead with your best finished roof, not a van selfie.",
        ],
      },
      {
        h: "After a storm: what to do on the website",
        p: [
          "When the wind blows, searches rise for emergency help. Have a page ready before it happens. Say what you can do quickly, such as temporary covers, and what needs a proper repair later. Be honest about how fast you can really reach someone.",
          "Add a short note on what a customer should do in the meantime. Keep out of unsafe areas, take photos for insurance from the ground, and ring you. Safety advice shows you care. Avoid scare tactics. People can smell pressure selling.",
        ],
      },
      {
        h: "Trust details for roofers and what to check",
        p: [
          "The National Federation of Roofing Contractors (NFRC) is a well-known trade body, and TrustMark is a government-endorsed scheme for home improvement firms. If you belong, say so and show your membership details. Do not show any badge you do not hold.",
          "If you offer guarantees, spell out in plain words what is covered and for how long, and who backs it. Check current consumer rules on cancellation rights and written quotes. Some roofing work also needs building regulations approval, so check the current position with the local authority.",
        ],
      },
      {
        h: "A sensible first month for a roofing firm",
        p: [
          "Imagine a two-person crew. Week one: gather ten good job photos and label them. Week two: fix the profile and add services. Week three: publish one detailed repair page and one flat roof page. Week four: set up a review text after every job and an emergency page for stormy weeks.",
          "That is a modest plan, but it is real work customers can see. Rankings can move up and down, and nobody can fix them in advance. What you can control is how complete and honest your information looks.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to post roof photos with house details?", a: "Keep it private. Crop out house numbers, street signs and number plates, and ask the owner if they are happy for the work to be shown. Describing the area in general terms, such as 'a terrace in Newport', is enough." },
      { q: "Should a roofer have separate pages for tiles, slates and flat roofs?", a: "Yes, if you do all three. Each roof type has its own problems and its own customers. A flat roof owner and a slate owner are asking different questions, so give each a page with matching photos and plain explanations." },
      { q: "What if a competitor leaves a fake bad review on my profile?", a: "Do not argue publicly. Reply politely, say you cannot match it to a job, and invite them to contact you. Then flag it to Google as a policy violation. Fake reviews are not allowed, and in the UK they are also banned by law." },
      { q: "Do I need a guarantee page?", a: "It helps, if you offer one. People want to know what is covered, for how long and what to do if there is a problem. Keep it short and honest. If you do not offer one, say how you handle problems after the job." },
    ],
    checklist: [
      "Gather ten real job photos and add a short caption to each.",
      "Choose Roofing contractor as the primary category and list each roofing service.",
      "Write a page for flat roofs and another for slate or tile repairs.",
      "Build a short storm and emergency page with honest response times.",
      "Show NFRC or TrustMark details only if you are a current member.",
      "Add 'Do you give free quotes?' to the profile Q&A.",
      "Set your service area to the districts you really work in.",
      "Text every customer a review link after the scaffold comes down.",
    ],
  },

  builders: {
    sections: [
      {
        h: "Why a builder's website is really a portfolio",
        p: [
          "People spend months choosing a builder, then watch them work in their home for weeks. They want to see that you have done this before. Your site should feel like a well-kept album of finished projects, each with a story.",
          "Think of each project page as a mini case study. Not made up, but from real jobs: what the house was like, what the owners wanted, what got in the way, and how it was solved.",
        ],
      },
      {
        h: "What a project page should contain",
        p: [
          "Write in the order a customer would ask. Start with the type of job and the kind of property. Then the brief, the timescale in rough terms, and any surprises, such as old wiring or damp found behind plaster. Surprises shown honestly build more trust than a spotless story.",
        ],
        list: [
          "Three to eight photos, in order from start to finish.",
          "A line on who did what: your own team, plus any trades you brought in.",
          "A note on planning permission or building control, if involved, without giving legal advice.",
          "A short quote from the owner, only with their permission and only if genuine.",
        ],
      },
      {
        h: "Trade bodies, schemes and paperwork",
        p: [
          "The Federation of Master Builders (FMB) is a well-known trade body, and TrustMark is a government-endorsed scheme. Show membership only if you really have it. Many jobs also touch building regulations, and in Wales approval is dealt with through the local authority or an approved inspector.",
          "On your site, explain how you handle the paperwork, who deals with building control, and how you deal with insurance and deposits. Check the current consumer rules for home improvements, including written contracts and cancellation periods.",
        ],
      },
      {
        h: "Making the quote request easy but useful",
        p: [
          "A bare 'contact us' box brings messy enquiries. A short form works better. Ask what the job is, the property type, the postcode area, a rough timing and a way to upload phone photos. You get better leads and fewer time-wasters.",
          "Say what happens next, such as a call first, then a visit to measure up. If you cannot visit for a while, say so. Honesty about your diary is better than a slow reply.",
        ],
      },
      {
        h: "A realistic quarter of content for a small builder",
        p: [
          "Imagine a firm of five. Month one: tidy the Google profile and write up their two best past jobs as project pages. Month two: add a page for each main service, such as extensions, lofts and kitchens, linking to those projects.",
          "Month three: write two helpful guides, perhaps on what to ask before hiring a builder and how a typical extension is sequenced. Throughout, ask each finished client for a review. There are no guarantees on results, but you give Google and customers plenty to understand and trust.",
        ],
      },
    ],
    faqs: [
      { q: "Should I show prices on my builder website?", a: "You do not have to, because every job differs. But you can explain what affects cost, such as access, materials and layout, and how you quote. That saves time and filters out people who are not ready. Never show a price you cannot stand behind." },
      { q: "How do I get permission to show a customer's home?", a: "Ask in writing before you publish, and keep the message. Say where the photos will appear. Leave out the address and anything private. If a customer says no, respect it. Plenty of other work can fill the gallery." },
      { q: "Do I need a separate Google profile for each service?", a: "No. Google wants one profile for your business. Use the services section to list each type of work, and give each its own page on your website. Extra fake profiles can lead to suspension." },
      { q: "Is video worth it for a builder?", a: "Short phone videos can help, such as a walk-through of a finished kitchen. Keep them honest and simple. Good photos matter more at first. Do not spend money on glossy video before the basics of your profile and pages are right." },
    ],
    checklist: [
      "Write up your two best finished jobs as full project pages.",
      "List extensions, lofts, kitchens and refurbs as separate services in the profile.",
      "Add a quote form that accepts phone photos.",
      "Explain on the site how you handle building control and paperwork.",
      "Show FMB or TrustMark membership only if you hold it.",
      "Ask permission in writing before publishing any customer's home.",
      "Draft a guide titled something like 'What to ask before you hire a builder'.",
      "Ask each finished client to name the job type in their review.",
    ],
  },

  dentists: {
    sections: [
      {
        h: "Three kinds of patient, three different searches",
        p: [
          "The patient in pain wants to know who can see them today. The person moving house wants a practice near the new address. The person who dislikes dentists wants reassurance before booking. Each is on your website for a different reason.",
          "So do not hide the answers. Put 'Taking new patients' and your emergency arrangements where the eye falls first, then give nervous patients a page that speaks kindly to them.",
        ],
      },
      {
        h: "Registration and honest claims",
        p: [
          "Dental professionals must be registered with the General Dental Council (GDC), and in Wales private dental services are regulated by Healthcare Inspectorate Wales (HIW). Show each clinician's name, role and GDC number on your team page, and your practice's registration details where required.",
          "Advertising rules, from the GDC and the ASA, expect claims to be honest and backed up. Words like 'best' or 'painless' can cause trouble. Be careful with before and after pictures. Check the current rules before you publish any of them.",
        ],
      },
      {
        h: "Profile details for a dental practice",
        p: [
          "Primary category: Dentist. Add specific ones only where they are accurate, such as Cosmetic dentist or Emergency dental service, if you really offer it.",
        ],
        list: [
          "Booking link: make it go to the right page for new patients.",
          "Services: check-ups, hygiene, fillings, crowns, implants, whitening, clear aligners. List only what you offer.",
          "Attributes: tick accessibility details, such as step-free access, only if true.",
          "Q&A: 'Do you accept NHS patients?', 'Is there parking nearby?' and 'What if I am scared?'",
        ],
      },
      {
        h: "Treatment pages that calm the nerves",
        p: [
          "Pick a treatment page, such as a crown. Say who it is for, how many visits, what the numb feeling is like, how to care for it afterwards, and what could go wrong. Explain risks plainly. A patient who has read honest information is easier to treat and more likely to return.",
          "Avoid long lists of clinical terms. If a word is needed, explain it in brackets. And always say how to get in touch if something feels wrong after treatment.",
        ],
      },
      {
        h: "Replying to reviews without breaching privacy",
        p: [
          "A patient may leave a review mentioning their treatment. You must not confirm they were a patient or discuss their care in public. Keep the reply short: thank them, express regret if they were unhappy, and invite them to contact the practice.",
          "Never offer a discount or gift for a review. Do not filter who you ask, as review gating is against Google's rules. Ask everyone, and let the reviews fall as they may.",
        ],
      },
    ],
    faqs: [
      { q: "Should my profile say if I take NHS patients?", a: "Yes, be clear and keep it current. Many searches include the words NHS or new patients. If your lists are full, say so rather than letting people call in vain. Update it whenever it changes." },
      { q: "Can I post before and after smile photos?", a: "They can help, but they need care. Patients must agree, the images must be genuine and not misleading, and the advert rules from the ASA and GDC apply. Check the current guidance before you use them, and never edit the pictures." },
      { q: "How do I deal with a one-star review from a patient?", a: "Reply calmly and briefly, without confirming any treatment details. Invite them to call the practice manager. Take real complaints seriously offline. If the review breaks Google's rules, you can report it, but do not expect every report to succeed." },
      { q: "Do I need a page for emergency dental care?", a: "If you see urgent cases, yes. State what counts as an emergency, how to reach you out of hours and what to do while waiting. Be honest about what you cannot handle. Where relevant, point people to NHS urgent dental advice." },
    ],
    checklist: [
      "Put 'Taking new patients' status and NHS or private details on the profile and homepage.",
      "List each clinician with role and GDC number on the team page.",
      "Add your booking link to the profile.",
      "Write one treatment page for your most-booked treatment, with risks explained.",
      "Create an anxious patients page in warm, plain language.",
      "Check every advert claim and photo against current GDC and ASA guidance.",
      "Add three real Q&As to the profile, including parking and access.",
      "Reply to reviews without mentioning anyone's treatment.",
    ],
  },

  solicitors: {
    sections: [
      {
        h: "Why people hesitate before contacting a law firm",
        p: [
          "Most people fear two things: cost and jargon. They imagine a meter running every minute and a letter they cannot understand. Your website can calm both. Explain how you charge, and write like a person.",
          "Add the faces of the people they will speak to. A small photo and a two-line bio can make the first call feel less scary.",
        ],
      },
      {
        h: "The SRA basics for your website",
        p: [
          "The Solicitors Regulation Authority (SRA) regulates solicitors and firms in England and Wales. It expects firms to show certain details clearly, such as your regulated status and, for some services, price and service information. Check the current SRA transparency rules and your own situation.",
          "Show your firm's SRA number, the legal name and the way clients can complain. If you hold a quality mark like Lexcel or the Conveyancing Quality Scheme, mention it only if you are currently accredited.",
        ],
      },
      {
        h: "A page for each stage of a house move",
        p: [
          "Conveyancing is a long process, so write it as a journey. Instructing you, searches, contract pack, enquiries, exchange, completion. Give a plain line on each stage and what the client must do.",
          "Add a section on what slows things down, such as missing ID or a chain. This is the kind of page people share with friends and family. Keep timings as general guides, not promises, because they depend on others.",
        ],
        list: [
          "Who is the page for: first-time buyer, seller, remortgage?",
          "What you need from them on day one.",
          "How and when you will update them.",
          "What is included in your fee, and what is extra, such as search costs.",
        ],
      },
      {
        h: "Profile details for a law firm",
        p: [
          "Primary category: Solicitor, or Law firm if more suitable. Add services like conveyancing, wills and probate, family law and employment. Add opening hours and whether you offer video or phone appointments.",
          "Use your real firm name. If you have more than one office, each real office can have its own profile with its own address. Do not set up extra listings for rooms you do not staff.",
        ],
      },
      {
        h: "Helpful content that is not legal advice",
        p: [
          "General guides are fine and often popular, such as 'What happens when someone dies without a will?' Keep them clear, dated and general. Add a line that the page is information, not advice for a specific case, and invite readers to get in touch.",
          "Update them when the law or fees change. An old page with wrong information is worse than none. Put the review date at the top.",
        ],
      },
    ],
    faqs: [
      { q: "Do I have to publish my prices?", a: "For some types of work, SRA rules say you must publish price and service information. Other work may not need it, but openness helps trust anyway. Check the current SRA rules for each service you offer, and keep the figures up to date." },
      { q: "Can I ask clients for reviews after completion?", a: "Yes, ask everyone, fairly and politely, at a natural moment such as after completion. Do not offer gifts or discounts, and do not ask only happy clients. Never mention case details in your reply." },
      { q: "Should each solicitor have an individual page?", a: "It is a good idea. People often want to know who will handle their matter. Include role, area of work, regulator details and a short human summary. Keep the facts accurate, and update the page when people join or leave." },
      { q: "Is a blog necessary for a law firm?", a: "Not necessarily. A few well-made guides on your main areas of work beat a long list of rushed posts. Choose topics clients keep asking about, write simply, and review them regularly for accuracy." },
    ],
    checklist: [
      "Show your firm's SRA number and regulated status in the footer.",
      "Publish a fees and services page for work where the SRA expects it.",
      "Write a stage-by-stage conveyancing page.",
      "Add a short bio and photo for each fee earner.",
      "Mention accreditations like Lexcel or CQS only if current.",
      "Add video, phone and in-person appointment options to your profile.",
      "Date every guide and set a reminder to review it.",
      "Ask every client for a review at completion, with no incentives.",
    ],
  },

  accountants: {
    sections: [
      {
        h: "The calendar drives the searches",
        p: [
          "Accountancy demand follows deadlines. The self assessment deadline, the end of the tax year, company year-ends and new-business registrations all bring bursts of searching. If you prepare early, you meet people while they are still looking.",
          "Map your year on one page. Write down the dates your clients care about, and plan a guide or a page update a few weeks before each. Check HMRC's current dates, because they can change.",
        ],
      },
      {
        h: "Different clients, different pages",
        p: [
          "A new sole trader asks 'Do I need to register with HMRC?'. A limited company director asks about dividends. A landlord asks about property income. They each want to see their own situation described.",
        ],
        list: [
          "Sole traders: what records to keep, how a return works, when to pay.",
          "Limited companies: accounts, filing, payroll, and who deals with Companies House.",
          "Landlords: rental income, allowable costs in general terms, record keeping.",
          "Start-ups: choosing a business structure, with a note to ask for advice.",
        ],
      },
      {
        h: "Titles, bodies and what to check",
        p: [
          "The word 'accountant' is not protected in the same way as some other titles. That makes credentials matter more. Show any membership of a body such as ICAEW, ACCA, AAT or the Institute of Certified Bookkeepers, and say what level you hold.",
          "Firms offering tax or accountancy services also usually need to be supervised for anti-money laundering, often by HMRC or a professional body, and may need to register with the ICO for data protection. Check the current rules and show what applies to you.",
        ],
      },
      {
        h: "Being clear about money without scaring people",
        p: [
          "Many people avoid an accountant because they expect a huge bill. A simple fee guide helps. You could say 'Our self assessment returns start from' and name what is included. Only use prices you will honour.",
          "If you quote fixed monthly fees, state what is covered and what costs extra. Explain onboarding, such as getting authorised with HMRC. That removes the fear of the unknown.",
        ],
      },
      {
        h: "What a quiet-season month could look like",
        p: [
          "Say it is early summer, and not busy. This is a good time to rewrite service pages and fix the Google profile. Gather questions clients asked in spring, and answer the five most common in a guide.",
          "Then set a calendar: draft the January self assessment page in November, publish early December, and refresh after the deadline. It is steady, unglamorous work, and it gives you something ready when the rush comes.",
        ],
      },
    ],
    faqs: [
      { q: "Should I name the software I use, such as Xero?", a: "It can help, because some people search for an accountant who works with the software they already use. Add a short line saying which packages you support and whether you offer set-up help. Only list ones you really use." },
      { q: "How do I show I am qualified?", a: "Name your professional body and your level, and add your membership details if you can. Say plainly what you are qualified to do. If you are not a chartered or certified accountant, do not imply it. Check your body's current advertising rules." },
      { q: "Can I use client names in testimonials?", a: "Only with clear written permission, and take care with financial details. Many firms use first names and business types instead. Never copy reviews from elsewhere. Do not ask for or accept reviews written by staff or friends." },
      { q: "Is a guide on tax deadlines worth the effort?", a: "It often is, since people search just before each deadline. Keep it short, state the date and the date it was checked, and link to the official HMRC page. Update it every year so the dates stay correct." },
    ],
    checklist: [
      "Write a one-page calendar of client deadlines and plan content a month before each.",
      "Create separate pages for sole traders, limited companies and landlords.",
      "Show your professional body and level on the about page.",
      "Check anti-money laundering supervision and ICO registration, and show what applies.",
      "Publish a clear fee guide with what is included.",
      "List the software packages you support.",
      "Refresh your deadline guide every year, with a 'last checked' date.",
      "Ask clients for reviews that name their business type, not their figures.",
    ],
  },

  "estate-and-letting-agents": {
    sections: [
      {
        h: "Two businesses under one roof",
        p: [
          "Sales and lettings are almost separate trades with different customers. A seller wants a valuation and a firm sale. A landlord wants rent paid and the property kept in good order. A tenant wants a clean home and a quick answer.",
          "Your online presence should treat them separately. A valuation page, a landlord page and a tenant page, each with its own plain heading and next step.",
        ],
      },
      {
        h: "Wales: licensing, redress and money protection",
        p: [
          "In Wales, landlords and agents who let and manage property must be registered and licensed through Rent Smart Wales. If you handle lettings, show your licence details clearly. Check the current Rent Smart Wales rules for what applies to you.",
          "Agents also need to belong to a redress scheme, such as The Property Ombudsman or the Property Redress Scheme, and lettings agents holding client money need client money protection. Many agents also show Propertymark membership. Show only what you hold, and check the current legal requirements.",
        ],
      },
      {
        h: "Valuation page: what a seller wants to read",
        p: [
          "Start with the question 'What is my home worth?' Then tell them how you work it out: recent sales nearby, the condition of the home, and what is for sale now. Explain what happens at a valuation visit, how long it lasts and what they need to have ready.",
          "Add your fee in plain terms, how long you tie them in for, and how you advertise. Avoid vague words like 'unbeatable'. Remember the rules on fair property descriptions and fees. Check the current guidance.",
        ],
      },
      {
        h: "Using portals without losing your own site",
        p: [
          "Most buyers browse property portals, and that is fine. Your website still has a job. It shows who you are, how you work and the areas you know. Use it to help sellers and landlords choose you.",
          "Keep your name, address, phone and opening hours matching on the portals, your website and your Google profile. If the branch is staffed, show real team members, not stock photos.",
        ],
      },
      {
        h: "Landlord-focused material that earns trust",
        p: [
          "A landlord wonders what happens if the tenant stops paying, or a boiler fails on a Sunday. Answer those on a landlord page: your management levels, maintenance process, rent collection and who the landlord speaks to.",
          "Add a short checklist of documents that a rental usually needs, such as gas and electrical safety records and an energy performance certificate, with a reminder to check the current rules. Keep it a helpful guide, not legal advice.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need separate Google profiles for sales and lettings?", a: "Only if they operate as separate branches with their own addresses and staff. Google does not allow duplicate listings for the same location. If one office handles both, keep one profile and use services and posts to cover each side." },
      { q: "How do I show Rent Smart Wales details?", a: "Put your licence number or registration details in the footer and on your landlord page, in plain words. If you are unsure what to display, check Rent Smart Wales for the current guidance. Never show a number you do not hold." },
      { q: "Can I ask tenants for reviews?", a: "Yes, but also ask landlords and sellers, since they are the ones paying you. Ask everyone, not only happy customers. Never offer a reward. Reviews that mention the service, such as communication or repairs, are most useful." },
      { q: "Should I write about each neighbourhood?", a: "Yes, if you really know it. Use real facts, such as nearby schools, transport links and the feel of the streets, and do not copy from elsewhere. If you cannot say something true and useful, leave that page until you can." },
    ],
    checklist: [
      "Show your Rent Smart Wales details on the landlord page and footer.",
      "Add your redress scheme and Propertymark membership if you hold them.",
      "Create separate pages for valuations, landlords and tenants.",
      "Explain how you set a valuation, in five plain lines.",
      "Match your branch name, address and phone on every portal and listing.",
      "Add real team photos and short bios.",
      "Write a landlord checklist of required documents, with a note to check current rules.",
      "Ask sellers and landlords for reviews, not just tenants.",
    ],
  },

  "private-clinics": {
    sections: [
      {
        h: "How patients pick a private clinic",
        p: [
          "Someone paying for health care wants proof of three things: that the clinician is properly qualified, that the clinic is safe and that the price is clear. They will read your site more slowly than they read most others.",
          "That slowness is good news. A calm, well-organised site stands out because many others are rushed and vague.",
        ],
      },
      {
        h: "Regulators and registers to name",
        p: [
          "In Wales, independent healthcare is regulated by Healthcare Inspectorate Wales (HIW). Doctors are listed on the General Medical Council (GMC) register, nurses with the Nursing and Midwifery Council (NMC), and other professionals with their own bodies. Show each person's name, role and registration number.",
          "Display your clinic's registration details where required. Check the current rules for your service, as they differ depending on what you provide.",
        ],
      },
      {
        h: "Advertising treatments carefully",
        p: [
          "The ASA and CAP codes apply strongly to health and beauty. There are strict rules about advertising prescription-only medicines to the public, so check current guidance carefully before naming certain treatments in adverts, posts or page titles.",
          "Results claims need proof, testimonials must be genuine, and before and after photos must be honest. A safe approach is to describe the consultation, the process and the risks, and let the clinician talk about suitability in person.",
        ],
      },
      {
        h: "What a treatment page should include",
        p: [
          "Take a mole check or a health screening. Say who it suits, what happens, how long it takes, what the clinician looks for, what the next steps are and where the results go. Explain what the test cannot tell you. It reassures people that you do not oversell.",
        ],
        list: [
          "Who will see you and their qualifications.",
          "What the price covers and what might cost extra.",
          "Risks, side effects and aftercare in plain words.",
          "How to reach the clinic if something worries you afterwards.",
          "A reminder that NHS care remains available.",
        ],
      },
      {
        h: "Profile choices and review replies",
        p: [
          "Choose the category that matches what you actually do, such as Medical clinic or Skin care clinic. List services honestly and make sure photos show the real premises and equipment. Include accessibility information and the nearest parking or transport if you know it.",
          "When replying to reviews, never mention anyone's condition or treatment, even to thank them. A short reply that invites contact is enough. If a review looks fake, report it to Google rather than arguing in public.",
        ],
      },
    ],
    faqs: [
      { q: "Can I list prices on my clinic website?", a: "Yes, and it is usually helpful. Clear prices reduce worry. Show what is included, any follow-up costs, and the consultation fee. Keep them current. Make sure the way you present offers does not break the ASA's advertising rules." },
      { q: "Do I have to show clinician registration numbers?", a: "It is good practice and builds trust. Show the register name and number for each clinician, so patients can check. Rules about what clinics must display can vary, so check the current requirements with your regulator." },
      { q: "Can I post patient testimonials?", a: "Be very careful. They must be genuine, the patient must agree, and they must not mislead about results. Medical privacy matters. Google reviews are often safer than quotes on your own site. Check ASA guidance before using any testimonial." },
      { q: "Is it okay to write blog posts about conditions?", a: "Yes, if the content is accurate, written or reviewed by a qualified clinician, and dated. Explain symptoms, when to seek urgent help and what a consultation involves. Do not promise cures, and do not use scare tactics." },
    ],
    checklist: [
      "Add each clinician's name, role, register and registration number.",
      "Display your HIW registration information where required.",
      "Check page titles and posts for prescription-only medicine wording.",
      "Write a treatment page with risks and aftercare for your most requested service.",
      "Publish a price list with what is included.",
      "Take real photos of the reception, treatment rooms and entrance.",
      "Add accessibility and parking details to the profile.",
      "Write a standard review reply that never mentions health details.",
    ],
  },

  "physiotherapists-and-chiropractors": {
    sections: [
      {
        h: "Writing about the problem, not the profession",
        p: [
          "A person with a sore shoulder rarely thinks, 'I need musculoskeletal therapy.' They type 'shoulder pain when lifting arm'. Write pages that start with the problem in their words, then explain how you assess and treat it.",
          "A page called 'Runner's knee' will often meet a visitor sooner than a page called 'Sports physiotherapy'. You can still link the two.",
        ],
      },
      {
        h: "Registration: who must be on which register",
        p: [
          "Physiotherapists must be registered with the Health and Care Professions Council (HCPC), and 'physiotherapist' is a protected title. Chiropractors must be registered with the General Chiropractic Council (GCC). Osteopaths have the General Osteopathic Council. Many physios also belong to the Chartered Society of Physiotherapy.",
          "Show each practitioner's registration number beside their photo. Do not use a title you are not entitled to use. Check the current rules and advertising guidance from the ASA, CAP and your regulator.",
        ],
      },
      {
        h: "Setting up booking so people really book",
        p: [
          "Pain does not wait. If your booking system shows free slots tomorrow, link it from your Google profile and put the button at the top of your pages. If you are fully booked, say when the next opening is.",
          "Say how long the first appointment lasts, what to wear, whether to bring scans or letters and what happens at the end of it. Mention whether people need a GP referral, which is often not needed for private care but may be for insurers.",
        ],
      },
      {
        h: "Claims that deserve extra care",
        p: [
          "Treatment advertising must not overpromise. Avoid saying you cure a condition, and be careful with claims about conditions such as headaches, asthma or colic in babies, because the ASA has paid close attention to chiropractic claims in the past. Check the current guidance.",
          "Stick to what you can show. Describe how you assess, what approaches you use and how you measure progress. Say when you would refer someone back to their GP.",
        ],
      },
      {
        h: "A sample plan for a two-room practice",
        p: [
          "Imagine a small practice with one physio and one chiropractor. In week one they set up the booking link and fix hours. In week two they write pages for the three problems they see most. In week three they add practitioner profiles with registration numbers.",
          "In week four they send a review request after each discharge, without asking anyone about their medical details. Results can vary, and no plan can promise bookings. But clear pages and a working booking link remove the common reasons people give up.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a page for every body part?", a: "Not for every one, but for your most common problems yes: back, neck, shoulder, knee and so on. Pick what you treat often. A short, honest page with a clear next step is better than many thin, copied pages." },
      { q: "Can I mention that I treat headaches or children's conditions?", a: "Be careful. Claims about conditions need evidence and must follow ASA and CAP rules, and the ASA has taken action on chiropractic claims before. Check the current guidance and your regulator, and describe what you do rather than what you cure." },
      { q: "Should I have one Google profile per practitioner?", a: "Usually the business should have one profile. Individual practitioners can have their own only if they meet Google's rules, such as being publicly visible and customer-facing under their own name. Duplicates can cause problems, so read the current Google guidelines." },
      { q: "How do I ask for reviews without privacy problems?", a: "Ask everyone, and tell them they can write about the service, such as friendliness and clear advice, without mentioning health details. In replies, never confirm someone was a patient or what you treated. Never offer a reward." },
    ],
    checklist: [
      "Add each practitioner's HCPC or GCC number next to their photo.",
      "Link your online booking page from the Google profile and every page.",
      "Write pages for your three most common problems, in patient words.",
      "State the first appointment length and what to bring.",
      "Check every claim against ASA and CAP guidance.",
      "Upload real photos of the treatment room, reception and team.",
      "State when you refer back to the GP.",
      "Send review requests after discharge, with a note not to share health details.",
    ],
  },
};
