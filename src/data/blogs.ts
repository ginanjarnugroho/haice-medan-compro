import generatedBlogs from './generated-blogs.json';

export function formatBlogTimeAgo(dateStr: string, createdAt?: string, lang: 'en' | 'id' = 'en'): string {
  const now = Date.now();
  const isEn = lang === 'en';
  if (createdAt) {
    const ts = Date.parse(createdAt);
    if (!Number.isNaN(ts)) {
      const diffMs = Math.max(0, now - ts);
      const mins = Math.floor(diffMs / 60000);
      if (mins < 1) return isEn ? 'Just now' : 'Baru saja';
      if (mins < 60) return isEn ? `${mins}m ago` : `${mins} mnt lalu`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return isEn ? `${hours}h ago` : `${hours} jam lalu`;
      const days = Math.floor(hours / 24);
      if (days < 7) return isEn ? `${days}d ago` : `${days} hari lalu`;
    }
  }
  const dayTs = Date.parse(dateStr);
  if (!Number.isNaN(dayTs)) {
    const diffDays = Math.floor(Math.max(0, now - dayTs) / 86400000);
    if (diffDays === 0) return isEn ? 'Today' : 'Hari ini';
    if (diffDays === 1) return isEn ? 'Yesterday' : 'Kemarin';
    if (diffDays < 7) return isEn ? `${diffDays}d ago` : `${diffDays} hari lalu`;
    return new Date(dayTs).toLocaleDateString(isEn ? 'en-GB' : 'id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
  return dateStr;
}

export interface BlogSection {
  heading: string;
  body: string;
  bullets?: string[];
  linkToSlug?: string;
  linkLabel?: string;
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  keyword: string;
  category: string;
  readTime: string;
  date: string;
  createdAt?: string;
  authorName: string;
  authorRole: string;
  img: string;
  excerpt: string;
  tldr: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  comparisonTable?: BlogTable;
  faqs: BlogFaq[];
  relatedSlugs: string[];
  recommendedUnitId: number;
  recommendedUnitName: string;
}

export const BLOG_POSTS_EN: BlogPost[] = [
  {
    slug: 'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
    title: 'Lake Toba & Samosir 3D2N Itinerary: Best Medan Hiace Charter Route',
    metaTitle: 'Lake Toba 3D2N Itinerary & Hiace Rental from Medan',
    metaDesc:
      'Plan a 3-day 2-night Medan to Lake Toba & Samosir trip with our driver-approved route, travel times, toll tips, and Hiace Premio rates.',
    keyword: 'lake toba private hiace tour from medan',
    category: 'Travel Guide',
    readTime: '6 min read',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-hiace-lux.webp',
    excerpt:
      'Discover the smoothest 3D2N Lake Toba & Samosir Island itinerary from Medan or Kualanamu Airport without highway fatigue.',
    tldr:
      'A 3D2N Lake Toba & Samosir Island trip from Medan works best as a clockwise loop: Medan/KNO to Parapat via the Sinaksak toll road (3.5 hours), ferry to Tuk-Tuk Samosir, and return via Tele Tower and Berastagi highland in a Toyota Hiace Premio Luxury (from Rp 1,850,000/day with driver).',
    keyTakeaways: [
      'Use the Medan–Tebing Tinggi–Sinaksak toll road to cut Parapat travel time to 3.5 hours.',
      'Return via Tele Tower & Berastagi so your group never drives the same road twice.',
      'Hiace Premio Luxury (9 captain seats) prevents motion sickness on Samosir’s winding ridges.',
    ],
    sections: [
      {
        heading: 'How Long Does It Take to Drive from Medan to Lake Toba?',
        body: 'Via the Kuala Tanjung–Tebing Tinggi–Parapat (Sinaksak) expressway, driving from Medan city or Kualanamu International Airport (KNO) to Parapat takes approximately 3.5 to 4 hours covering 175 km. Departing before 08:30 AM lets your group arrive in Parapat in time for a lakeside lunch before boarding the afternoon ferry to Samosir Island.',
        bullets: [
          'Medan / Kualanamu (KNO) → Tebing Tinggi Toll: 1 hour 15 minutes',
          'Tebing Tinggi → Sinaksak / Pematang Siantar: 1 hour 10 minutes',
          'Siantar → Parapat Harbor (Ajibata / Tiga Raja): 1 hour 10 minutes',
        ],
        linkToSlug: 'kualanamu-airport-to-medan-berastagi-transfer-24h',
        linkLabel: 'Need a direct airport pickup? Read our 24/7 Kualanamu Airport Transfer Guide',
      },
      {
        heading: 'Day 1: Kualanamu Airport, Siantar Coffee Stop & Ferry to Samosir',
        body: 'Our chauffeur greets your family right at the Kualanamu arrival gate with cold bottled water and luggage assistance. Halfway through the journey in Pematang Siantar, we recommend a 30-minute stop at a heritage kopitiam for kaya toast and local Sumatra coffee. By 14:00, your Hiace boards the roll-on/roll-off ferry at Ajibata straight to Tuk-Tuk Peninsula, where lakeside resorts await.',
      },
      {
        heading: 'Day 2: Exploring Samosir Island — Tomok, Huta Siallagan & Bukit Holbung',
        body: 'Having your own chauffeur-driven Hiace on Samosir Island gives you total freedom without waiting for local shuttles. Spend the morning exploring the ancient stone chairs of Huta Siallagan and Sigale-Gale cultural dances in Tomok, then drive up to Bukit Holbung or Efrata Waterfall in the afternoon for sweeping caldera panoramas.',
      },
      {
        heading: 'Day 3: Scenic Return via Tele Observation Tower & Berastagi Highlands',
        body: 'Instead of backtracking through Parapat, our drivers take the dramatic Pangururan bridge and climb toward Menara Pandang Tele (1,700 meters above sea level). After sunset photos or morning mist views over the caldera, you descend past Sipiso-piso Waterfall and Berastagi fruit market before arriving back in Medan by dinner.',
        linkToSlug: 'sunset-tele-tower-14-friends-hiace-story',
        linkLabel: 'Read the story: Sunset at Tele Tower with 14 Friends in One Hiace',
      },
      {
        heading: 'Which Vehicle Should You Rent for Lake Toba & Samosir?',
        body: 'The mountain hairpins between Pangururan, Tele, and Kabanjahe reward a long-wheelbase semi-bonnet van. For 6–9 travelers, the Hiace Premio Luxury (9 leather captain seats with electric legrests) delivers sedan-like stability. For 10–14 travelers, the Hiace Commuter Executive keeps everyone in one cabin with dual-blower AC and generous suitcase storage.',
        linkToSlug: 'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
        linkLabel: 'Compare Hiace Premio vs Commuter vs Isuzu Elf Long specs & rates',
      },
    ],
    comparisonTable: {
      caption: 'Recommended 3D2N Medan – Lake Toba Route & Timing',
      headers: ['Day', 'Route Segment', 'Est. Drive Time', 'Key Stops'],
      rows: [
        ['Day 1', 'KNO / Medan → Parapat → Tuk-Tuk', '3.5 – 4 hrs + Ferry', 'Siantar Kopitiam, Ajibata Ferry'],
        ['Day 2', 'Samosir Island Full Loop', '2.5 hrs total', 'Huta Siallagan, Tomok, Efrata Waterfall'],
        ['Day 3', 'Samosir → Tele → Berastagi → Medan', '5.5 – 6 hrs', 'Tele Tower, Sipiso-piso, Gundaling Hill'],
      ],
    },
    faqs: [
      {
        q: 'How much does a 3D2N Hiace rental from Medan to Lake Toba cost?',
        a: 'A Hiace Commuter Executive (14 seats) starts at Rp 1,350,000/day and Hiace Premio Luxury (9 captain seats) starts at Rp 1,850,000/day including professional driver. Fuel, toll roads, and ferry tickets can be added as an All-In package.',
      },
      {
        q: 'Can the Hiace cross the ferry to Samosir Island?',
        a: 'Yes. All Hiace Medan vans can board the Ajibata–Ambarita or Tigaras–Simanindo ferries, or drive directly via the new Pangururan/Tele bridge route without waiting for ferry queues.',
      },
    ],
    relatedSlugs: [
      'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
      'sunset-tele-tower-14-friends-hiace-story',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
  {
    slug: 'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
    title: 'Hiace Premio vs Commuter vs Isuzu Elf Long: Which Van Fits Your Group?',
    metaTitle: 'Hiace Premio vs Commuter vs Isuzu Elf Long Medan',
    metaDesc:
      'Compare seating capacity, legroom, suspension, and daily rental rates for Hiace Premio, Hiace Commuter, and Isuzu Elf in Medan.',
    keyword: 'difference between hiace premio commuter and elf long medan',
    category: 'Fleet Comparison',
    readTime: '6 min read',
    date: '2026-12-07',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-hiace-commuter.webp',
    excerpt:
      'Choosing between 9, 12, 14, and 19 seats in Medan? Here is an honest cabin, suspension, and budget breakdown.',
    tldr:
      'Choose Toyota Hiace Premio Luxury (9 captain seats, Rp 1,850,000/day) for VIP comfort and quiet semi-bonnet suspension; choose Hiace Commuter (14 seats, Rp 1,350,000/day) for best value per person; choose Isuzu Elf Long Giga (19 seats, Rp 1,600,000/day) for large groups carrying 15–19 passengers.',
    keyTakeaways: [
      'Hiace Premio puts the engine in front (semi-bonnet), reducing cabin noise and heat by up to 40%.',
      'Hiace Commuter seats 14 passengers and fits tight city streets and hotel drop-offs effortlessly.',
      'Isuzu Elf Long Giga climbs Berastagi & Parapat steep grades with strong diesel torque for 19 pax.',
    ],
    sections: [
      {
        heading: 'What Is the Difference Between Hiace Premio and Hiace Commuter?',
        body: 'The biggest mechanical difference is chassis design. The Toyota Hiace Premio uses a semi-bonnet front engine layout, meaning the front wheels sit ahead of the driver. This eliminates the engine heat and vibration beneath the front seats, resulting in a noticeably quieter, softer ride for 4-hour highway trips to Lake Toba.',
      },
      {
        heading: 'When Is Hiace Commuter Executive (14 Seats) the Smarter Choice?',
        body: 'If your family or office team has 10 to 14 people and wants to keep daily transport costs lean, the Hiace Commuter Executive at Rp 1,350,000/day is unbeatable. Our units feature re-trimmed reclining seats, dual-blower overhead AC vents, and individual USB charging ports for every row.',
        linkToSlug: 'north-sumatra-roads-cinema-captain-seat-story',
        linkLabel: 'See what riding North Sumatra roads in our upgraded cabin feels like',
      },
      {
        heading: 'Why Choose Isuzu Elf Long Giga (19 Seats) Over Two Small MPVs?',
        body: 'Splitting 16–19 travelers across three Avanza/Innova cars creates convoy headaches—someone always gets separated at traffic lights or misses a turn. One Isuzu Elf Long Giga keeps everyone together with 19 ergonomic reclining seats, an onboard LED TV, and a dedicated rear luggage compartment.',
        linkToSlug: 'tour-bus-shd-rental-medan-corporate-gathering',
        linkLabel: 'Have 30–45 passengers? Check our Medium Bus & Big Bus SHD Guide',
      },
      {
        heading: 'Luggage Capacity Check: Suitcases vs Carry-Ons',
        body: 'Never count only passenger seats—always count suitcases. For Kualanamu Airport pickups where every traveler brings a 24-inch checked bag, a 14-seat Hiace Commuter comfortably fits 10–11 passengers plus all luggage, while a 9-seat Hiace Premio Luxury fits 8–9 passengers with full luggage.',
        linkToSlug: 'kualanamu-airport-to-medan-berastagi-transfer-24h',
        linkLabel: 'Plan your Kualanamu Airport luggage & van pickup smoothly',
      },
    ],
    comparisonTable: {
      caption: 'Medan Van & Mini Bus Specification Comparison',
      headers: ['Model', 'Max Seats', 'Daily Rate (w/ Driver)', 'Best Use Case'],
      rows: [
        ['Hiace Premio Luxury', '9 Captain Seats', 'Rp 1,850,000', 'VIP families, executives, Lake Toba'],
        ['Hiace Premio Standard', '12 Seats', 'Rp 1,500,000', 'Airport VIP transfer, corporate team'],
        ['Hiace Commuter Exec', '14 Seats', 'Rp 1,350,000', 'Family tours, church/alumni groups'],
        ['Isuzu Elf Long Giga', '19 Seats', 'Rp 1,600,000', 'Large groups, Berastagi highlands'],
      ],
    },
    faqs: [
      {
        q: 'Which is more comfortable for Lake Toba: Hiace Premio or Elf Long?',
        a: 'Hiace Premio has softer independent coil/leaf suspension and lower cabin noise, making it significantly more comfortable for long highway and mountain drives.',
      },
      {
        q: 'Are USB chargers and reclining seats included in all units?',
        a: 'Yes, all Hiace Medan Hiace Commuter, Hiace Premio, and Elf Long Giga units include reclining seats, dual-blower AC, and USB charging ports.',
      },
    ],
    relatedSlugs: [
      'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
      'tour-bus-shd-rental-medan-corporate-gathering',
    ],
    recommendedUnitId: 1,
    recommendedUnitName: 'Hiace Commuter Executive',
  },
  {
    slug: 'kualanamu-airport-to-medan-berastagi-transfer-24h',
    title: 'Kualanamu Airport (KNO) to Medan & Berastagi 24/7 Private Van Guide',
    metaTitle: 'Kualanamu Airport (KNO) Private Van Transfer 24/7',
    metaDesc:
      'Book 24/7 private Hiace, Alphard, or Mini Bus transfers from Kualanamu Airport to Medan or Berastagi with real-time flight tracking.',
    keyword: 'kualanamu airport transfer private van medan',
    category: 'Airport Transfer',
    readTime: '5 min read',
    date: '2026-12-06',
    authorName: 'Dian Siregar',
    authorRole: 'Airport Operations Lead, Hiace Medan',
    img: '/assets/hero-hiace.webp',
    excerpt:
      'Skip late-night taxi queues at Kualanamu International Airport with flight-tracked private vans direct to your hotel.',
    tldr:
      'Kualanamu International Airport (KNO) sits 39 km east of Medan city (45–60 minutes via toll road) and 85 km from Berastagi (2.5–3 hours). Hiace Medan provides 24/7 flight-tracked pickups with name-board greeting at Arrival Hall and zero extra waiting fees for delayed flights.',
    keyTakeaways: [
      'Real-time flight tracking ensures your driver adjusts automatically if your flight is delayed.',
      'Direct toll access reaches Medan CBD hotels (JW Marriott, Santika, Cambridge) in ~45 minutes.',
      'Same-day direct transfers to Berastagi or Parapat save you an unnecessary night in Medan.',
    ],
    sections: [
      {
        heading: 'How Far Is Kualanamu Airport (KNO) from Medan City & Berastagi?',
        body: 'Kualanamu International Airport (KNO) is connected to Medan via the Medan–Kualanamu–Tebing Tinggi toll highway. Reaching downtown Medan takes 45–60 minutes depending on Belmera exit traffic. Going straight from KNO to Berastagi takes about 2.5 to 3 hours via the Medan outer ring road and Sembahe mountain pass.',
        bullets: [
          'KNO → Downtown Medan hotels: 39 km (45–60 min)',
          'KNO → Berastagi / Gundaling Hill: 85 km (2.5–3 hrs)',
          'KNO → Parapat / Lake Toba via Sinaksak Toll: 165 km (3–3.5 hrs)',
        ],
      },
      {
        heading: 'Why Flight-Tracked 24/7 Pickup Matters for Midnight Arrivals',
        body: 'Many flights from Jakarta, Kuala Lumpur, and Singapore land at KNO after 22:00 or experience weather delays past midnight. App-based ride-hailing drivers often cancel large-group bookings late at night. With Hiace Medan, your assigned driver monitors FlightRadar24 and waits at the arrival gate—even at 03:00 AM.',
        linkToSlug: '3am-kualanamu-never-leave-family-waiting',
        linkLabel: 'Read our real story: 3:00 AM at Kualanamu Airport Pickup',
      },
      {
        heading: 'Step-by-Step Arrival Procedure at KNO',
        body: 'After collecting your baggage and clearing customs, walk out through the main Arrival Hall doors. Your Hiace Medan chauffeur will stand clearly at the greeting barrier holding a digital signboard with your name, help load every suitcase into the cabin, and depart immediately via the toll gate.',
        linkToSlug: 'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
        linkLabel: 'Heading straight to Lake Toba? See our 3D2N Lake Toba Itinerary',
      },
    ],
    faqs: [
      {
        q: 'Is there an extra charge if my flight to Kualanamu is delayed?',
        a: 'No. We track your flight number in real time and adjust your driver’s dispatch schedule at no additional waiting fee for flight delays.',
      },
      {
        q: 'Can we stop for Medan culinary (Durian Ucok or Soto Medan) on the way from KNO?',
        a: 'Yes! Full-day charter bookings include flexible stops in Medan for breakfast, lunch, or souvenir shopping before heading to your hotel or Berastagi.',
      },
    ],
    relatedSlugs: [
      '3am-kualanamu-never-leave-family-waiting',
      'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
    ],
    recommendedUnitId: 2,
    recommendedUnitName: 'Hiace Premio Standard',
  },
  {
    slug: 'tour-bus-shd-rental-medan-corporate-gathering',
    title: 'Big Bus SHD & Medium Bus Rental in Medan for Corporate & School Tours',
    metaTitle: 'Tour Bus & Big Bus SHD Rental Guide in Medan',
    metaDesc:
      'Checklist before booking a 31-seat Medium Bus or 45-seat Big Bus SHD in Medan for corporate outings, retreats, and study tours.',
    keyword: 'rent 45 seat tour bus shd medan',
    category: 'Corporate & Group',
    readTime: '6 min read',
    date: '2026-12-05',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-bigbus.webp',
    excerpt:
      'Organizing a 30–45 person corporate outing or faculty retreat in North Sumatra? Check coach specs, road access, and safety rules first.',
    tldr:
      'For 25–31 passengers, rent a 31-seat Medium Bus (Rp 2,400,000/day) for agile access to Berastagi hotels; for 35–45 passengers, choose a 45-seat Big Bus SHD (Rp 3,800,000/day) featuring air suspension, dual LED TVs, karaoke mic, and pass-through luggage bays.',
    keyTakeaways: [
      'Verify coach braking & air suspension before ascending Berastagi or Parapat mountain roads.',
      'Big Bus SHD offers panoramic high-deck views and massive under-floor pass-through luggage.',
      'Always confirm hotel driveway width for 12-meter SHD coaches before finalizing your booking.',
    ],
    sections: [
      {
        heading: 'Medium Bus (31 Seats) vs Big Bus SHD (45 Seats): Which One Fits Your Route?',
        body: 'Choosing between a 31-seat Medium Bus and a 45-seat Super High Deck (SHD) Big Bus depends on both headcount and road width. Medium Buses navigate narrow resort driveways in Berastagi and Taman Simalem easily, while Big Bus SHD coaches excel on major highways to Parapat, Danau Toba, and Bukit Tinggi.',
      },
      {
        heading: 'Mountain Safety & Dual-Driver Protocol',
        body: 'North Sumatra’s highland routes include steep descents around Sibolangit and Tigapanah. Every Hiace Medan tour bus undergoes pre-trip brake-lining, exhaust brake, and tire tread inspection. For multi-day out-of-town charters, we assign a dedicated driver + co-driver crew so fatigue never compromises safety.',
        linkToSlug: '45-teachers-big-bus-berastagi-mountain-story',
        linkLabel: 'Read how 45 teachers traveled smoothly to Berastagi in our Big Bus SHD',
      },
      {
        heading: 'Onboard Amenities That Keep 45 People Entertained',
        body: 'Long highway stretches fly by when the cabin feels like a lounge. Our Big Bus SHD units come equipped with dual 32-inch LED TVs, wireless tour-guide microphones for ice-breakers, karaoke audio, individual AC louvers, and optional onboard restroom.',
        linkToSlug: 'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
        linkLabel: 'Smaller team under 19 pax? Compare Hiace & Isuzu Elf Long options',
      },
    ],
    faqs: [
      {
        q: 'Can a 45-seat Big Bus SHD go up to Berastagi and Parapat?',
        a: 'Yes, our Big Bus SHD coaches regularly operate on Medan–Berastagi and Medan–Parapat highways with experienced mountain-route drivers and co-drivers.',
      },
      {
        q: 'How far in advance should we book a Big Bus for corporate gatherings?',
        a: 'We recommend booking at least 2–3 weeks in advance (especially for Friday–Sunday weekends and holiday seasons) with a 30% deposit to lock your unit.',
      },
    ],
    relatedSlugs: [
      '45-teachers-big-bus-berastagi-mountain-story',
      'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
    ],
    recommendedUnitId: 5,
    recommendedUnitName: 'Big Bus SHD Luxury',
  },
  {
    slug: 'luxury-car-wedding-alphard-mercedes-medan',
    title: 'Renting Toyota Alphard & Mercedes-Benz S-Class in Medan for Weddings & VIPs',
    metaTitle: 'Rent Alphard & Mercedes S-Class in Medan | Hiace',
    metaDesc:
      'Compare Toyota Alphard Transformer and Mercedes-Benz S-Class for Medan weddings, diplomatic guests, and executive roadshows.',
    keyword: 'rent alphard and luxury wedding car medan',
    category: 'VIP & Wedding',
    readTime: '5 min read',
    date: '2026-12-04',
    authorName: 'Dian Siregar',
    authorRole: 'VIP Protocol & Wedding Specialist, Hiace Medan',
    img: '/assets/hero-premium.webp',
    excerpt:
      'When your wedding morning or VIP executive visit demands whisper-quiet prestige, choosing between an Alphard and an S-Class matters.',
    tldr:
      'Choose Toyota Alphard Transformer (6 VIP seats, Rp 2,900,000/day) for spacious bridal gown entry via electric sliding doors and Ottoman pilot seats; choose Mercedes-Benz S-Class (3 VIP seats, Rp 4,500,000/day) for executive roadshows and stately ceremonial arrivals.',
    keyTakeaways: [
      'Electric sliding doors on the Alphard let brides enter smoothly without creasing long gowns.',
      'Uniformed, English-speaking chauffeurs arrive 45 minutes prior for floral ribbon & protocol checks.',
      'Pair a bridal Alphard with a Hiace Premio Luxury for parents and bridesmaids.',
    ],
    sections: [
      {
        heading: 'Toyota Alphard Transformer vs Mercedes-Benz S-Class for Weddings',
        body: 'In Medan, most grand ballrooms—such as JW Marriott, Adimulia, and Regale Convention—feature wide porte-cochères. An Alphard Transformer offers tall cabin headroom and dual electric sliding doors, making it effortless for a bride wearing a full ballgown or traditional Batak/Malay attire to step in and out gracefully.',
        linkToSlug: 'medan-wedding-morning-calm-black-alphard',
        linkLabel: 'Read the story: Five Quiet Minutes in a Black Alphard Before the Ballroom',
      },
      {
        heading: 'VIP Executive & State Guest Protocol',
        body: 'For C-suite site visits, consular escorts, or Kualanamu VIP tarmac/arrival transfers, the Mercedes-Benz S-Class provides acoustic Nappa leather insulation so executives can take confidential calls on the 45-minute toll ride into Medan.',
        linkToSlug: 'kualanamu-airport-to-medan-berastagi-transfer-24h',
        linkLabel: 'See how our 24/7 Kualanamu VIP Airport Pickup works',
      },
      {
        heading: 'Coordinating Family & Bridesmaid Convoys',
        body: 'A stress-free wedding day keeps the main couple in an Alphard while parents and close relatives ride together in a Hiace Premio Luxury right behind—arriving at the church, mosque, or ballroom at the exact same minute.',
      },
    ],
    faqs: [
      {
        q: 'Does the wedding car rental include a uniformed chauffeur and fuel?',
        a: 'Yes, all wedding and VIP packages include a formally dressed chauffeur, vehicle detailing before pickup, and flexible Medan city routing.',
      },
      {
        q: 'Can our florist decorate the Alphard hood before the ceremony?',
        a: 'Yes, our driver arrives early at your residence or florist studio so your wedding decorator can attach ribbons and fresh flowers safely.',
      },
    ],
    relatedSlugs: [
      'medan-wedding-morning-calm-black-alphard',
      'kualanamu-airport-to-medan-berastagi-transfer-24h',
    ],
    recommendedUnitId: 6,
    recommendedUnitName: 'Toyota Alphard Transformer',
  },
  {
    slug: '3am-kualanamu-never-leave-family-waiting',
    title: '3:00 AM at Kualanamu: Why We Never Leave a Family Waiting at the Gate',
    metaTitle: '3:00 AM at Kualanamu: Our Private Van Pickup Story',
    metaDesc:
      'A delayed midnight flight, tired grandparents, and why our 24/7 Hiace Premio driver stood waiting at Kualanamu at 3 AM.',
    keyword: '24 hour kualanamu airport pickup story',
    category: 'Storytelling',
    readTime: '6 min read',
    date: '2026-12-08',
    authorName: 'Dian Siregar',
    authorRole: 'Airport Operations Lead, Hiace Medan',
    img: '/assets/hero-hiace.webp',
    excerpt:
      'When a Jakarta-Medan flight is delayed three hours past midnight, the real service begins long after everyone else goes to sleep.',
    tldr:
      'When a family of nine with two elderly grandparents and a toddler landed at Kualanamu Airport three hours late at 02:55 AM, Hiace Medan’s flight-tracked dispatch kept their Hiace Premio Luxury driver waiting at the gate with warm blankets and chilled water—turning exhaustion into relief.',
    keyTakeaways: [
      'Flight delays never trigger cancellation or surprise late-night waiting fees.',
      'Reclining captain seats with legrests let grandparents sleep immediately on the toll road.',
      '24/7 WhatsApp dispatch keeps families updated before they even board their flight.',
    ],
    sections: [
      {
        heading: 'The 23:30 Flight That Didn’t Land Until 02:55 AM',
        body: 'It started as a routine late-evening pickup: a family of nine flying from Jakarta to Medan for a grandmother’s 80th birthday. Their scheduled landing at Kualanamu International Airport (KNO) was 23:40. At 22:15, storm cells over Java held their plane on the tarmac. Most transport apps automatically cancel after 30 minutes—leaving families stranded at 3 AM.',
      },
      {
        heading: 'Watching the Radar So You Don’t Have to Worry',
        body: 'In our Medan dispatch room, we never ask passengers to keep texting updates while they are stressed at the gate. Our coordinator tracked the tail number live, shifted Driver Bang Hendra’s rest window, and sent one reassuring WhatsApp message before takeoff: "Rest easy on the flight—our Hiace Premio will be at Gate 2 no matter what time you touch down."',
        linkToSlug: 'kualanamu-airport-to-medan-berastagi-transfer-24h',
        linkLabel: 'See how our 24/7 Kualanamu Airport Transfer protocol works',
      },
      {
        heading: 'Three Minutes from Baggage Claim to Quiet Cabin',
        body: 'At 02:55 AM, the arrival hall was nearly empty. Walking through the sliding glass doors with a sleepy toddler and two grandparents in wheelchairs, the family spotted Bang Hendra’s warm smile and name board immediately. Within three minutes, eight heavy suitcases were loaded and the cabin doors slid shut.',
      },
      {
        heading: 'Silence on the Toll Road Home',
        body: 'Inside the Hiace Premio Luxury, the cabin AC was already pre-cooled to a gentle 22°C, and the electric legrests were extended for the grandparents. By the time we merged onto the Medan–Kualanamu toll highway, the toddler was fast asleep and the parents finally exhaled. Hospitality is measured at 3:00 AM, not noon.',
        linkToSlug: 'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
        linkLabel: 'Planning a family trip after landing? Read our 3D2N Lake Toba Itinerary',
      },
    ],
    faqs: [
      {
        q: 'Does Hiace Medan really operate 24 hours at Kualanamu Airport?',
        a: 'Yes, our airport dispatch and WhatsApp hotline (+62 822-7750-8804) operate 24/7, including 02:00–05:00 AM red-eye arrivals and early-morning departures.',
      },
      {
        q: 'How do I share my flight details for a midnight pickup?',
        a: 'Simply send your flight number and passenger count via WhatsApp when booking. We monitor your flight status automatically.',
      },
    ],
    relatedSlugs: [
      'kualanamu-airport-to-medan-berastagi-transfer-24h',
      'north-sumatra-roads-cinema-captain-seat-story',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
  {
    slug: 'sunset-tele-tower-14-friends-hiace-story',
    title: 'Sunset at Tele Tower: 14 Old Friends, One Hiace & Ten Years of Stories',
    metaTitle: 'Sunset at Tele Tower: 14 Friends in 1 Hiace Story',
    metaDesc:
      'Fourteen university friends, ten years apart, reuniting in one Hiace Commuter from Medan to Menara Pandang Tele & Lake Toba.',
    keyword: 'medan to lake toba group trip story hiace',
    category: 'Storytelling',
    readTime: '6 min read',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-hiace-commuter.webp',
    excerpt:
      'Ten years after graduation, fourteen friends refused to split into three cars—turning a 5-hour drive into the best part of the reunion.',
    tldr:
      'Instead of splitting into three separate MPVs, fourteen university friends chartered one 14-seat Hiace Commuter Executive from Medan to Menara Pandang Tele and Samosir Island—proving that shared laughter in one cabin makes the five-hour Lake Toba drive unforgettable.',
    keyTakeaways: [
      'Keeping 14 people in one Hiace eliminates convoy delays and keeps conversations alive.',
      'Individual USB ports and dual-blower AC keep every row comfortable on mountain climbs.',
      'Menara Pandang Tele offers the widest golden-hour panorama over Lake Toba and Pusuk Buhit.',
    ],
    sections: [
      {
        heading: 'Why They Refused to Split Into Three Cars',
        body: 'When 14 former classmates from Universitas Sumatera Utara planned their 10-year reunion to Samosir, someone initially suggested renting three small MPVs. One friend vetoed it immediately: "If we take three cars, we spend half the weekend waiting at gas stations and texting where everyone is." They booked one Hiace Commuter Executive instead.',
        linkToSlug: 'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
        linkLabel: 'Compare Hiace Commuter 14-seat vs Premio & Elf Long for your group',
      },
      {
        heading: 'Two Hours In, It Felt Like Campus Again',
        body: 'Thirty minutes outside Medan, playlists from 2016 started playing through the cabin Bluetooth audio. Snacks passed from row one to row four. Without anyone having to drive or watch Google Maps, old inside jokes came flooding back faster than the milestones past Berastagi.',
      },
      {
        heading: 'Golden Hour at Menara Pandang Tele',
        body: 'Our driver timed the climb through Kabanjahe and Merek so the group stepped out at Menara Pandang Tele at 17:15—just as the afternoon mist parted to reveal Pusuk Buhit glowing gold above Lake Toba. Fourteen friends stood shoulder to shoulder along the railing, completely silent for thirty seconds before erupting into group photos.',
        linkToSlug: 'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
        linkLabel: 'Follow this exact route with our 3D2N Lake Toba & Samosir Itinerary',
      },
      {
        heading: 'The Ride Back Was Even Better',
        body: 'On the Sunday return to Medan, half the cabin napped with seats reclined while the back row traded stories until dinner at Jalan Semarang. Everyone arrived refreshed, and nobody had to pay three separate fuel or parking bills.',
      },
    ],
    faqs: [
      {
        q: 'Can 14 adults fit comfortably in a Hiace Commuter to Lake Toba?',
        a: 'Yes, for day trips or light weekend backpacks, 14 adults fit comfortably. If everyone brings large hard-shell suitcases, we recommend 11–12 pax or upgrading to a 19-seat Isuzu Elf Long.',
      },
      {
        q: 'Can we connect our own Spotify playlist in the Hiace?',
        a: 'Yes, all our Hiace Commuter and Premio units feature Bluetooth audio so your group can play music throughout the journey.',
      },
    ],
    relatedSlugs: [
      'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
      'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
    ],
    recommendedUnitId: 1,
    recommendedUnitName: 'Hiace Commuter Executive',
  },
  {
    slug: 'medan-wedding-morning-calm-black-alphard',
    title: 'Before the Ballroom Doors Open: Five Quiet Minutes in a Black Alphard',
    metaTitle: 'Medan Wedding Morning in a Black Alphard | Hiace',
    metaDesc:
      'Before 800 wedding guests arrive, a bride and her father share five quiet minutes inside a black Toyota Alphard in Medan.',
    keyword: 'wedding car alphard medan story',
    category: 'Storytelling',
    readTime: '5 min read',
    date: '2026-12-08',
    authorName: 'Dian Siregar',
    authorRole: 'VIP Protocol & Wedding Specialist, Hiace Medan',
    img: '/assets/hero-premium.webp',
    excerpt:
      'Weddings are a whirlwind of schedules and cameras—sometimes the most precious moment happens in the quiet backseat on the way to the venue.',
    tldr:
      'On a bustling Medan wedding morning, a bride and her father found five priceless minutes of calm inside a whisper-quiet black Toyota Alphard Transformer—protected by acoustic glass, cool air, and a uniformed Hiace Medan chauffeur who knew exactly when to stay silent.',
    keyTakeaways: [
      'Dual electric sliding doors protect delicate bridal gowns and traditional headpieces.',
      'Acoustic cabin insulation gives families a peaceful sanctuary between venues.',
      'Early arrival (45 minutes prior) ensures zero stress for floral decor and photography.',
    ],
    sections: [
      {
        heading: '07:15 AM: Chaos Outside, Calm at the Curb',
        body: 'Wedding mornings in Medan move fast. Makeup artists are finishing final touches, relatives are calling for parking directions, and photographers are checking lighting. Outside the bride’s home in Polonia, our black Toyota Alphard Transformer was already parked and gleaming since 06:30 AM, its white satin ribbons tied neatly by the florist.',
        linkToSlug: 'luxury-car-wedding-alphard-mercedes-medan',
        linkLabel: 'Compare Toyota Alphard vs Mercedes-Benz S-Class for Medan Weddings',
      },
      {
        heading: 'Stepping In Without Touching the Dress',
        body: 'With one press of a button, the wide electric sliding door glided open. The bride stepped onto the low floorboard effortlessly—no awkward bending, no crushed tulle, and plenty of headroom for her hairpiece. Her father sat beside her in the opposite Ottoman captain seat.',
      },
      {
        heading: 'Five Minutes of Silence Before 800 Guests',
        body: 'As we glided smoothly toward the ballroom, the acoustic glass hushed the Medan morning traffic outside. For five whole minutes, nobody checked a phone. Her father simply held her hand and said, "Take a deep breath—you look just like your mother." Our chauffeur kept the ride silky smooth and waited two extra minutes at the hotel drop-off so they could finish their moment before the cameras flashed.',
      },
    ],
    faqs: [
      {
        q: 'How early does the wedding Alphard arrive before departure?',
        a: 'Our uniformed chauffeur always arrives 45 minutes before your scheduled departure so floral decoration and pre-departure photos happen calmly.',
      },
      {
        q: 'Can we book a matching Hiace for the bridal parents and groomsmen?',
        a: 'Yes, many couples pair the Toyota Alphard Transformer with a Hiace Premio Luxury so both families arrive together in comfort.',
      },
    ],
    relatedSlugs: [
      'luxury-car-wedding-alphard-mercedes-medan',
      '3am-kualanamu-never-leave-family-waiting',
    ],
    recommendedUnitId: 6,
    recommendedUnitName: 'Toyota Alphard Transformer',
  },
  {
    slug: '45-teachers-big-bus-berastagi-mountain-story',
    title: '45 Teachers, One Big Bus SHD & Laughter All the Way Up to Berastagi',
    metaTitle: '45 Teachers & 1 Big Bus SHD to Berastagi Story',
    metaDesc:
      'How a 45-seat Big Bus SHD turned a school faculty retreat from Medan to Berastagi into an unforgettable highland celebration.',
    keyword: 'big bus shd berastagi corporate tour story',
    category: 'Storytelling',
    readTime: '6 min read',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-bigbus.webp',
    excerpt:
      'For the first time all semester, nobody was grading papers—45 teachers sang, laughed, and watched the Sibolangit mist roll past panoramic glass.',
    tldr:
      'A Medan school chartered one 45-seat Big Bus SHD Luxury for their annual teacher retreat to Berastagi. With panoramic Super High Deck windows, air suspension, and onboard karaoke, the 2.5-hour mountain climb became a joyful bonding session.',
    keyTakeaways: [
      'Big Bus SHD air suspension absorbs bumpy highland curves comfortably for senior faculty.',
      'Wireless microphones and dual LED TVs turn transit time into team-building games.',
      'Pass-through luggage bays easily store 45 overnight bags plus retreat sound equipment.',
    ],
    sections: [
      {
        heading: 'Boarding at 06:30 AM with Coffee & Warm Snacks',
        body: 'Teachers spend all year taking care of students—rarely does anyone take care of them. When 45 high school teachers gathered at the school gate in Medan Sunggal, our 45-seat Big Bus SHD Luxury stood ready with its lower pass-through luggage bay wide open for suitcases, guitar cases, and boxes of snacks.',
        linkToSlug: 'tour-bus-shd-rental-medan-corporate-gathering',
        linkLabel: 'See our full Big Bus SHD & Medium Bus Rental Checklist',
      },
      {
        heading: 'Above the Mist in a Super High Deck Cabin',
        body: 'As the coach climbed past Sibolangit’s emerald canopy, the elevated SHD seating gave every row an unobstructed view over the treetops. Someone picked up the wireless microphone for a spontaneous trivia quiz, and within ten minutes the entire bus was laughing like students on a field trip.',
      },
      {
        heading: 'Smooth Descent & Zero Fatigue',
        body: 'Using exhaust-brake control on the winding return from Gundaling Hill, our veteran driver and co-driver brought all 45 teachers back to Medan safely by sunset—everyone still energized enough to plan next year’s trip to Lake Toba.',
        linkToSlug: 'sunset-tele-tower-14-friends-hiace-story',
        linkLabel: 'Planning a smaller group trip? Read our 14-Friend Lake Toba Hiace Story',
      },
    ],
    faqs: [
      {
        q: 'Does the 45-seat Big Bus SHD have enough luggage space for 45 overnight bags?',
        a: 'Yes, the Super High Deck chassis features deep under-floor pass-through compartments that easily hold 45+ suitcases.',
      },
      {
        q: 'Is a co-driver included for Berastagi and Lake Toba bus trips?',
        a: 'Yes, all Big Bus SHD charters include an experienced driver and co-driver crew for maximum safety.',
      },
    ],
    relatedSlugs: [
      'tour-bus-shd-rental-medan-corporate-gathering',
      'sunset-tele-tower-14-friends-hiace-story',
    ],
    recommendedUnitId: 5,
    recommendedUnitName: 'Big Bus SHD Luxury',
  },
  {
    slug: 'north-sumatra-roads-cinema-captain-seat-story',
    title: 'Why North Sumatra’s Roads Feel Like Cinema from a Hiace Captain Seat',
    metaTitle: 'North Sumatra Roads from a Hiace Captain Seat',
    metaDesc:
      'Watching volcanic peaks, waterfalls, and Lake Toba unfold like widescreen cinema from a reclining Hiace Premio Luxury.',
    keyword: 'luxury van tour north sumatra medan',
    category: 'Storytelling',
    readTime: '5 min read',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Senior Route Coordinator, Hiace Medan (9+ yrs)',
    img: '/assets/card-hiace-lux.webp',
    excerpt:
      'A great trip isn’t just about arriving at the hotel—it’s about watching pine ridges and caldera cliffs glide past a wide, quiet window.',
    tldr:
      'North Sumatra’s landscapes—from Mount Sinabung’s volcanic silhouette to Sipiso-piso Waterfall and Lake Toba’s rim—deserve to be seen without neck strain. Inside a 9-seat Hiace Premio Luxury with panoramic windows and electric legrests, the highway itself becomes the highlight.',
    keyTakeaways: [
      'Elevated wide windows frame Berastagi volcanoes and Lake Toba cliffs unobstructed.',
      'Reclining leather captain seats with legrests eliminate 4-hour highway stiffness.',
      'Whisper-quiet semi-bonnet cabin lets travelers nap, read, or enjoy coffee comfortably.',
    ],
    sections: [
      {
        heading: 'The Difference Between Commuting and Traveling',
        body: 'In a cramped city car, a 4-hour drive feels like a chore you just want to survive. In a Hiace Premio Luxury, the journey slows down in the best way. With wide tinted windows, warm ambient ceiling lighting, and space to stretch your legs fully on an electric ottoman, you actually look up and watch Sumatra unfold.',
        linkToSlug: 'hiace-premio-vs-commuter-vs-isuzu-elf-medan',
        linkLabel: 'Compare Hiace Premio Luxury vs Commuter Executive in detail',
      },
      {
        heading: 'From Pine Mist to Caldera Blue',
        body: 'At 09:00 AM, steam rises off roadside coffee stalls in Berastagi while Mount Sinabung stands framed against crisp blue sky. Ninety minutes later at Tongging, the road curves open to reveal Lake Toba shimmering 800 meters below. Nobody reaches for motion-sickness pills; everyone reaches for their camera.',
        linkToSlug: 'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
        linkLabel: 'Plan this scenic loop with our 3D2N Lake Toba Itinerary',
      },
      {
        heading: 'Arriving Ready to Explore',
        body: 'When you step out at Parapat or Samosir without a sore back or tired shoulders, you get an extra half-day of energy to enjoy the lake. That is why families and returning visitors choose the Premio Luxury every single time.',
      },
    ],
    faqs: [
      {
        q: 'How many captain seats are in the Hiace Premio Luxury?',
        a: 'Our Hiace Premio Luxury features 9 individual leather captain seats with reclining backrests, armrests, and electric legrests.',
      },
      {
        q: 'Is the Hiace Premio Luxury good for elderly parents and kids?',
        a: 'Yes, it is our #1 recommended unit for multi-generation families because of its low step-in height, soft suspension, and legrest support.',
      },
    ],
    relatedSlugs: [
      'lake-toba-samosir-3d2n-itinerary-hiace-rental-medan',
      '3am-kualanamu-never-leave-family-waiting',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
];

export const BLOG_POSTS_ID: BlogPost[] = [
  {
    slug: 'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
    title: 'Itinerary Danau Toba & Samosir 3H2M dari Medan dengan Sewa Hiace',
    metaTitle: 'Itinerary Danau Toba 3H2M dari Medan + Sewa Hiace',
    metaDesc:
      'Rencana perjalanan Medan ke Danau Toba & Samosir 3 hari 2 malam lengkap dengan rute tol Sinaksak, estimasi waktu, dan sewa Hiace.',
    keyword: 'sewa hiace medan danau toba',
    category: 'Panduan Wisata',
    readTime: '6 mnt baca',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-hiace-lux.webp',
    excerpt:
      'Rute paling nyaman untuk liburan keluarga atau rombongan kantor ke Parapat, Samosir, Menara Tele, dan Berastagi.',
    tldr:
      'Itinerary terbaik Danau Toba 3H2M dari Medan adalah rute memutar searah jarum jam: Medan/KNO ke Parapat via Tol Sinaksak (3,5 jam), menyeberang ke Tuk-Tuk Samosir, lalu pulang lewat Menara Pandang Tele & Berastagi menggunakan Hiace Premio Luxury (mulai Rp 1.850.000/hari).',
    keyTakeaways: [
      'Lewat Tol Tebing Tinggi–Sinaksak memangkas waktu tempuh ke Parapat menjadi ±3,5 jam.',
      'Pulang via Menara Tele & Berastagi membuat perjalanan anti-bosan tanpa mengulang jalan.',
      'Kabin senyap Hiace Premio Luxury mencegah mabuk darat di tanjakan berkelok Samosir.',
    ],
    sections: [
      {
        heading: 'Berapa Jam Perjalanan dari Medan ke Danau Toba lewat Tol?',
        body: 'Melalui jaringan Tol Kuala Tanjung–Tebing Tinggi–Parapat (exit Sinaksak), perjalanan dari Kota Medan atau Bandara Kualanamu (KNO) menuju Pelabuhan Ajibata Parapat kini hanya memakan waktu sekitar 3,5 hingga 4 jam (175 km). Berangkat pukul 08.00 WIB membuat rombongan tiba pas jam makan siang di tepi danau.',
        bullets: [
          'Medan / Kualanamu (KNO) → Tol Tebing Tinggi: ±1 jam 15 menit',
          'Tebing Tinggi → Sinaksak / Pematang Siantar: ±1 jam 10 menit',
          'Pematang Siantar → Pelabuhan Ajibata Parapat: ±1 jam 10 menit',
        ],
        linkToSlug: 'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
        linkLabel: 'Baru mendarat di KNO? Baca Panduan Jemput Bandara Kualanamu 24 Jam',
      },
      {
        heading: 'Hari 1: Jemput Bandara KNO, Kopitiam Siantar & Kapal ke Samosir',
        body: 'Sopir Hiace Medan menyambut rombongan langsung di pintu kedatangan Kualanamu dengan air mineral dingin dan bantuan bagasi. Di Pematang Siantar, Anda bisa singgah 30 menit mencicipi roti selai srikaya legendaris sebelum naik kapal ferry di Ajibata menuju resort di Semenanjung Tuk-Tuk.',
      },
      {
        heading: 'Hari 2: Eksplorasi Pulau Samosir — Huta Siallagan, Tomok & Bukit Holbung',
        body: 'Dengan sewa Hiace berikut sopir lokal, Anda bebas menjelajah Samosir tanpa menunggu angkutan umum. Pagi hari melihat batu persidangan kuno Huta Siallagan dan tari Sigale-Gale di Tomok, lalu sore menikmati panorama kaldera dari Air Terjun Efrata atau Bukit Holbung.',
      },
      {
        heading: 'Hari 3: Rute Pulang Pemandangan Terbaik via Menara Tele & Berastagi',
        body: 'Alih-alih kembali lewat Parapat, sopir kami mengarahkan rute melewati Jembatan Tano Ponggol menuju Menara Pandang Tele (1.700 mdpl). Setelah berfoto di atas awan Danau Toba, perjalanan turun melewati Air Terjun Sipiso-piso dan Pasar Buah Berastagi sebelum tiba kembali di Medan untuk makan malam.',
        linkToSlug: 'senja-menara-tele-14-sahabat-hiace',
        linkLabel: 'Baca kisah nyata: Senja di Menara Tele bersama 14 sahabat dalam satu Hiace',
      },
      {
        heading: 'Armada Mana yang Paling Cocok untuk Rute Medan – Danau Toba?',
        body: 'Untuk 6–9 penumpang keluarga VIP, Hiace Premio Luxury (9 captain seat kulit + legrest elektrik) memberi kenyamanan setara sedan mewah. Untuk rombongan 10–14 orang, Hiace Commuter Executive menjaga semua peserta tetap akrab dalam satu kabin sejuk.',
        linkToSlug: 'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
        linkLabel: 'Bandingkan spesifikasi & tarif Hiace Premio vs Commuter vs Elf Long',
      },
    ],
    comparisonTable: {
      caption: 'Ringkasan Rute & Waktu Tempuh 3H2M Medan – Danau Toba',
      headers: ['Hari', 'Segmen Rute', 'Estimasi Waktu', 'Destinasi Utama'],
      rows: [
        ['Hari 1', 'KNO / Medan → Parapat → Tuk-Tuk', '3,5 – 4 jam + Ferry', 'Kopitiam Siantar, Ferry Ajibata'],
        ['Hari 2', 'Keliling Pulau Samosir', '2,5 jam total', 'Huta Siallagan, Tomok, Efrata'],
        ['Hari 3', 'Samosir → Tele → Berastagi → Medan', '5,5 – 6 jam', 'Menara Tele, Sipiso-piso, Gundaling'],
      ],
    },
    faqs: [
      {
        q: 'Berapa biaya sewa Hiace dari Medan ke Danau Toba 3 hari 2 malam?',
        a: 'Tarif unit + sopir mulai Rp 1.350.000/hari untuk Hiace Commuter (14 kursi) dan Rp 1.850.000/hari untuk Hiace Premio Luxury (9 captain seat). Tersedia juga paket All-In termasuk BBM, tol, dan tiket kapal.',
      },
      {
        q: 'Apakah Hiace bisa ikut menyeberang ke Pulau Samosir?',
        a: 'Ya, seluruh unit Hiace kami dapat menyeberang lewat Ferry Ajibata–Ambarita atau langsung lewat jalur darat jembatan Pangururan/Tele.',
      },
    ],
    relatedSlugs: [
      'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
      'senja-menara-tele-14-sahabat-hiace',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
  {
    slug: 'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
    title: 'Perbedaan Hiace Premio, Commuter & Isuzu Elf Long untuk Sewa di Medan',
    metaTitle: 'Perbedaan Hiace Premio, Commuter & Elf Long Medan',
    metaDesc:
      'Perbandingan kapasitas kursi, kenyamanan suspensi, bagasi, dan tarif sewa Hiace Premio, Commuter & Isuzu Elf di Medan.',
    keyword: 'perbedaan hiace premio dan commuter medan',
    category: 'Komparasi Armada',
    readTime: '6 mnt baca',
    date: '2026-12-07',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-hiace-commuter.webp',
    excerpt:
      'Bingung memilih kapasitas 9, 12, 14, atau 19 kursi? Simak perbedaan suspensi, kebisingan kabin, dan efisiensi biayanya.',
    tldr:
      'Pilih Hiace Premio Luxury (9 captain seat, Rp 1.850.000/hari) jika mengutamakan kabin senyap dan legrest VIP; pilih Hiace Commuter (14 seat, Rp 1.350.000/hari) untuk biaya per orang paling hemat; dan pilih Isuzu Elf Long Giga (19 seat, Rp 1.600.000/hari) untuk rombongan 15–19 orang.',
    keyTakeaways: [
      'Hiace Premio bermesin depan (semi-bonnet) sehingga kabin jauh lebih kedap dan tidak panas.',
      'Hiace Commuter 14 kursi ideal untuk city tour Medan dan liburan keluarga besar hemat biaya.',
      'Isuzu Elf Long Giga 19 kursi bertenaga besar untuk tanjakan Berastagi & Parapat.',
    ],
    sections: [
      {
        heading: 'Apa Beda Mesin & Suspensi Hiace Premio vs Hiace Commuter?',
        body: 'Perbedaan utama terletak pada posisi mesin. Toyota Hiace Premio menggunakan desain semi-bonnet (hidung depan) sehingga mesin berada di depan kabin pengemudi, bukan di bawah jok depan. Hasilnya, suara mesin dan getaran berkurang drastis sehingga perjalanan 4 jam ke Danau Toba terasa jauh lebih tenang.',
      },
      {
        heading: 'Kapan Sebaiknya Memilih Hiace Commuter Executive (14 Kursi)?',
        body: 'Jika rombongan Anda berjumlah 10–14 orang dengan anggaran efisien, Hiace Commuter Executive di tarif Rp 1.350.000/hari adalah pilihan paling populer. Unit kami sudah dilengkapi jok reclining ergonomis, AC double blower merata, serta port USB charger di setiap baris.',
        linkToSlug: 'jalan-sumatera-utara-layar-bioskop-captain-seat',
        linkLabel: 'Rasakan pengalaman kabin captain seat melintasi jalanan Sumatera Utara',
      },
      {
        heading: 'Keunggulan Isuzu Elf Long Giga (19 Kursi) Dibanding Konvoi 3 Mobil',
        body: 'Memecah 17 orang ke dalam tiga mobil kecil sering membuat rombongan terpisah di lampu merah atau tol. Dengan satu Mini Bus Isuzu Elf Long Giga (Rp 1.600.000/hari), seluruh 19 penumpang duduk bersama menikmati TV LED dan bagasi belakang yang lega.',
        linkToSlug: 'tips-sewa-bus-pariwisata-big-bus-shd-medan',
        linkLabel: 'Rombongan 30–45 orang? Lihat Panduan Medium Bus & Big Bus SHD',
      },
      {
        heading: 'Tips Menghitung Koper Bandara Kualanamu',
        body: 'Jangan hanya menghitung jumlah orang—hitung juga koper bagasi. Jika setiap penumpang membawa koper besar 24 inci dari Bandara Kualanamu, Hiace Commuter ideal diisi 10–11 orang agar sisa kursi belakang bisa menampung koper dengan aman.',
        linkToSlug: 'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
        linkLabel: 'Cek panduan transfer bandara Kualanamu ke Medan & Berastagi',
      },
    ],
    comparisonTable: {
      caption: 'Perbandingan Spesifikasi & Tarif Armada Van Medan',
      headers: ['Tipe Unit', 'Kapasitas', 'Tarif / Hari (+Sopir)', 'Rekomendasi Terbaik'],
      rows: [
        ['Hiace Premio Luxury', '9 Captain Seat', 'Rp 1.850.000', 'Keluarga VIP, tamu direksi, Toba'],
        ['Hiace Premio Standard', '12 Kursi', 'Rp 1.500.000', 'Antar-jemput KNO & city tour'],
        ['Hiace Commuter Exec', '14 Kursi', 'Rp 1.350.000', 'Rombongan keluarga & alumni'],
        ['Isuzu Elf Long Giga', '19 Kursi', 'Rp 1.600.000', 'Rombongan besar & Berastagi'],
      ],
    },
    faqs: [
      {
        q: 'Mana yang lebih nyaman ke Danau Toba: Hiace Premio atau Elf Long?',
        a: 'Hiace Premio jauh lebih empuk suspensinya dan lebih kedap suara sehingga sangat direkomendasikan untuk perjalanan jarak jauh maupun bersama orang tua.',
      },
      {
        q: 'Apakah tarif sudah termasuk sopir profesional?',
        a: 'Ya, seluruh armada Hiace Medan disewakan dengan sopir berpengalaman rute Medan, Berastagi, dan Danau Toba.',
      },
    ],
    relatedSlugs: [
      'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
      'tips-sewa-bus-pariwisata-big-bus-shd-medan',
    ],
    recommendedUnitId: 1,
    recommendedUnitName: 'Hiace Commuter Executive',
  },
  {
    slug: 'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
    title: 'Panduan Transportasi Bandara Kualanamu (KNO) ke Medan & Berastagi 24 Jam',
    metaTitle: 'Sewa Mobil & Hiace Bandara Kualanamu (KNO) 24 Jam',
    metaDesc:
      'Layanan antar-jemput privat Hiace, Alphard & Mini Bus dari Bandara Kualanamu ke Medan atau Berastagi 24 jam dengan pantauan jadwal pesawat.',
    keyword: 'antar jemput bandara kualanamu hiace',
    category: 'Transfer Bandara',
    readTime: '5 mnt baca',
    date: '2026-12-06',
    authorName: 'Dian Siregar',
    authorRole: 'Koordinator Operasional Bandara, Hiace Medan',
    img: '/assets/hero-hiace.webp',
    excerpt:
      'Bebas antre taksi bandara di tengah malam dengan layanan jemput privat berjadwal yang memantau status penerbangan Anda.',
    tldr:
      'Bandara Kualanamu (KNO) berjarak 39 km dari pusat Kota Medan (45–60 menit via tol) dan 85 km dari Berastagi (2,5–3 jam). Hiace Medan melayani penjemputan privat 24 jam dengan papan nama di pintu kedatangan serta bebas biaya tunggu jika pesawat delay.',
    keyTakeaways: [
      'Pemantauan FlightRadar24 memastikan sopir menyesuaikan jadwal otomatis saat pesawat delay.',
      'Akses Tol Kualanamu–Medan mengantar Anda ke hotel pusat kota dalam 45 menit.',
      'Bisa langsung diantar ke Berastagi atau Parapat tanpa harus menginap di Medan.',
    ],
    sections: [
      {
        heading: 'Jarak & Waktu Tempuh dari Bandara Kualanamu (KNO)',
        body: 'Bandara Internasional Kualanamu terhubung langsung dengan jaringan Tol Medan–Kualanamu–Tebing Tinggi. Perjalanan menuju hotel pusat kota Medan (area Merdeka, Polonia, atau Gatot Subroto) rata-rata 45–60 menit, sedangkan langsung ke Berastagi sekitar 2,5–3 jam lewat jalur Sembahe.',
        bullets: [
          'KNO → Pusat Kota Medan: 39 km (45–60 menit)',
          'KNO → Berastagi / Bukit Gundaling: 85 km (2,5–3 jam)',
          'KNO → Parapat / Danau Toba via Tol Sinaksak: 165 km (3–3,5 jam)',
        ],
      },
      {
        heading: 'Mengapa Penjemputan 24 Jam Anti-Cancel Penting untuk Flight Malam?',
        body: 'Banyak penerbangan dari Jakarta, Kuala Lumpur, dan Singapura tiba di KNO lewat pukul 22.00 WIB atau mengalami delay hingga dini hari. Aplikasi transportasi online sering membatalkan pesanan rombongan di jam rawan. Di Hiace Medan, sopir kami tetap siaga di gate kedatangan bahkan pada pukul 03.00 pagi.',
        linkToSlug: 'jemput-jam-3-pagi-kualanamu-keluarga',
        linkLabel: 'Baca kisah nyata: Pukul 03.00 Pagi di Kualanamu Bersama Keluarga',
      },
      {
        heading: 'Alur Penjemputan di Pintu Kedatangan KNO',
        body: 'Setelah mengambil bagasi, cukup keluar melalui pintu Arrival Hall utama. Sopir Hiace Medan menunggu tepat di barisan penjemput sambil memegang papan nama Anda, membantu menata seluruh koper ke kabin, dan langsung berangkat via gerbang tol.',
        linkToSlug: 'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
        linkLabel: 'Langsung lanjut ke Danau Toba? Cek Itinerary 3H2M di sini',
      },
    ],
    faqs: [
      {
        q: 'Apakah ada biaya tambahan jika pesawat saya ke Kualanamu delay?',
        a: 'Tidak ada. Kami memantau nomor penerbangan Anda secara real-time dan menyesuaikan jam jemput tanpa biaya tunggu tambahan untuk keterlambatan pesawat.',
      },
      {
        q: 'Apakah bisa mampir kuliner Medan (Durian Ucok / Soto Medan) sebelum ke hotel?',
        a: 'Bisa! Untuk paket sewa harian penuh, sopir kami siap mengantar Anda singgah sarapan, makan siang, atau beli oleh-oleh khas Medan.',
      },
    ],
    relatedSlugs: [
      'jemput-jam-3-pagi-kualanamu-keluarga',
      'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
    ],
    recommendedUnitId: 2,
    recommendedUnitName: 'Hiace Premio Standard',
  },
  {
    slug: 'tips-sewa-bus-pariwisata-big-bus-shd-medan',
    title: 'Tips Sewa Bus Pariwisata & Big Bus SHD (Bus Besar) Medan untuk Rombongan',
    metaTitle: 'Panduan Sewa Bus Pariwisata & Bus Besar (SHD) Medan',
    metaDesc:
      'Checklist penting sebelum booking Medium Bus 31 seat atau Big Bus SHD 45 seat di Medan untuk gathering kantor dan study tour.',
    keyword: 'sewa bus pariwisata medan bus besar',
    category: 'Korporat & Event',
    readTime: '6 mnt baca',
    date: '2026-12-05',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-bigbus.webp',
    excerpt:
      'Mengatur outing perusahaan atau study tour 30–45 orang di Sumatera Utara? Pastikan spesifikasi bus, akses jalan hotel, dan kru cadangan.',
    tldr:
      'Untuk 25–31 peserta, pilih Medium Bus 31 seat (Rp 2.400.000/hari) agar lincah masuk jalan hotel Berastagi; untuk 35–45 peserta, pilih Big Bus SHD 45 seat (Rp 3.800.000/hari) dengan suspensi udara, TV LED ganda, karaoke, dan bagasi tembus super lega.',
    keyTakeaways: [
      'Pastikan sistem rem & air suspension prima sebelum menanjak ke Berastagi atau Parapat.',
      'Big Bus SHD memiliki dek tinggi panoramik serta bagasi bawah tembus untuk puluhan koper.',
      'Selalu cek lebar gerbang hotel/vila sebelum memesan bus besar 12 meter.',
    ],
    sections: [
      {
        heading: 'Medium Bus 31 Seat vs Big Bus SHD 45 Seat: Pilih Sesuai Rute',
        body: 'Pemilihan bus bukan hanya soal jumlah kursi, tetapi juga lebar jalan menuju lokasi acara. Medium Bus 31 seat lebih lincah bermanuver ke jalan villa Berastagi dan Taman Simalem, sedangkan Big Bus SHD (Bus Besar) 45 seat sangat nyaman untuk rombongan besar di jalur utama Medan–Parapat atau lintas Sumatera.',
      },
      {
        heading: 'Standar Keselamatan Tanjakan & Kru Sopir Ganda',
        body: 'Jalur pegunungan Sibolangit dan Tigapanah menuntut kondisi rem dan exhaust brake sempurna. Setiap bus Hiace Medan melewati inspeksi kampas rem dan tekanan ban sebelum jalan, serta dilengkapi sopir utama dan kenek/co-driver berpengalaman untuk rute luar kota.',
        linkToSlug: '45-guru-satu-big-bus-jalan-berastagi',
        linkLabel: 'Simak kisah 45 guru menikmati perjalanan Big Bus SHD ke Berastagi',
      },
      {
        heading: 'Fasilitas Hiburan Kabin Agar 45 Orang Tidak Bosan',
        body: 'Perjalanan jauh terasa singkat dengan fasilitas lengkap: dua layar TV LED, mikrofon nirkabel untuk pemandu acara/ice-breaking, audio karaoke jernih, AC sentral dingin merata, serta toilet kabin opsional untuk bus besar.',
        linkToSlug: 'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
        linkLabel: 'Peserta di bawah 19 orang? Bandingkan Hiace & Isuzu Elf Long di sini',
      },
    ],
    faqs: [
      {
        q: 'Apakah Big Bus SHD 45 seat bisa naik ke Berastagi dan Parapat?',
        a: 'Bisa. Armada Big Bus SHD kami rutin melayani rute Medan–Berastagi dan Medan–Parapat dengan pengemudi khusus jalur pegunungan.',
      },
      {
        q: 'Berapa DP untuk mengunci jadwal Big Bus di Hiace Medan?',
        a: 'Cukup DP 30% untuk mengunci jadwal unit dan kru, sedangkan pelunasan dilakukan di hari keberangkatan.',
      },
    ],
    relatedSlugs: [
      '45-guru-satu-big-bus-jalan-berastagi',
      'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
    ],
    recommendedUnitId: 5,
    recommendedUnitName: 'Big Bus SHD Luxury',
  },
  {
    slug: 'rekomendasi-sewa-alphard-dan-wedding-car-medan',
    title: 'Rekomendasi Sewa Alphard & Mercedes-Benz Wedding Car di Medan',
    metaTitle: 'Sewa Alphard & Mercedes Wedding Car Medan | Hiace',
    metaDesc:
      'Perbandingan Toyota Alphard Transformer dan Mercedes-Benz S-Class untuk mobil pengantin, tamu VVIP, dan acara resmi di Medan.',
    keyword: 'sewa alphard medan wedding car',
    category: 'VIP & Wedding',
    readTime: '5 mnt baca',
    date: '2026-12-04',
    authorName: 'Dian Siregar',
    authorRole: 'Spesialis Protokol VIP & Wedding, Hiace Medan',
    img: '/assets/hero-premium.webp',
    excerpt:
      'Dari pesta pernikahan adat hingga kunjungan direksi di Medan, pilih mobil mewah yang paling sesuai untuk momen spesial Anda.',
    tldr:
      'Pilih Toyota Alphard Transformer (6 kursi VIP, Rp 2.900.000/hari) untuk kemudahan akses gaun pengantin lewat pintu geser elektrik dan kursi Ottoman; pilih Mercedes-Benz S-Class (3 kursi VIP, Rp 4.500.000/hari) untuk kesan sedan kenegaraan dan perjalanan eksekutif senyap.',
    keyTakeaways: [
      'Pintu geser elektrik & kabin tinggi Alphard menjaga gaun pengantin tetap rapi saat masuk.',
      'Chauffeur berseragam rapi tiba 45 menit lebih awal untuk pemasangan bunga mobil.',
      'Kombinasikan Alphard pengantin dengan Hiace Premio Luxury untuk rombongan orang tua.',
    ],
    sections: [
      {
        heading: 'Toyota Alphard Transformer vs Mercedes-Benz S-Class untuk Pengantin',
        body: 'Untuk acara pernikahan di gedung besar Medan seperti JW Marriott, Adimulia, atau Regale, Alphard Transformer sangat digemari karena atapnya tinggi dan pintu gesernya lebar—memudahkan pengantin wanita dengan gaun panjang atau suntiang/bulang masuk dengan anggun.',
        linkToSlug: 'pagi-pernikahan-medan-tenang-dalam-alphard-hitam',
        linkLabel: 'Baca cerita: Lima Menit Tenang di Dalam Alphard Hitam Sebelum Resepsi',
      },
      {
        heading: 'Layanan Protokol Tamu VVIP & Roadshow Direksi',
        body: 'Untuk penjemputan direksi perusahaan, tamu konsulat, atau pembicara utama di Kualanamu, Mercedes-Benz S-Class menawarkan kabin kulit Nappa ultra-kedap suara sehingga tamu bisa menerima telepon penting dengan nyaman sepanjang tol.',
        linkToSlug: 'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
        linkLabel: 'Lihat layanan penjemputan VIP 24 jam di Bandara Kualanamu',
      },
      {
        heading: 'Menyatukan Iring-Iringan Keluarga Besar',
        body: 'Agar acara berjalan tepat waktu, banyak keluarga memasangkan 1 unit Alphard khusus pengantin dengan 1 unit Hiace Premio Luxury untuk orang tua dan pendamping agar seluruh rombongan tiba bersamaan.',
      },
    ],
    faqs: [
      {
        q: 'Apakah sewa mobil pengantin Alphard sudah termasuk sopir berseragam?',
        a: 'Ya, sudah termasuk chauffeur berseragam formal, unit bersih mengkilap, dan koordinasi rute acara di dalam Kota Medan.',
      },
      {
        q: 'Bolehkah vendor bunga kami menghias kap mobil Alphard sebelum acara?',
        a: 'Tentu boleh. Sopir kami siap datang lebih awal ke rumah atau studio florist agar dekorasi bunga dan pita terpasang rapi.',
      },
    ],
    relatedSlugs: [
      'pagi-pernikahan-medan-tenang-dalam-alphard-hitam',
      'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
    ],
    recommendedUnitId: 6,
    recommendedUnitName: 'Toyota Alphard Transformer',
  },
  {
    slug: 'jemput-jam-3-pagi-kualanamu-keluarga',
    title: 'Pukul 03.00 Pagi di Kualanamu: Mengapa Kami Tak Pernah Biarkan Keluarga Menunggu',
    metaTitle: 'Pukul 03.00 Pagi di Kualanamu: Kisah Jemput VIP',
    metaDesc:
      'Penerbangan tengah malam yang terlambat 3 jam, lansia yang kelelahan, dan alasan sopir Hiace kami tetap berdiri siaga jam 3 pagi.',
    keyword: 'kisah jemput bandara kualanamu 24 jam',
    category: 'Storytelling',
    readTime: '6 mnt baca',
    date: '2026-12-08',
    authorName: 'Dian Siregar',
    authorRole: 'Koordinator Operasional Bandara, Hiace Medan',
    img: '/assets/hero-hiace.webp',
    excerpt:
      'Ketika pesawat delay hingga dini hari, pelayanan sesungguhnya baru dimulai saat seluruh kota sedang tertidur lelap.',
    tldr:
      'Ketika pesawat keluarga beranggotakan 9 orang (termasuk dua lansia dan balita) mendarat terlambat 3 jam pada pukul 02.55 WIB di Kualanamu, tim Hiace Medan tetap menunggu di pintu kedatangan dengan Hiace Premio Luxury yang sudah sejuk—mengubah kelelahan menjadi kelegaan.',
    keyTakeaways: [
      'Pesawat delay tengah malam tidak pernah dibatalkan sepihak atau dikenai denda tunggu.',
      'Captain seat dengan legrest membuat lansia langsung bisa meluruskan kaki di tol.',
      'Koordinasi WhatsApp 24 jam memberi ketenangan sebelum penumpang lepas landas.',
    ],
    sections: [
      {
        heading: 'Jadwal Pukul 23.30 yang Mundur Hingga 02.55 Dini Hari',
        body: 'Awalnya ini terlihat seperti penjemputan malam biasa: satu keluarga besar dari Jakarta pulang ke Medan untuk merayakan ulang tahun ke-80 nenek mereka. Jadwal mendarat di Kualanamu pukul 23.40 WIB, namun cuaca buruk menahan pesawat hampir tiga jam. Banyak layanan transportasi lain otomatis batal saat melewati tengah malam.',
      },
      {
        heading: 'Kami Pantau Radar Pesawat Agar Anda Tak Perlu Panik',
        body: 'Di ruang kontrol Hiace Medan, penumpang tidak perlu repot mengirim pesan berkali-kali saat gelisah di ruang tunggu. Tim kami memantau nomor penerbangan secara langsung dan mengirim satu pesan singkat sebelum pesawat lepas landas: "Tenang saja di jalan, Bang Hendra dan Hiace Premio tetap menunggu di Gate 2 jam berapa pun mendarat."',
        linkToSlug: 'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
        linkLabel: 'Pelajari sistem penjemputan 24 jam Bandara Kualanamu kami',
      },
      {
        heading: 'Tiga Menit dari Pintu Kedatangan ke Kabin Hangat',
        body: 'Pukul 02.55 WIB, terminal kedatangan nyaris kosong. Begitu pintu kaca geser terbuka dan sang nenek keluar dengan kursi roda sambil menggendong cucu yang tertidur, papan nama Hiace Medan langsung terlihat jelas. Dalam tiga menit, delapan koper besar masuk rapi ke bagasi.',
      },
      {
        heading: 'Hening yang Menenangkan di Tol Kualanamu',
        body: 'Di dalam Hiace Premio Luxury, suhu kabin sudah diatur lembut 22°C dan sandaran kaki elektrik sudah terbentang untuk kakek-nenek. Sebelum masuk gerbang tol Medan, seluruh keluarga sudah terlelap pulas. Bagi kami, kualitas layanan diukur pada pukul 3 pagi.',
        linkToSlug: 'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
        linkLabel: 'Merencanakan liburan keluarga setelah tiba? Cek Itinerary Danau Toba 3H2M',
      },
    ],
    faqs: [
      {
        q: 'Apakah Hiace Medan benar-benar siap menjemput jam 2–4 pagi di Kualanamu?',
        a: 'Ya, layanan operasional bandara dan WhatsApp kami (+62 822-7750-8804) aktif 24 jam penuh untuk penerbangan dini hari.',
      },
      {
        q: 'Bagaimana cara mengonfirmasi nomor penerbangan saat booking?',
        a: 'Cukup kirimkan kode penerbangan dan perkiraan jumlah koper via WhatsApp saat reservasi, tim kami yang akan memantau jadwalnya.',
      },
    ],
    relatedSlugs: [
      'transportasi-bandara-kualanamu-ke-medan-dan-berastagi',
      'jalan-sumatera-utara-layar-bioskop-captain-seat',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
  {
    slug: 'senja-menara-tele-14-sahabat-hiace',
    title: 'Senja di Menara Tele: 14 Sahabat, Satu Hiace & Cerita Sepuluh Tahun',
    metaTitle: 'Senja di Menara Tele: Kisah 14 Sahabat dalam Hiace',
    metaDesc:
      'Sepuluh tahun berpisah setelah kuliah, 14 sahabat berkumpul lagi di satu Hiace Commuter dari Medan menuju Menara Tele.',
    keyword: 'kisah wisata rombongan danau toba hiace',
    category: 'Storytelling',
    readTime: '6 mnt baca',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-hiace-commuter.webp',
    excerpt:
      'Daripada terpisah di tiga mobil kecil, 14 alumni sepakat naik satu Hiace—menjadikan 5 jam perjalanan sebagai momen paling seru.',
    tldr:
      'Alih-alih berkonvoi dengan tiga mobil terpisah, 14 sahabat kuliah menyewa satu Hiace Commuter Executive dari Medan ke Menara Pandang Tele dan Pulau Samosir—membuktikan bahwa duduk bersama dalam satu kabin membuat perjalanan 5 jam terasa singkat penuh tawa.',
    keyTakeaways: [
      'Satu Hiace 14 kursi menghapus drama tunggu-tungguan di jalan atau SPBU.',
      'Port USB per baris dan AC double blower menjaga semua peserta tetap nyaman.',
      'Menara Pandang Tele menjadi titik golden hour terindah menatap Danau Toba.',
    ],
    sections: [
      {
        heading: 'Alasan Mereka Menolak Terpisah di Tiga Mobil',
        body: 'Saat 14 alumni kampus di Medan merencanakan reuni 10 tahun ke Samosir, sempat muncul ide menyewa tiga mobil MPV kecil. Salah satu sahabat langsung menolak: "Kalau pisah tiga mobil, setengah liburan habis buat saling tunggu di jalan." Mereka akhirnya memilih satu Hiace Commuter Executive.',
        linkToSlug: 'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
        linkLabel: 'Bandingkan Hiace Commuter 14 kursi vs Premio & Elf Long di sini',
      },
      {
        heading: 'Baru Dua Jam Jalan, Rasanya Seperti Kembali ke Kantin Kampus',
        body: 'Baru keluar gerbang Medan, lagu-lagu kenangan tahun 2016 langsung diputar lewat Bluetooth kabin. Camilan diedarkan dari baris depan sampai baris paling belakang. Karena tidak ada yang harus lelah menyetir, obrolan mengalir tanpa henti sepanjang jalur Berastagi.',
      },
      {
        heading: 'Pukul 17.15 WIB di Atas Menara Pandang Tele',
        body: 'Sopir kami mengatur ritme perjalanan agar rombongan tiba di Menara Pandang Tele tepat pukul 17.15 WIB—saat kabut sore perlahan terbuka menampakkan siluet Pusuk Buhit dan hamparan biru Danau Toba. Keempat belas sahabat terdiam kagum selama setengah menit sebelum berfoto bersama.',
        linkToSlug: 'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
        linkLabel: 'Ikuti rute persis ini lewat Itinerary Danau Toba 3H2M kami',
      },
      {
        heading: 'Perjalanan Pulang yang Tak Terlupakan',
        body: 'Dalam perjalanan kembali ke Medan hari Minggu sore, separuh kabin terlelap nyaman di kursi reclining sementara baris belakang masih asyik bernostalgia hingga makan malam bersama di pusat kota.',
      },
    ],
    faqs: [
      {
        q: 'Apakah 14 orang dewasa muat nyaman di Hiace Commuter ke Danau Toba?',
        a: 'Untuk perjalanan dengan tas ransel/duffel bag, 14 penumpang sangat nyaman. Jika semua membawa koper besar, kami sarankan maksimal 11–12 orang atau memilih Isuzu Elf Long 19 kursi.',
      },
      {
        q: 'Apakah bisa putar playlist Spotify sendiri di kabin Hiace?',
        a: 'Bisa! Seluruh unit Hiace kami dilengkapi koneksi audio Bluetooth untuk menemani perjalanan rombongan Anda.',
      },
    ],
    relatedSlugs: [
      'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
      'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
    ],
    recommendedUnitId: 1,
    recommendedUnitName: 'Hiace Commuter Executive',
  },
  {
    slug: 'pagi-pernikahan-medan-tenang-dalam-alphard-hitam',
    title: 'Sebelum Pintu Ballroom Terbuka: Lima Menit Tenang dalam Alphard Hitam',
    metaTitle: 'Kisah Mobil Pengantin Alphard Hitam di Medan',
    metaDesc:
      'Di tengah riuhnya persiapan pernikahan Medan, seorang ayah dan putrinya berbagi lima menit tenang di dalam Alphard hitam.',
    keyword: 'cerita mobil pengantin alphard medan',
    category: 'Storytelling',
    readTime: '5 mnt baca',
    date: '2026-12-08',
    authorName: 'Dian Siregar',
    authorRole: 'Spesialis Protokol VIP & Wedding, Hiace Medan',
    img: '/assets/hero-premium.webp',
    excerpt:
      'Hari pernikahan penuh dengan kamera dan jadwal padat—terkadang momen paling berharga justru hadir di kursi belakang mobil pengantin.',
    tldr:
      'Di pagi pernikahan yang sibuk di Medan, seorang mempelai wanita dan ayahnya menemukan lima menit ketenangan berharga di dalam Toyota Alphard Transformer hitam—terlindung kaca akustik, pintu geser elektrik ramah gaun pengantin, serta chauffeur Hiace Medan yang memahami momen pribadi keluarga.',
    keyTakeaways: [
      'Pintu geser elektrik dan plafon tinggi menjaga gaun pengantin & suntiang tetap rapi.',
      'Kabin senyap memberi ruang tenang bagi keluarga sebelum memasuki ballroom.',
      'Kehadiran sopir 45 menit lebih awal memastikan dekorasi bunga berjalan tanpa terburu-buru.',
    ],
    sections: [
      {
        heading: 'Pukul 07.15 WIB: Riuh di Rumah, Tenang di Teras',
        body: 'Pagi hari pernikahan di Medan selalu bergerak cepat. Perias memberi sentuhan akhir, keluarga besar sibuk berkoordinasi, dan fotografer menata pencahayaan. Di depan rumah kawasan Polonia, Toyota Alphard Transformer hitam kami sudah terparkir rapi sejak pukul 06.30 dengan pita putih terpasang manis.',
        linkToSlug: 'rekomendasi-sewa-alphard-dan-wedding-car-medan',
        linkLabel: 'Bandingkan Toyota Alphard vs Mercedes S-Class untuk Wedding Medan',
      },
      {
        heading: 'Masuk Kabin Tanpa Khawatir Gaun Kusut',
        body: 'Dengan satu sentuhan tombol, pintu geser elektrik terbuka lebar. Sang mempelai melangkah masuk dengan anggun tanpa perlu membungkuk atau melipat gaun panjangnya, sementara sang ayah duduk di kursi pilot Ottoman di sebelahnya.',
      },
      {
        heading: 'Lima Menit Hening Sebelum Menemui 800 Tamu',
        body: 'Saat Alphard meluncur halus menuju hotel, kaca kedap suara meredam hiruk-pikuk lalu lintas pagi. Lima menit penuh, tak ada yang membuka ponsel. Sang ayah hanya menggenggam tangan putrinya dan berbisik pelan sebelum mereka keluar disambut kilatan kamera.',
      },
    ],
    faqs: [
      {
        q: 'Berapa lama sebelum acara mobil pengantin Alphard tiba di lokasi?',
        a: 'Chauffeur kami selalu tiba 45 menit sebelum jadwal keberangkatan agar dekorasi bunga dan sesi foto persiapan berjalan santai.',
      },
      {
        q: 'Apakah tersedia paket combo Alphard pengantin + Hiace untuk keluarga?',
        a: 'Ya, tersedia paket kombinasi Alphard Transformer dan Hiace Premio Luxury agar orang tua dan pendamping tetap nyaman.',
      },
    ],
    relatedSlugs: [
      'rekomendasi-sewa-alphard-dan-wedding-car-medan',
      'jemput-jam-3-pagi-kualanamu-keluarga',
    ],
    recommendedUnitId: 6,
    recommendedUnitName: 'Toyota Alphard Transformer',
  },
  {
    slug: '45-guru-satu-big-bus-jalan-berastagi',
    title: '45 Guru, Satu Big Bus SHD & Tawa Sepanjang Tanjakan Berastagi',
    metaTitle: 'Kisah 45 Guru & 1 Big Bus SHD ke Berastagi | Hiace',
    metaDesc:
      'Bagaimana satu Big Bus SHD mengubah perjalanan gathering 45 guru dari Medan ke Berastagi menjadi perayaan penuh tawa.',
    keyword: 'cerita sewa big bus shd berastagi',
    category: 'Storytelling',
    readTime: '6 mnt baca',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-bigbus.webp',
    excerpt:
      'Untuk pertama kalinya dalam satu semester, tak ada yang mengoreksi ujian—45 guru bernyanyi bersama menatap kabut Sibolangit.',
    tldr:
      'Sebuah sekolah di Medan menyewa satu Big Bus SHD Luxury 45 kursi untuk gathering tahunan para guru ke Berastagi. Berkat kaca panoramik Super High Deck, suspensi udara empuk, dan mikrofon karaoke kabin, tanjakan 2,5 jam menjadi sesi kebersamaan paling hangat.',
    keyTakeaways: [
      'Suspensi udara Big Bus SHD meredam guncangan jalan berbukit demi kenyamanan guru senior.',
      'Mikrofon nirkabel dan dua TV LED mengubah waktu perjalanan menjadi kuis dan tawa bersama.',
      'Bagasi bawah tembus muat 45 koper menginap beserta perlengkapan acara.',
    ],
    sections: [
      {
        heading: 'Berangkat Pukul 06.30 WIB dengan Kopi Hangat & Semangat Liburan',
        body: 'Para guru menghabiskan hampir sepanjang tahun mendampingi murid—jarang ada momen di mana mereka sendiri yang dimanjakan. Saat 45 guru berkumpul di gerbang sekolah Medan Sunggal, Big Bus SHD Luxury kami sudah membuka bagasi tembusnya untuk puluhan koper dan gitar akustik.',
        linkToSlug: 'tips-sewa-bus-pariwisata-big-bus-shd-medan',
        linkLabel: 'Lihat checklist lengkap sebelum sewa Big Bus SHD 45 seat di Medan',
      },
      {
        heading: 'Menatap Kabut Sibolangit dari Kabin Super High Deck',
        body: 'Ketika bus mulai menanjak melewati hutan Sibolangit, posisi duduk dek tinggi SHD memberi seluruh penumpang pandangan luas di atas pepohonan. Salah satu guru mengambil mikrofon nirkabel untuk kuis dadakan, dan dalam sepuluh menit seluruh kabin tertawa riang layaknya murid karyawisata.',
      },
      {
        heading: 'Turunan Mulus & Pulang Tanpa Lelah',
        body: 'Dengan kontrol exhaust brake halus dari kru sopir dan co-driver berpengalaman, ke-45 guru kembali tiba di Medan sebelum magrib dengan energi penuh—bahkan langsung merencanakan wisata Danau Toba tahun depan.',
        linkToSlug: 'senja-menara-tele-14-sahabat-hiace',
        linkLabel: 'Untuk rombongan lebih kecil, baca kisah 14 sahabat ke Menara Tele',
      },
    ],
    faqs: [
      {
        q: 'Apakah bagasi Big Bus SHD cukup untuk koper 45 peserta menginap?',
        a: 'Cukup. Sasis Super High Deck memiliki bagasi bawah tembus yang luas untuk 45+ koper dan peralatan acara.',
      },
      {
        q: 'Apakah sudah termasuk co-driver untuk rute Berastagi?',
        a: 'Ya, setiap perjalanan Big Bus SHD didampingi sopir utama dan co-driver demi keamanan maksimal di tanjakan.',
      },
    ],
    relatedSlugs: [
      'tips-sewa-bus-pariwisata-big-bus-shd-medan',
      'senja-menara-tele-14-sahabat-hiace',
    ],
    recommendedUnitId: 5,
    recommendedUnitName: 'Big Bus SHD Luxury',
  },
  {
    slug: 'jalan-sumatera-utara-layar-bioskop-captain-seat',
    title: 'Mengapa Jalanan Sumatera Utara Terasa Seperti Layar Bioskop dari Captain Seat',
    metaTitle: 'Menikmati Jalan Sumut dari Captain Seat Hiace',
    metaDesc:
      'Menyaksikan lembah vulkanik, air terjun, dan Danau Toba terbentang dari kabin senyap Hiace Premio Luxury berlegrest elektrik.',
    keyword: 'sewa hiace premio luxury medan cerita',
    category: 'Storytelling',
    readTime: '5 mnt baca',
    date: '2026-12-08',
    authorName: 'Rizal Nasution',
    authorRole: 'Koordinator Rute Senior, Hiace Medan (9+ thn)',
    img: '/assets/card-hiace-lux.webp',
    excerpt:
      'Perjalanan hebat bukan sekadar tiba di hotel—melainkan menikmati punggung bukit pinus dan tebing kaldera dari jendela kabin yang senyap.',
    tldr:
      'Panorama Sumatera Utara—mulai dari siluet Gunung Sinabung hingga tebing kaldera Danau Toba—pantas dinikmati tanpa pegal. Dari dalam Hiace Premio Luxury berkapasitas 9 captain seat kulit dengan legrest elektrik, perjalanan darat justru menjadi bagian terbaik liburan.',
    keyTakeaways: [
      'Jendela lebar bertingkat membingkai pemandangan gunung dan danau tanpa terhalang.',
      'Captain seat kulit dan legrest elektrik menghilangkan pegal selama 4 jam perjalanan.',
      'Kabin semi-bonnet yang senyap memungkinkan keluarga tidur nyenyak atau mengobrol santai.',
    ],
    sections: [
      {
        heading: 'Beda Sekadar Sampai dengan Menikmati Perjalanan',
        body: 'Di dalam mobil sempit, perjalanan darat empat jam terasa seperti tugas yang ingin cepat selesai. Di dalam Hiace Premio Luxury, waktu melambat dengan cara yang menyenangkan: pencahayaan ambient hangat, sandaran kaki elektrik yang bisa direbahkan, serta kabin senyap untuk menikmati kopi atau tidur siang.',
        linkToSlug: 'perbedaan-hiace-premio-commuter-dan-elf-long-medan',
        linkLabel: 'Bandingkan Hiace Premio Luxury vs Commuter Executive di sini',
      },
      {
        heading: 'Dari Kabut Pinus Berastagi Menuju Birunya Kaldera Toba',
        body: 'Pukul 09.00 pagi, uap hangat mengepul dari warung kopi Berastagi dengan latar Gunung Sinabung yang menjulang. Sembilan puluh menit kemudian di tikungan Tongging, danau raksasa membentang ratusan meter di bawah. Tak ada yang pusing karena guncangan; semua justru sibuk mengabadikan pemandangan.',
        linkToSlug: 'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
        linkLabel: 'Susun rute indah ini dengan Itinerary Danau Toba 3H2M kami',
      },
      {
        heading: 'Tiba di Tujuan dengan Tenaga Masih Penuh',
        body: 'Saat turun di Parapat atau Samosir tanpa punggung pegal, Anda masih punya energi ekstra untuk langsung menikmati sore di tepi danau. Itulah mengapa keluarga dan tamu langganan kami selalu memilih Hiace Premio Luxury.',
      },
    ],
    faqs: [
      {
        q: 'Berapa jumlah kursi di dalam Hiace Premio Luxury?',
        a: 'Tersedia 9 kursi captain seat kulit individual lengkap dengan sandaran tangan, reclining backrest, dan legrest elektrik.',
      },
      {
        q: 'Apakah cocok untuk perjalanan bersama orang tua lanjut usia?',
        a: 'Sangat cocok. Pijakan masuk rendah, suspensi lembut, dan legrest elektrik membuatnya menjadi pilihan nomor satu bagi keluarga lintas generasi.',
      },
    ],
    relatedSlugs: [
      'itinerary-wisata-danau-toba-dari-medan-sewa-hiace',
      'jemput-jam-3-pagi-kualanamu-keluarga',
    ],
    recommendedUnitId: 0,
    recommendedUnitName: 'Hiace Premio Luxury',
  },
];

export function getBlogs(lang: 'id' | 'en'): BlogPost[] {
  const extra = (lang === 'en' ? generatedBlogs.en : generatedBlogs.id) as BlogPost[];
  const base = lang === 'en' ? BLOG_POSTS_EN : BLOG_POSTS_ID;
  return [...extra, ...base];
}
