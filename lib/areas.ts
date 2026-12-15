// Newport neighbourhoods. Each page has its own story, tips and local angle so no two pages say the same thing.
// The stories are made-up examples, not real clients. Landmarks stay generic where we could not check a name.
// Add real local detail (clients, photos, streets) as you gain it. That makes each page stronger.

export type Zone = 'Central' | 'West' | 'North' | 'East';

export type Area = {
  slug: string;
  name: string;
  zone: Zone;
  postcodes: string;
  intro: string;
  landmarks: string;
  trades: string;
  angle: string;
  story: string;
  tips: string[];
  searches: string[];
};

export const ZONES: Zone[] = ['Central', 'North', 'West', 'East'];

export const AREAS: Area[] = [
  // ───────── Central ─────────
  {
    slug: 'newport-city-centre',
    name: 'Newport City Centre',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'Ever pulled out your phone in town and typed "cafe near me"? That is the city centre in one go. Newport (Casnewydd) has the most people walking past and the most businesses fighting for them.',
    landmarks: 'Kingsway, Friars Walk, Newport Market, Newport railway station and the University of South Wales city campus',
    trades: 'cafes and restaurants, solicitors, accountants, dentists, salons and shops',
    angle:
      'Lots of searches here come from people already in town, holding a phone. They want to know one thing: are you open right now? Your hours, photos and reviews matter even more than your website.',
    story:
      'Picture a small cafe near the station. The owner changed the sign last month, but Google still says the cafe shuts at 3pm. A hungry commuter searches "cafe near Newport station" at 4pm, sees "Closed" and walks on by. The coffee is great. The listing is wrong. One quick edit to the opening hours puts that cafe back in front of people who are ready to buy.',
    tips: [
      'Check your opening hours today, and add special hours for bank holidays.',
      'Add fresh photos of your door and inside, so people spot you from the street.',
      'Reply to every review, even the short ones. It shows you are there.',
    ],
    searches: ['dentist Newport city centre', 'cafe near Newport station', 'barber Newport NP20'],
  },
  {
    slug: 'stow-hill',
    name: 'Stow Hill',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'Choosing a solicitor or an accountant is a big step. People do not rush it. They read, compare and look for someone they can trust. Stow Hill is where many of those firms are.',
    landmarks: 'Newport Cathedral, the Civic Centre and the Stow Hill conservation area',
    trades: 'solicitors, accountants, dentists, physiotherapists and small consultancies',
    angle:
      'Professional services win on trust. Clear pages, real team names and honest reviews do more here than clever slogans.',
    story:
      'Picture a small law firm near the courts. Its website has one page called "Services" with a long list of everything it does. Someone searches "wills solicitor Newport" and lands on a page about ten other things. They leave. The firm is good, but the page does not match the question. A separate page for wills, with who it is for and what happens next, helps a worried visitor feel they are in the right place.',
    tips: [
      'Give each main service its own page, with a plain-English summary at the top.',
      'Show the real names and photos of your team.',
      'Check the advertising rules from your professional body before you publish claims.',
    ],
    searches: ['solicitor Stow Hill Newport', 'accountant Newport NP20', 'physio Newport city'],
  },
  {
    slug: 'st-woolos',
    name: 'St Woolos',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'What do you do after a hospital visit? Often you grab your phone and look for help close by. St Woolos sits just above the centre and has the Royal Gwent Hospital nearby.',
    landmarks: 'the Royal Gwent Hospital and Cardiff Road',
    trades: 'pharmacies, physiotherapists, opticians, cafes, taxi firms and student lettings',
    angle:
      'People looking for health help want quick answers: where are you, are you open and can I book? Make those answers easy to find.',
    story:
      'Picture a physiotherapist who treats patients near the hospital. After an appointment, a patient searches "physio near me" on their phone. The physio\'s profile has no booking link and no photos of the clinic. The patient cannot tell if the place is friendly or even open, so they pick the next one down the list. A booking link and three clear photos would have made the choice easy.',
    tips: [
      'Add a booking link to your profile, so people can book in one tap.',
      'Say clearly if you take new patients.',
      'Keep your category simple and true. Use as few categories as you can.',
    ],
    searches: ['physiotherapist St Woolos Newport', 'pharmacy near Royal Gwent Hospital', 'taxi Cardiff Road Newport'],
  },
  {
    slug: 'pillgwenlly',
    name: 'Pillgwenlly (Pill)',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'Pill is full of independent shops and food places by the River Usk. Many people here search for something very exact, not just "a shop". That is good news if you describe what you sell well.',
    landmarks: 'Commercial Road, the Transporter Bridge and the River Usk waterfront',
    trades: 'restaurants, grocers, wholesalers, tailors, transport firms and import businesses',
    angle:
      'Shoppers search for the exact item or food they want. The more clearly you list what you sell, the more often you can match them.',
    story:
      'Picture a family-run grocer on a busy street. Customers do not search "shop". They search for the exact thing they want, like a certain spice or type of rice. The grocer\'s profile just says "Grocery store" and has no products on it. A few photos of the shelves and a list of the main products would tell Google, and customers, exactly what is on offer.',
    tips: [
      'Add your main products to your profile, with a photo of each if you can.',
      'Write your description in plain words, the way customers say it.',
      'Make sure your name, address and phone match on every directory.',
    ],
    searches: ['halal restaurant Pill Newport', 'grocer Commercial Road Newport', 'taxi Pillgwenlly'],
  },
  {
    slug: 'maesglas',
    name: 'Maesglas',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'Maesglas is where trade customers go when they need something fast. If you sell to builders or other firms, you know they have no time for slow replies.',
    landmarks: 'the Maesglas industrial estate and trade counters',
    trades: 'trade suppliers, garages, builders\' merchants, tool hire and delivery firms',
    angle:
      'Trade buyers search for specific products and stock. A clear list of what you sell and when you open beats a page full of slogans.',
    story:
      'Picture a tool hire firm on the trade estate. A builder needs a breaker by 7am and searches on his phone from the van. The firm opens at 7, but its listing says 8. The builder rings someone else. Trade customers are in a hurry and they trust the listing. The right hours, a phone number that works with one tap and a clear list of what you hire can save that call.',
    tips: [
      'Check your opening hours, especially early mornings.',
      'Add your phone number so people can tap and call.',
      'List the products or tools you stock, one by one.',
    ],
    searches: ['builders merchant Newport', 'tool hire Maesglas', 'garage near Maesglas Newport'],
  },
  {
    slug: 'victoria',
    name: 'Victoria',
    zone: 'Central',
    postcodes: 'NP20',
    intro:
      'Old houses are lovely, but they leak, creak and crack. Victoria has plenty of older homes, so people often need a repair in a hurry.',
    landmarks: 'Belle Vue Park and Corporation Road',
    trades: 'plumbers, builders, takeaways, tutors, hairdressers and letting agents',
    angle:
      'When something breaks, people search with words like "emergency" and "today". If you really can help fast, say so clearly.',
    story:
      'Picture a plumber on a cold night. A tenant in an older terrace sees water coming through the ceiling and types "emergency plumber Newport". She taps the first profile that shows "Open now" and a phone number. The plumber who answers gets the job. If your hours or service area are missing, you are not in the running at all. Only say "emergency" if you really can come out.',
    tips: [
      'Set your service area so Victoria is included.',
      'Only say "emergency" or "24 hours" if it is true.',
      'Post photos of real jobs, so people can see your work.',
    ],
    searches: ['plumber Victoria Newport', 'builder near Belle Vue Park', 'letting agent NP20'],
  },

  // ───────── North ─────────
  {
    slug: 'allt-yr-yn',
    name: 'Allt-yr-yn',
    zone: 'North',
    postcodes: 'NP20',
    intro:
      'Allt-yr-yn sits on a hill north-west of the centre, and it has a lot of students. Student life runs on a calendar, and so does the way people search.',
    landmarks: 'the University of South Wales Allt-yr-yn campus and Allt-yr-yn Road',
    trades: 'student lettings, takeaways, cafes, tutors and home services',
    angle:
      'Demand goes up and down with the university year. Posts that match the time of year keep your profile fresh.',
    story:
      'Picture a takeaway near the university campus. In September, lots of new students arrive and search "takeaway near me" on their phones. Late-night hours, a menu with photos and a fresh post saying "Welcome back" help the takeaway stand out. In the summer, when the students have gone, a post about local regulars keeps the profile looking alive all year.',
    tips: [
      'Post a "welcome back" message in September, and a summer one in July.',
      'Put your full menu and late-night hours on your profile.',
      'Add a photo of your best-selling dish.',
    ],
    searches: ['takeaway Allt-yr-yn', 'student letting agent Newport', 'cafe near Allt-yr-yn campus'],
  },
  {
    slug: 'gaer',
    name: 'Gaer',
    zone: 'North',
    postcodes: 'NP20',
    intro:
      'In Gaer, folk know their neighbours. A good word from next door counts for a lot. The trick is getting that word written down where new people can see it.',
    landmarks: 'the local shops and community facilities',
    trades: 'hairdressers, convenience stores, takeaways, handymen and childcare',
    angle:
      'Neighbours trust neighbours. Reviews are word of mouth that anyone can read, so they are a big deal here.',
    story:
      'Picture a hairdresser whose clients all came from word of mouth. It has worked for years. Then a new neighbour asks the community Facebook group, and nobody can remember the salon\'s name. When she searches Google, the salon has four reviews and no photos. The neighbours who love the work never wrote anything down. A friendly "Would you leave us a review?" for every client, not just the happy ones, slowly changes that.',
    tips: [
      'Ask every client for a review. Do not pick and choose.',
      'Never offer a discount or gift for a review. Google does not allow it.',
      'Add photos of your work, but only with the client\'s permission.',
    ],
    searches: ['handyman Gaer Newport', 'hairdresser Gaer', 'childminder Gaer NP20'],
  },
  {
    slug: 'bettws',
    name: 'Bettws',
    zone: 'North',
    postcodes: 'NP20',
    intro:
      'Bettws is a close community in north-west Newport. People like to use someone nearby who they can trust and who picks up the phone.',
    landmarks: 'the Bettws local shops and the nearby Brynglas Tunnels',
    trades: 'handymen, convenience shops, takeaways, tutors and community services',
    angle:
      'Keep it simple. A clear service list, a phone number and the words "serving Bettws" are often enough to get the call.',
    story:
      'Picture a handyman who gets all his work from Facebook. He is brilliant, but when someone searches "handyman Bettws", only a few old posts appear and there is no phone number. A simple one-page website with his services, the areas he covers and a number to tap would give Google something to show. It also gives a customer who has never met him a reason to trust him.',
    tips: [
      'Put your phone number on every page, big and easy to tap.',
      'List every job you do, such as shelves, fencing and flat-pack.',
      'Say which areas you cover, and name Bettws.',
    ],
    searches: ['handyman Bettws Newport', 'takeaway Bettws', 'tutor Bettws NP20'],
  },
  {
    slug: 'malpas',
    name: 'Malpas',
    zone: 'North',
    postcodes: 'NP20',
    intro:
      'Malpas is full of family homes with gardens that need a hand. When the sun comes out, everyone wants help at once.',
    landmarks: 'Malpas Road and the nearby Brynglas Tunnels',
    trades: 'gardeners, home improvement firms, vets, hairdressers and local clinics',
    angle:
      'Garden and home jobs are seasonal. Get your pages and photos ready before the busy weeks, not during them.',
    story:
      'Picture a gardener in spring. Everyone wants their lawn sorted at the same time, and they all search "gardener Malpas" in the same week. The gardener with before and after photos, a list of jobs like lawn cutting and hedge trimming, and an easy way to ask for a quote gets the calls. The gardener with a blank profile gets nothing.',
    tips: [
      'Take before and after photos on every job, and ask the owner first.',
      'List each job separately, such as lawns, hedges and clear-ups.',
      'Add a "Get a quote" link before spring arrives.',
    ],
    searches: ['gardener Malpas', 'vet Malpas Newport', 'hairdresser Malpas NP20'],
  },

  // ───────── West ─────────
  {
    slug: 'rogerstone',
    name: 'Rogerstone',
    zone: 'West',
    postcodes: 'NP10',
    intro:
      'Rogerstone is a big residential area on the western edge of Newport. Lots of families live here, and lots of them need a plumber, a sparky or a dentist close to home.',
    landmarks: 'Fourteen Locks Canal Centre and the Monmouthshire and Brecon Canal',
    trades: 'plumbers, electricians, roofers, dentists, driving instructors and childcare',
    angle:
      'Some people here search "Rogerstone", some "Newport". Name both on your page so you show up for either.',
    story:
      'Picture an electrician who lives in Rogerstone but set up his profile years ago as "serving Newport". A homeowner types "electrician Rogerstone" and sees three others first. His service area never mentioned Rogerstone, and neither did his website. Adding the area to his profile, and writing one honest page about the work he does around Rogerstone, tells Google where he really works.',
    tips: [
      'Add Rogerstone to the service area on your profile.',
      'Write one page about your work in Rogerstone, in your own words.',
      'Put your phone number at the top of that page.',
    ],
    searches: ['electrician Rogerstone', 'roofer NP10', 'driving instructor Rogerstone'],
  },
  {
    slug: 'bassaleg',
    name: 'Bassaleg',
    zone: 'West',
    postcodes: 'NP10',
    intro:
      'Bassaleg is a leafy village-style area west of Newport with easy road links. People here often plan bigger home and garden projects, so they take their time choosing.',
    landmarks: 'Bassaleg Road and the area around Tredegar Park',
    trades: 'landscapers, builders, roofers, dentists, pubs and restaurants',
    angle:
      'Big jobs need big proof. Customers want to see finished work before they ask for a quote.',
    story:
      'Picture a landscaper who builds patios and garden rooms. A homeowner planning a big job does not call the first name she sees. She opens three profiles and looks at the photos. The landscaper with a gallery of finished jobs, each with a short note about what was built, wins the quote. The one with two blurry pictures does not. Big jobs need big proof.',
    tips: [
      'Build a photo gallery with a short note under each job.',
      'Write a "How we quote" page, so people know what happens next.',
      'Ask for reviews that mention the type of job, such as "new patio".',
    ],
    searches: ['landscaper Bassaleg', 'roofer Bassaleg Newport', 'restaurant Bassaleg'],
  },
  {
    slug: 'duffryn',
    name: 'Duffryn',
    zone: 'West',
    postcodes: 'NP10',
    intro:
      'Duffryn is a mostly residential area in west Newport. Tredegar House and Tredegar Park are close by, so there is a steady flow of visitors as well as locals.',
    landmarks: 'Tredegar House, Tredegar Park and the Duffryn Community Link',
    trades: 'cafes and venues, home services, tutors, hairdressers and car services',
    angle:
      'Visitors often search "near me" when they are already out. Good photos and current hours help a nearby cafe or venue catch them.',
    story:
      'Picture a small cafe near Tredegar House. On a sunny weekend, families searching "cafe near me" are walking past. The cafe\'s profile still shows last summer\'s hours and has no photos of the cakes. A post about the weekend menu, fresh photos and the right hours give that cafe a fair chance of a busy Saturday. A wrong listing never helps.',
    tips: [
      'Update your hours at the start of each season.',
      'Post about events, special menus and school holidays.',
      'Add new photos of your food or venue every month.',
    ],
    searches: ['hairdresser Duffryn', 'plumber Duffryn Newport', 'cafe near Tredegar House'],
  },

  // ───────── East ─────────
  {
    slug: 'maindee',
    name: 'Maindee',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'Maindee has a busy high street full of independent shops, food places and barbers. When there are lots of choices on one street, small details decide who gets the customer.',
    landmarks: 'Chepstow Road and the Maindee Triangle',
    trades: 'independent shops, takeaways, grocers, barbers, tutors and letting agents',
    angle:
      'With similar shops side by side, the one that shows prices, photos and a booking button usually wins. Make it easy to choose you.',
    story:
      'Picture a barber on Chepstow Road. A few other barbers are within a few minutes\' walk, and customers pick by price, photos and a booking button. This barber gives great cuts but has only one photo and no price list. The barber next door shows a full menu, plenty of photos and "Book now". Showing prices and photos is not showing off. It just makes the choice easy.',
    tips: [
      'List every service with a price or a price range.',
      'Add a booking link to your profile.',
      'Post new photos of your work each week.',
    ],
    searches: ['barber Maindee', 'takeaway Maindee Newport', 'letting agent NP19'],
  },
  {
    slug: 'beechwood',
    name: 'Beechwood',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'Beechwood is a leafy area just east of the centre, with older homes and parks. Older houses come with older problems, and people search for the exact one.',
    landmarks: 'Beechwood Park and the Chepstow Road side',
    trades: 'builders, decorators, damp specialists, dentists, physiotherapists and cleaners',
    angle:
      'Owners of older houses search for the exact fault, like damp or old plaster. A page for each job matches those searches.',
    story:
      'Picture a builder who fixes damp in older houses. An owner notices the wall going green and searches "damp specialist Newport". The builder\'s website just says "building and repairs", so Google has no reason to show it. One page about damp, one about old plaster and one about windows would match the exact questions these homeowners ask.',
    tips: [
      'Write one page for each job you do, using the words owners use.',
      'Add before and after photos, with the owner\'s permission.',
      'Explain the problem in plain words before you talk about the fix.',
    ],
    searches: ['decorator Beechwood Newport', 'damp specialist Newport', 'physio Beechwood NP19'],
  },
  {
    slug: 'st-julians',
    name: 'St Julians',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'St Julians is a mix of families, working people and rented homes. That mix means landlords and tenants are both searching, and they want very different things.',
    landmarks: 'the local shops and the streets around Corporation Road',
    trades: 'letting agents, cleaners, takeaways, tutors and home-repair firms',
    angle:
      'Landlords and tenants ask different questions. Speak to each group on its own page.',
    story:
      'Picture a letting agent whose website talks to landlords and tenants on the same page. A landlord searching "property management Newport" and a tenant searching "flat to rent NP19" both land there, and both feel it is not really for them. Two clear pages, one for landlords and one for tenants, each with its own questions and its own contact button, fix that.',
    tips: [
      'Make one page for landlords and a separate one for tenants.',
      'Answer the top three questions each group asks.',
      'Ask both landlords and tenants for reviews.',
    ],
    searches: ['letting agent St Julians Newport', 'end of tenancy cleaning Newport', 'plumber NP19'],
  },
  {
    slug: 'shaftesbury',
    name: 'Shaftesbury',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'Shaftesbury is a small area in east Newport. Small areas mean fewer searches, so you need to think a little wider.',
    landmarks: 'the local shops and community facilities',
    trades: 'driving instructors, convenience shops, takeaways, tutors and handymen',
    angle:
      'Few people type the exact area name. Cover the wider east side of Newport and you reach far more customers.',
    story:
      'Picture a driving instructor in a small area. Not many people search "driving instructor Shaftesbury" each month, so the instructor thinks SEO is pointless. But learners also search "driving lessons east Newport", and the instructor covers Ringland and Beechwood too. Listing every area you cover, and the lesson types you offer, opens up many more searches than one small name does.',
    tips: [
      'List all the areas you cover, not just the one you live in.',
      'Describe each lesson type, such as beginner, refresher and intensive.',
      'Add a clear link or number for booking a first lesson.',
    ],
    searches: ['handyman Shaftesbury Newport', 'driving instructor NP19', 'takeaway Shaftesbury'],
  },
  {
    slug: 'ringland',
    name: 'Ringland',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'Ringland is a big estate in east Newport with its own shops and a strong community feel. People here often shop close to home.',
    landmarks: 'the Ringland local shops and community centre',
    trades: 'convenience shops, hairdressers, takeaways, childcare and tradespeople',
    angle:
      'Your business name, address and phone number must be the same everywhere. A muddle makes Google trust you less.',
    story:
      'Picture a corner shop with the same name written three ways: "Ringland Convenience", "Ringland Convenience Store" and "R. Convenience". The phone number on Google is also different from the one on Facebook. Google sees a muddle and trusts the shop a bit less. Picking one name, one number and one address, and using them everywhere, is a boring job that really helps.',
    tips: [
      'Choose one exact business name and use it everywhere.',
      'Check your phone number on Google, Facebook and any directory.',
      'Add a clear photo of your shop front, so people can find you.',
    ],
    searches: ['hairdresser Ringland Newport', 'plumber Ringland', 'childcare NP19'],
  },
  {
    slug: 'lliswerry',
    name: 'Lliswerry',
    zone: 'East',
    postcodes: 'NP19',
    intro:
      'Lliswerry is a large residential area in the south-east, near Spytty Retail Park and the Newport Wetlands. Big chains are close by, but local firms can still win.',
    landmarks: 'Spytty Retail Park and the Newport Wetlands',
    trades: 'garages and MOT centres, gyms, builders, takeaways and childcare',
    angle:
      'You are up against big names. Being the friendly, local choice, with proof in your reviews, is how you stand out.',
    story:
      'Picture an MOT garage near the retail park. Big chains show up in the Map Pack, and the garage thinks it cannot compete. But the garage answers every review, lists MOT, brakes and tyres as separate services and shows a clear "Book an MOT" link. Customers who want a local, friendly garage can see all of that at a glance. Small does not mean invisible.',
    tips: [
      'List MOT, servicing, brakes and tyres as separate services.',
      'Add a "Book an MOT" link to your profile.',
      'Reply to every review, good or bad, in a calm and friendly way.',
    ],
    searches: ['MOT Lliswerry', 'builder NP19', 'gym near Lliswerry'],
  },
  {
    slug: 'llanwern',
    name: 'Llanwern',
    zone: 'East',
    postcodes: 'NP18',
    intro:
      'Llanwern is a village on the eastern edge of Newport, near the Tata Steel works and the M4. Many firms here sell to other firms, not to shoppers.',
    landmarks: 'the Llanwern steelworks and the M4 corridor',
    trades: 'suppliers and contractors serving industry, pubs, B&Bs, haulage and home services',
    angle:
      'Business buyers have no time for fluff. Show what you stock, where you deliver and how to ask for a quote.',
    story:
      'Picture a supplier that sells to factories and building firms. A buyer searching for a part does not want chatty words. They want to know what you stock, how fast you can deliver and whether you can send a quote. A page that lists products, delivery areas and a quote form beats a page full of slogans. Business buyers are short on time, so keep it simple.',
    tips: [
      'List your products or services with short, clear descriptions.',
      'Say where you deliver and how fast.',
      'Add a quote form that asks for only the key details.',
    ],
    searches: ['haulage Llanwern Newport', 'industrial cleaning Newport', 'pub Llanwern'],
  },
  {
    slug: 'langstone',
    name: 'Langstone',
    zone: 'East',
    postcodes: 'NP18',
    intro:
      'Langstone is a village-style area east of Newport with good links to the M4. The Celtic Manor area is close, so events and visitors are part of life here.',
    landmarks: 'Langstone village and the nearby Celtic Manor area',
    trades: 'venues, hotels, restaurants, landscapers, builders and wellness services',
    angle:
      'For venues, photos and quick answers win. Show your space and answer the questions couples and guests always ask.',
    story:
      'Picture a small wedding venue. Couples search "wedding venue near Newport" months before they visit. They look at photos first, then ask how many guests the venue holds. A profile with strong photos, a clear guest number, a booking link and posts about open days answers those questions before the couple has to ask. The venue that answers first often gets the viewing.',
    tips: [
      'Upload photos of every room and outdoor space.',
      'Put your guest numbers and booking link where people can see them.',
      'Post about open days and new dates.',
    ],
    searches: ['landscaper Langstone Newport', 'wedding venue near Newport', 'restaurant Langstone'],
  },
  {
    slug: 'caerleon',
    name: 'Caerleon',
    zone: 'East',
    postcodes: 'NP18',
    intro:
      'Caerleon is famous for its Roman history, so visitors come from far away. Many of them plan before they arrive, and they plan on their phones.',
    landmarks: 'the Roman Fortress and Baths, the Amphitheatre and the Ffwrrwm craft centre',
    trades: 'pubs, cafes, B&Bs, gift shops, home services and estate agents',
    angle:
      'Visitors cannot walk in and look around first. Your profile is your front door, so make it welcoming.',
    story:
      'Picture a B&B owner who has lovely rooms but a plain profile. A couple planning a trip search "where to stay near the Roman baths" weeks ahead. They compare photos, location and reviews. The owner who adds room photos, answers common questions like parking and breakfast times, and posts about the season looks like the safer pick. Visitors cannot see your rooms first, so your profile has to show them.',
    tips: [
      'Add photos of every room, the breakfast and the front of the building.',
      'Answer common questions about parking and check-in times.',
      'Post about the season and local events.',
    ],
    searches: ['cafe in Caerleon', 'B&B Caerleon', 'plumber Caerleon NP18'],
  },
];

export const areasByZone = (z: Zone) => AREAS.filter((a) => a.zone === z);
