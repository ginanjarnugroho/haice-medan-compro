import type { Lang } from './i18n';

export type RouteSlug =
  | 'medan-car-rental'
  | 'kualanamu-airport-transfer'
  | 'medan-to-lake-toba-hiace'
  | 'medan-to-berastagi-hiace'
  | 'charter-bus-medan';

export const ROUTE_SLUGS: RouteSlug[] = [
  'kualanamu-airport-transfer',
  'medan-car-rental',
  'medan-to-berastagi-hiace',
  'medan-to-lake-toba-hiace',
  'charter-bus-medan',
];

export interface RouteLandingData {
  slug: RouteSlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDesc: string;
  facts: { label: string; value: string }[];
  unitIds: number[];
  highlights: string[];
  faqs: { q: string; a: string }[];
  waPrefill: string;
  fleetHeading?: string;
  highlightsHeading?: string;
  faqHeading?: string;
  rateTable?: {
    heading: string;
    sub: string;
    rows: { unit: string; capacity: string; bestFor: string; price: string; slug: string }[];
  };
  coverage?: {
    heading: string;
    sub: string;
    areas: { title: string; desc: string }[];
  };
}

const DATA: Record<Lang, Record<RouteSlug, RouteLandingData>> = {
  en: {
    'medan-car-rental': {
      slug: 'medan-car-rental',
      eyebrow: 'INDONESIA · ASIA · EUROPE TRAVELERS',
      title: 'Medan Car Rental with Private Chauffeur',
      subtitle: 'Private MPVs, Toyota Alphard VIP, Mercedes-Benz, and Hiace vans with a dedicated Medan private driver (English- & Malay-speaking) for Medan, Kualanamu, and Lake Toba.',
      metaTitle: 'Medan Car Rental with English Driver 24/7 | Hiace Medan',
      metaDesc: 'Private Medan car rental with driver for Indonesia, Asia (Malaysia/Singapore), and European travelers. Clean MPV, Alphard & Hiace for Lake Toba tours.',
      facts: [
        { label: 'Driver Languages', value: 'English · Malay · ID' },
        { label: 'Starting Daily Rate', value: 'From Rp 950,000/day' },
        { label: 'Coverage Area', value: 'Medan · Toba · Sumut' },
      ],
      unitIds: [8, 9, 6],
      fleetHeading: 'Medan Car Rental Fleet & Executive Units',
      highlightsHeading: 'Why Book Medan Car Rental with Hiace Medan',
      faqHeading: 'Medan Car Rental FAQ',
      highlights: [
        'Easy way to rent cars Medan with driver—ideal for travelers seeking Medan car hire or Medan rent car from Malaysia, Singapore, Europe, and Indonesia.',
        'All-Inclusive Fuel & Toll packages available with Muslim-friendly halal dining & prayer-stop flexibility on request.',
        '24/7 Kualanamu (KNO) airport meet-and-greet with transparent flat pricing and corporate invoices.',
        'Flexible 12-hour Medan city charter, multi-day Lake Toba tours, or monthly corporate car rental.',
      ],
      rateTable: {
        heading: 'Medan Car Rental Daily Rates (With Driver)',
        sub: 'Transparent daily rates including a licensed Medan private driver. Upgrade any vehicle to All-In (Fuel + Highway Tolls) on request.',
        rows: [
          { unit: 'Toyota Innova Zenix Hybrid', capacity: '6 Captain Seats', bestFor: 'Medan CBD business & family comfort', price: 'Rp 950,000 / day', slug: 'toyota-innova-zenix-hybrid' },
          { unit: 'Toyota Fortuner GR Sport', capacity: '6 Passengers', bestFor: 'Executive SUV & plantation/out-of-town trips', price: 'Rp 1,250,000 / day', slug: 'toyota-fortuner-gr-sport' },
          { unit: 'Toyota Hiace Premio Luxury', capacity: '9 Captain Seats', bestFor: 'VIP family & Lake Toba 3D2N touring', price: 'Rp 1,850,000 / day', slug: 'hiace-premio-luxury' },
          { unit: 'Toyota Alphard Transformer', capacity: '6 VIP Seats', bestFor: 'VVIP guests, diplomats & luxury weddings', price: 'Rp 2,900,000 / day', slug: 'toyota-alphard-transformer' },
          { unit: 'Mercedes-Benz S-Class', capacity: '3 VIP Passengers', bestFor: 'Executive protocol & state-level events', price: 'Rp 4,500,000 / day', slug: 'mercedes-benz-s-class' },
        ],
      },
      coverage: {
        heading: 'Medan Car Rental Coverage Areas & Services',
        sub: 'Direct door-to-door pickup across Greater Medan, industrial zones, and North Sumatra highland destinations.',
        areas: [
          { title: 'Medan CBD & City Hotels', desc: 'JW Marriott, Adimulia, Cambridge, Santika Premiere, Grand Mercure, and Medan Polonia business districts.' },
          { title: 'Kualanamu Airport (KNO) & Deliserdang', desc: '24/7 arrival hall meet-and-greet with live flight tracking and direct expressway access.' },
          { title: 'Binjai, Belawan & KIM Industrial Area', desc: 'Corporate car rental for factory inspections, port logistics meetings, and daily executive commutes.' },
          { title: 'Berastagi, Parapat & Lake Toba', desc: 'Experienced mountain chauffeurs for multi-day North Sumatra sightseeing and Samosir ferry connections.' },
        ],
      },
      faqs: [
        {
          q: 'Do your Medan car rental drivers speak English or Malay?',
          a: 'Yes. We assign English-speaking drivers for European/international guests and Malay/Indonesian-fluent chauffeurs for Malaysian & Singaporean travelers.',
        },
        {
          q: 'Can I book a private car for Medan CBD business meetings and Lake Toba?',
          a: 'Yes. Choose Toyota Innova Zenix Hybrid, Fortuner GR Sport, Alphard VIP, or Hiace Premio Luxury to rent car Medan for executive city meetings or multi-day Sumatra tours.',
        },
        {
          q: 'Is self-drive (lepas kunci) available in Medan?',
          a: 'All vehicles include a licensed company chauffeur for maximum safety on North Sumatra highways and mountain passes.',
        },
        {
          q: 'What is included in the Medan car rental daily rate?',
          a: 'Standard packages include the vehicle and 12-hour driver service. You can also choose our All-In package covering fuel, highway tolls, and driver meals.',
        },
      ],
      waPrefill: 'Hello Hiace Medan, I would like to book a Medan Car Rental with private driver.',
    },
    'kualanamu-airport-transfer': {
      slug: 'kualanamu-airport-transfer',
      eyebrow: 'KNO AIRPORT PICKUP · 24/7',
      title: 'Kualanamu Airport (KNO) Hiace Transfer',
      subtitle: 'Private door-to-door pickup from Kualanamu Airport to Medan CBD hotels, Berastagi, or Parapat with flight-delay standby.',
      metaTitle: 'Kualanamu Airport (KNO) Hiace Transfer 24/7 | Hiace Medan',
      metaDesc: 'Book private Hiace or Alphard transfer from Kualanamu Airport (KNO) to Medan CBD from Rp 750,000. 24/7 flight tracking with zero delay fees.',
      facts: [
        { label: 'Travel Time to Medan', value: '45 – 60 min (Toll)' },
        { label: 'Flat Promo Rate', value: 'Rp 750,000 / way' },
        { label: 'Flight Delay Standby', value: 'Free 24/7 tracking' },
      ],
      unitIds: [0, 1, 6],
      fleetHeading: 'Kualanamu Airport (KNO) Transfer Fleet',
      highlightsHeading: 'Why Book Kualanamu Airport Transfer with Hiace Medan',
      faqHeading: 'Kualanamu Airport Transfer FAQ',
      highlights: [
        'Driver meets you directly at Kualanamu Arrival Gate with your name sign.',
        'Real-time flight monitoring — zero extra waiting fee if your flight is delayed.',
        'Direct expressway access to Medan CBD hotels or straight out-of-town to Berastagi & Lake Toba.',
      ],
      rateTable: {
        heading: 'Kualanamu Airport (KNO) Transfer Rates',
        sub: 'One-way private airport transfers and direct out-of-town pickups from KNO Arrival Hall.',
        rows: [
          { unit: 'Toyota Innova Zenix Hybrid', capacity: '6 Captain Seats', bestFor: 'KNO Airport ↔ Medan CBD Hotel (with Tolls)', price: 'Rp 650,000 / way', slug: 'toyota-innova-zenix-hybrid' },
          { unit: 'Hiace Commuter Executive', capacity: '14 Seats', bestFor: 'KNO Airport ↔ Medan Group Transfer (Promo KNO750)', price: 'Rp 750,000 / way', slug: 'hiace-commuter-executive' },
          { unit: 'Hiace Premio Luxury', capacity: '9 Captain Seats', bestFor: 'VIP Airport Transfer or Direct to Lake Toba', price: 'Rp 1,850,000 / day', slug: 'hiace-premio-luxury' },
          { unit: 'Toyota Alphard Transformer', capacity: '6 VIP Seats', bestFor: 'Executive Arrival Pickup & Hotel Drop-off', price: 'Rp 2,900,000 / day', slug: 'toyota-alphard-transformer' },
        ],
      },
      faqs: [
        {
          q: 'What if my flight to Kualanamu (KNO) arrives after midnight or is delayed?',
          a: 'Our dispatch tracks your flight number live. Your chauffeur waits at KNO arrivals at no extra cost regardless of delays.',
        },
        {
          q: 'Does the Rp 750,000 flat rate include highway tolls to Medan CBD?',
          a: 'Yes. With promo code KNO750, the one-way Hiace transfer between KNO Airport and Medan CBD includes highway toll fees.',
        },
        {
          q: 'Can we go straight from Kualanamu Airport to Lake Toba or Berastagi?',
          a: 'Yes, we provide direct KNO pickups heading straight to Berastagi (3 hrs) or Parapat / Lake Toba (3.5–4 hrs via Sinaksak Toll).',
        },
      ],
      waPrefill: 'Hello Hiace Medan, I want to book a Kualanamu Airport (KNO) private transfer.',
    },
    'medan-to-lake-toba-hiace': {
      slug: 'medan-to-lake-toba-hiace',
      eyebrow: 'LAKE TOBA & SAMOSIR · SINAKSAK TOLL',
      title: 'Medan to Lake Toba Hiace Charter',
      subtitle: 'Comfortable 3D2N, 4D3N, or multi-day Hiace & Elf charter from Medan or KNO to Parapat, Tigaras, Simarjarunjung, and Samosir Island.',
      metaTitle: 'Medan to Lake Toba Hiace Charter & Tour 3D2N | Hiace Medan',
      metaDesc: 'Charter Toyota Hiace Premio Luxury or Commuter from Medan to Lake Toba & Samosir via Sinaksak Toll. Save 10% on 3D2N trips with local driver.',
      facts: [
        { label: 'Travel Time (Toll)', value: '3.5 – 4 hrs to Parapat' },
        { label: 'Starting Daily Rate', value: 'From Rp 1,350,000/day' },
        { label: '3D2N Promo Code', value: 'TOBA10 (10% OFF)' },
      ],
      unitIds: [0, 1, 3],
      fleetHeading: 'Best Hiace & Mini Bus Fleet for Lake Toba',
      highlightsHeading: 'Why Charter a Hiace from Medan to Lake Toba',
      faqHeading: 'Medan to Lake Toba Hiace FAQ',
      highlights: [
        'Fast access via Kuala Tanjung – Tebing Tinggi – Sinaksak Toll Road.',
        'Flexible stops at Simarjarunjung Hill, Tele Observation Tower, Sipiso-piso Waterfall, and Tomok/Tuk-Tuk.',
        'High-torque vehicles and mountain-experienced drivers safe for Samosir ferry crossings.',
      ],
      rateTable: {
        heading: 'Medan to Lake Toba Charter Rates (Daily & 3D2N)',
        sub: 'Apply promo code TOBA10 for 10% OFF on 3D2N Lake Toba & Samosir group itineraries.',
        rows: [
          { unit: 'Hiace Commuter Executive', capacity: '14 Seats', bestFor: 'Family & community Lake Toba 3D2N tours', price: 'Rp 1,350,000 / day', slug: 'hiace-commuter-executive' },
          { unit: 'Hiace Premio Standard', capacity: '12 Seats', bestFor: 'Quiet semi-bonnet ride via Sinaksak Toll', price: 'Rp 1,500,000 / day', slug: 'hiace-premio-standard' },
          { unit: 'Hiace Premio Luxury', capacity: '9 Captain Seats', bestFor: 'VIP family touring with legrest captain seats', price: 'Rp 1,850,000 / day', slug: 'hiace-premio-luxury' },
          { unit: 'Isuzu Elf Long Giga', capacity: '19 Seats', bestFor: 'Large groups & Simarjarunjung/Samosir loops', price: 'Rp 1,600,000 / day', slug: 'isuzu-elf-long-giga' },
        ],
      },
      faqs: [
        {
          q: 'How long does it take from Medan or KNO Airport to Lake Toba?',
          a: 'Via the new Sinaksak Toll Road, Medan or KNO to Parapat takes 3.5 to 4 hours, cutting nearly 2 hours off the old route.',
        },
        {
          q: 'Can the Hiace cross onto Samosir Island via ferry or Tele bridge?',
          a: 'Yes. We can cross via Ajibata–Ambarita ferry or drive smoothly over the scenic Tele–Pangururan route.',
        },
        {
          q: 'How does the TOBA10 10% discount work?',
          a: 'Select any 3+ day Lake Toba itinerary and apply code TOBA10 in our booking panel or WhatsApp to get 10% off.',
        },
      ],
      waPrefill: 'Hello Hiace Medan, I want to book a Hiace charter from Medan to Lake Toba (Promo TOBA10).',
    },
    'medan-to-berastagi-hiace': {
      slug: 'medan-to-berastagi-hiace',
      eyebrow: 'KARO HIGHLANDS · DAY TRIP OR OVERNIGHT',
      title: 'Medan to Berastagi Hiace & Elf Rental',
      subtitle: 'Smooth highland charter from Medan to Gundaling Hill, Sipiso-piso Waterfall, Taman Simalem, and Mikie Holiday Resort.',
      metaTitle: 'Medan to Berastagi Hiace & Mini Bus Charter | Hiace Medan',
      metaDesc: 'Private Toyota Hiace & Isuzu Elf charter from Medan to Berastagi highlands. Safe mountain drivers, cold AC, and clear daily rates from Rp 1.35M.',
      facts: [
        { label: 'Travel Time', value: '2.5 – 3 hrs' },
        { label: 'Starting Rate', value: 'Rp 1,350,000 / day' },
        { label: 'Capacity Options', value: '9 to 19 seats' },
      ],
      unitIds: [1, 0, 3],
      highlights: [
        'Ideal for 1-day family highland escapes or combined Berastagi–Lake Toba loops.',
        'Drivers experienced on steep, winding Karo mountain passes and Sibolangit curves.',
        'Ample luggage space for fruit market shopping and resort stays.',
      ],
      faqs: [
        {
          q: 'Is Berastagi doable as a 1-day round trip from Medan?',
          a: 'Yes! Departing at 08:00 AM gives you plenty of time for Gundaling, Fruit Market, Lumbini Park, and Sipiso-piso before returning in the evening.',
        },
        {
          q: 'Which vehicle is best for a family trip to Berastagi?',
          a: 'Hiace Premio Luxury (9 captain seats) offers maximum suspension comfort, while Hiace Commuter (14 seats) is great for larger families.',
        },
        {
          q: 'Can we combine Berastagi and Lake Toba in one trip?',
          a: 'Yes, most 3D2N trips start via Berastagi on Day 1, continue to Samosir/Parapat on Day 2, and return via the Sinaksak Toll on Day 3.',
        },
      ],
      waPrefill: 'Hello Hiace Medan, I want to book a Hiace charter from Medan to Berastagi.',
    },
    'charter-bus-medan': {
      slug: 'charter-bus-medan',
      eyebrow: 'CORPORATE & GROUP · 19 TO 45 SEATS',
      title: 'Tour Bus SHD & Group Charter Medan',
      subtitle: 'Executive Medium Bus (31 seats) and Big Bus SHD (45 seats) for corporate gatherings, school tours, and weddings in North Sumatra.',
      metaTitle: 'Tour Bus SHD & Group Bus Rental in Medan | Hiace Medan',
      metaDesc: 'Rent Medium Bus (31 seats) or Big Bus SHD (45 seats) in Medan with reclining seats, karaoke audio, and official tax invoice. Save up to 15% on groups.',
      facts: [
        { label: 'Bus Capacity', value: '19, 31 & 45 seats' },
        { label: 'Starting Rate', value: 'From Rp 1,600,000/day' },
        { label: 'Corporate Promo', value: 'CORP15 (Up to 15% OFF)' },
      ],
      unitIds: [5, 4, 3],
      highlights: [
        'Air-suspension Super High Deck (SHD) coaches with dual LED TVs & wireless karaoke.',
        'Official company invoicing (Faktur / Invoice) for corporate & government outings.',
        'Multi-unit convoy coordination available for 50–300+ participants.',
      ],
      faqs: [
        {
          q: 'Can Big Bus SHD enter Berastagi and Parapat routes?',
          a: 'Yes, Big Bus SHD (45 seats) can access main highways to Berastagi and Parapat. For smaller Samosir village roads, we recommend Medium Bus or Hiace.',
        },
        {
          q: 'Do you provide official corporate invoices for company outings?',
          a: 'Yes, we issue formal company quotations and invoices for corporate gatherings, campus tours, and government delegations.',
        },
        {
          q: 'How do I get the CORP15 15% group discount?',
          a: 'Use code CORP15 when booking 2+ Hiace units or Big Bus SHD charters via our booking panel or WhatsApp.',
        },
      ],
      waPrefill: 'Hello Hiace Medan, I want to inquire about Big Bus / Group Charter in Medan (Promo CORP15).',
    },
  },
  id: {
    'medan-car-rental': {
      slug: 'medan-car-rental',
      eyebrow: 'RENTAL MOBIL MEDAN · TAMU LOKAL & MANCANEGARA',
      title: 'Rental Mobil Medan Dengan Sopir Resmi',
      subtitle: 'Sewa mobil Medan lengkap mulai Toyota Alphard, Mercedes-Benz, hingga Hiace Premio untuk tamu Indonesia, Malaysia/Singapura, dan Eropa.',
      metaTitle: 'Rental Mobil Medan Dengan Sopir 24 Jam | Hiace Medan',
      metaDesc: 'Rental mobil Medan terpercaya dengan sopir resmi untuk wisata, bisnis & tamu Asia/Eropa. Tersedia Alphard, Mercy, dan Hiace ke Danau Toba & Kualanamu.',
      facts: [
        { label: 'Bahasa Pengemudi', value: 'Indonesia · Melayu · EN' },
        { label: 'Tarif Harian Mulai', value: 'Rp 950.000 / hari' },
        { label: 'Area Layanan', value: 'Medan · KNO · Danau Toba' },
      ],
      unitIds: [8, 9, 6],
      fleetHeading: 'Pilihan Armada Rental Mobil Medan Terbaik',
      highlightsHeading: 'Keunggulan Rental Mobil Medan di Hiace Medan',
      faqHeading: 'Pertanyaan Umum Rental Mobil Medan',
      highlights: [
        'Melayani wisatawan domestik Indonesia, tamu Malaysia/Singapura, hingga turis Eropa dengan sopir komunikatif.',
        'Tersedia pilihan paket Unit + Sopir maupun All-In BBM & Tol tanpa biaya tersembunyi.',
        'Siaga 24 jam penjemputan Bandara Kualanamu (KNO), hotel pusat Kota Medan, dan kunjungan dinas.',
        'Cocok untuk sewa mobil di Medan harian 12 jam dalam kota, kontrak korporat/kantor, acara pernikahan VIP, maupun touring Sumatera Utara.',
      ],
      rateTable: {
        heading: 'Daftar Harga Rental Mobil Medan (Harian + Sopir)',
        sub: 'Tarif transparan untuk pemakaian dalam Kota Medan (12 jam/hari). Tersedia opsi paket All-In (BBM & Tol) untuk rute luar kota.',
        rows: [
          { unit: 'Toyota Innova Zenix Hybrid', capacity: '6 Captain Seat', bestFor: 'Rental mobil keluarga & perjalanan dinas Kota Medan', price: 'Rp 950.000 / hari', slug: 'toyota-innova-zenix-hybrid' },
          { unit: 'Toyota Fortuner GR Sport', capacity: '6 Penumpang', bestFor: 'Kunjungan direksi, proyek perkebunan & SUV VIP', price: 'Rp 1.250.000 / hari', slug: 'toyota-fortuner-gr-sport' },
          { unit: 'Toyota Hiace Premio Luxury', capacity: '9 Captain Seat', bestFor: 'Wisata keluarga besar & rombongan ke Danau Toba', price: 'Rp 1.850.000 / hari', slug: 'hiace-premio-luxury' },
          { unit: 'Toyota Alphard Transformer', capacity: '6 Kursi VIP', bestFor: 'Tamu VVIP, wedding car Medan & eksekutif', price: 'Rp 2.900.000 / hari', slug: 'toyota-alphard-transformer' },
          { unit: 'Mercedes-Benz S-Class', capacity: '3 Penumpang VIP', bestFor: 'Protokoler pejabat, tamu negara & bridal VIP', price: 'Rp 4.500.000 / hari', slug: 'mercedes-benz-s-class' },
        ],
      },
      coverage: {
        heading: 'Area Layanan Rental Mobil di Medan & Sekitarnya',
        sub: 'Layanan sewa mobil Medan dengan penjemputan tepat waktu di seluruh titik strategis Kota Medan, kawasan industri, hingga rute wisata luar kota.',
        areas: [
          { title: 'Pusat Kota Medan & Hotel Bisnis', desc: 'Meliputi Medan Polonia, Medan Johor, Medan Sunggal, Medan Marelan, Medan Helvetia, Kesawan, serta hotel JW Marriott, Adimulia, Santika Premiere, dan Grand Mercure.' },
          { title: 'Bandara Kualanamu (KNO) & Deli Serdang', desc: 'Penjemputan 24 jam di gerbang kedatangan dengan pantauan jadwal pesawat real-time tanpa biaya tunggu delay.' },
          { title: 'Binjai, Belawan & Kawasan Industri KIM', desc: 'Layanan sewa mobil korporat dengan faktur/invoice resmi untuk kebutuhan operasional perusahaan dan instansi.' },
          { title: 'Berastagi, Siantar & Danau Toba', desc: 'Sopir lokal berpengalaman jalur pegunungan untuk wisata keluarga, Taman Simalem, Parapat, hingga Pulau Samosir.' },
        ],
      },
      faqs: [
        {
          q: 'Apakah rental mobil Medan di Hiace Medan tersedia untuk tamu asing Asia & Eropa?',
          a: 'Ya, kami menyediakan sopir berpengalaman yang fasih berbahasa Indonesia, Melayu, dan Inggris untuk tamu Malaysia, Singapura, maupun Eropa.',
        },
        {
          q: 'Mobil apa saja yang tersedia selain Toyota Hiace?',
          a: 'Tersedia Toyota Innova Zenix Hybrid, Toyota Fortuner GR Sport, Toyota Alphard Transformer, Mercedes-Benz S-Class, Isuzu Elf Long, hingga Medium & Big Bus SHD.',
        },
        {
          q: 'Apakah bisa sewa mobil Medan lepas kunci?',
          a: 'Seluruh unit kami disewakan bersama sopir resmi perusahaan demi keamanan, ketepatan waktu, dan kenyamanan perjalanan di rute Sumatra Utara.',
        },
        {
          q: 'Berapa lama durasi sewa harian rental mobil Medan dan bagaimana ketentuan overtime?',
          a: 'Durasi sewa harian standar dalam Kota Medan adalah 12 jam per hari. Kelebihan jam pemakaian dikenakan biaya overtime transparan sebesar 10% per jam dari tarif unit.',
        },
      ],
      waPrefill: 'Halo Hiace Medan, saya ingin pesan Rental Mobil Medan dengan sopir.',
    },
    'kualanamu-airport-transfer': {
      slug: 'kualanamu-airport-transfer',
      eyebrow: 'JEMPUT BANDARA KNO · 24 JAM',
      title: 'Sewa Hiace Bandara Kualanamu (KNO)',
      subtitle: 'Antar-jemput privat dari Bandara Kualanamu langsung ke Hotel Kota Medan, Berastagi, atau Parapat tanpa biaya tunggu delay.',
      metaTitle: 'Sewa Hiace Bandara Kualanamu (KNO) 24 Jam | Hiace Medan',
      metaDesc: 'Layanan antar-jemput privat Hiace & Alphard dari Bandara Kualanamu (KNO) ke Medan mulai Rp 750.000. Pantau jadwal pesawat 24 jam bebas biaya delay.',
      facts: [
        { label: 'Waktu Tempuh ke Medan', value: '45 – 60 menit (Tol)' },
        { label: 'Tarif Promo Flat', value: 'Rp 750.000 / jalan' },
        { label: 'Jaminan Delay Pesawat', value: 'Gratis pantau 24 jam' },
      ],
      unitIds: [0, 1, 6],
      fleetHeading: 'Armada Antar-Jemput Bandara Kualanamu (KNO)',
      highlightsHeading: 'Keunggulan Jemput Bandara KNO di Hiace Medan',
      faqHeading: 'FAQ Antar-Jemput Bandara Kualanamu',
      highlights: [
        'Layanan antar jemput Kualanamu & rental mobil Kualanamu 24 jam dengan sopir menjemput langsung di pintu kedatangan membawa papan nama.',
        'Pantau nomor penerbangan real-time — gratis biaya tunggu jika pesawat delay.',
        'Akses tol langsung ke hotel pusat Kota Medan atau lanjut ke Berastagi & Danau Toba.',
      ],
      rateTable: {
        heading: 'Daftar Tarif Antar-Jemput Bandara Kualanamu (KNO)',
        sub: 'Harga transparan sekali jalan atau paket harian langsung menuju Kota Medan, Berastagi, maupun Danau Toba.',
        rows: [
          { unit: 'Toyota Innova Zenix Hybrid', capacity: '6 Captain Seat', bestFor: 'Bandara KNO ↔ Hotel Kota Medan (Termasuk Tol)', price: 'Rp 650.000 / jalan', slug: 'toyota-innova-zenix-hybrid' },
          { unit: 'Hiace Commuter Executive', capacity: '14 Kursi', bestFor: 'Transfer rombongan KNO ↔ Medan (Promo KNO750)', price: 'Rp 750.000 / jalan', slug: 'hiace-commuter-executive' },
          { unit: 'Hiace Premio Luxury', capacity: '9 Captain Seat', bestFor: 'Jemput tamu VIP atau langsung ke Danau Toba', price: 'Rp 1.850.000 / hari', slug: 'hiace-premio-luxury' },
          { unit: 'Toyota Alphard Transformer', capacity: '6 Kursi VIP', bestFor: 'Penjemputan eksekutif, direksi & tamu VVIP', price: 'Rp 2.900.000 / hari', slug: 'toyota-alphard-transformer' },
        ],
      },
      faqs: [
        {
          q: 'Bagaimana jika pesawat saya mendarat tengah malam atau delay di KNO?',
          a: 'Tim kami memantau jadwal penerbangan Anda 24 jam. Sopir tetap menunggu di kedatangan KNO tanpa biaya tambahan.',
        },
        {
          q: 'Apakah tarif flat Rp 750.000 sudah termasuk biaya tol ke Kota Medan?',
          a: 'Ya. Dengan kode promo KNO750, transfer sekali jalan Bandara KNO – Kota Medan sudah termasuk biaya tol bandara.',
        },
        {
          q: 'Bisakah langsung dari Bandara Kualanamu menuju Danau Toba atau Berastagi?',
          a: 'Bisa. Anda bisa langsung dijemput di KNO menuju Berastagi (±3 jam) atau Parapat / Danau Toba (±3,5–4 jam via Tol Sinaksak).',
        },
      ],
      waPrefill: 'Halo Hiace Medan, saya ingin pesan antar-jemput Bandara Kualanamu (KNO).',
    },
    'medan-to-lake-toba-hiace': {
      slug: 'medan-to-lake-toba-hiace',
      eyebrow: 'DANAU TOBA & SAMOSIR · TOL SINAKSAK',
      title: 'Sewa Hiace Medan ke Danau Toba',
      subtitle: 'Paket charter Hiace & Elf Long 3H2M atau harian dari Medan / KNO menuju Parapat, Tigaras, Simarjarunjung, dan Pulau Samosir.',
      metaTitle: 'Sewa Hiace Medan ke Danau Toba & Samosir | Hiace Medan',
      metaDesc: 'Charter Hiace Premio Luxury & Commuter dari Medan ke Danau Toba & Samosir via Tol Sinaksak. Hemat 10% paket 3H2M lengkap dengan sopir berpengalaman.',
      facts: [
        { label: 'Waktu Tempuh (Via Tol)', value: '3,5 – 4 jam ke Parapat' },
        { label: 'Tarif Harian Mulai', value: 'Rp 1.350.000 / hari' },
        { label: 'Kupon Paket 3H2M', value: 'TOBA10 (Diskon 10%)' },
      ],
      unitIds: [0, 1, 3],
      fleetHeading: 'Pilihan Armada Sewa Hiace Medan ke Danau Toba',
      highlightsHeading: 'Keunggulan Sewa Hiace ke Danau Toba & Samosir',
      faqHeading: 'FAQ Sewa Hiace Medan ke Danau Toba',
      highlights: [
        'Perjalanan jauh lebih cepat melalui jalur Tol Kuala Tanjung – Tebing Tinggi – Sinaksak.',
        'Rute fleksibel ke Bukit Indah Simarjarunjung, Menara Pandang Tele, Air Terjun Sipiso-piso, dan Samosir.',
        'Armada bertenaga kuat & sopir hafal rute tanjakan pegunungan serta penyeberangan ferry Samosir.',
      ],
      rateTable: {
        heading: 'Tarif Sewa Hiace Medan ke Danau Toba (Harian & 3H2M)',
        sub: 'Gunakan kode promo TOBA10 untuk diskon 10% paket wisata Danau Toba & Samosir minimal 3 hari.',
        rows: [
          { unit: 'Hiace Commuter Executive', capacity: '14 Kursi', bestFor: 'Wisata keluarga besar & rombongan 3H2M Danau Toba', price: 'Rp 1.350.000 / hari', slug: 'hiace-commuter-executive' },
          { unit: 'Hiace Premio Standard', capacity: '12 Kursi', bestFor: 'Perjalanan senyap via Tol Sinaksak – Parapat', price: 'Rp 1.500.000 / hari', slug: 'hiace-premio-standard' },
          { unit: 'Hiace Premio Luxury', capacity: '9 Captain Seat', bestFor: 'Touring VIP dengan legrest captain seat lega', price: 'Rp 1.850.000 / hari', slug: 'hiace-premio-luxury' },
          { unit: 'Isuzu Elf Long Giga', capacity: '19 Kursi', bestFor: 'Rombongan kantor & komunitas lintas Simarjarunjung', price: 'Rp 1.600.000 / hari', slug: 'isuzu-elf-long-giga' },
        ],
      },
      faqs: [
        {
          q: 'Berapa lama perjalanan dari Medan atau Bandara KNO ke Danau Toba?',
          a: 'Lewat Tol Sinaksak, perjalanan ke Parapat hanya memakan waktu sekitar 3,5 hingga 4 jam, jauh lebih cepat dibanding jalur lama.',
        },
        {
          q: 'Apakah Hiace bisa menyeberang ke Pulau Samosir?',
          a: 'Bisa. Unit kami siap menyeberang lewat Ferry Ajibata–Ambarita maupun melintasi jembatan/jalur darat via Tele–Pangururan.',
        },
        {
          q: 'Bagaimana cara memakai diskon 10% kupon TOBA10?',
          a: 'Pilih durasi minimal 3 hari untuk rute Danau Toba lalu masukkan kode TOBA10 di panel booking atau kirim via WhatsApp.',
        },
      ],
      waPrefill: 'Halo Hiace Medan, saya ingin sewa Hiace rute Medan – Danau Toba (Promo TOBA10).',
    },
    'medan-to-berastagi-hiace': {
      slug: 'medan-to-berastagi-hiace',
      eyebrow: 'DATARAN TINGGI KARO · PP / MENGINAP',
      title: 'Sewa Hiace Medan ke Berastagi',
      subtitle: 'Charter nyaman dari Medan menuju Bukit Gundaling, Pasar Buah Berastagi, Air Terjun Sipiso-piso, dan Taman Simalem Resort.',
      metaTitle: 'Sewa Hiace & Elf Medan ke Berastagi Nyaman | Hiace Medan',
      metaDesc: 'Sewa Toyota Hiace & Isuzu Elf Medan ke Berastagi dengan sopir berpengalaman rute pegunungan, AC dingin, dan tarif transparan mulai Rp 1.350.000/hari.',
      facts: [
        { label: 'Waktu Tempuh', value: '2,5 – 3 jam' },
        { label: 'Tarif Harian Mulai', value: 'Rp 1.350.000 / hari' },
        { label: 'Pilihan Kapasitas', value: '9 s/d 19 kursi' },
      ],
      unitIds: [1, 0, 3],
      highlights: [
        'Cocok untuk wisata keluarga 1 hari (PP) maupun rute gabungan Berastagi – Danau Toba.',
        'Sopir tenang dan menguasai tikungan serta tanjakan jalur Sibolangit – Tanah Karo.',
        'Bagasi luas untuk membawa belanjaan buah, oleh-oleh, dan koper rombongan.',
      ],
      faqs: [
        {
          q: 'Apakah tersedia paket rental mobil Berastagi untuk 1 hari pulang-pergi dari Medan?',
          a: 'Sangat cukup. Untuk paket rental mobil Berastagi berangkat pukul 08.00 pagi, Anda bisa mengunjungi Gundaling, Pagoda Lumbini, Pasar Buah, hingga Sipiso-piso dan kembali malam hari.',
        },
        {
          q: 'Unit apa yang paling nyaman untuk liburan keluarga ke Berastagi?',
          a: 'Hiace Premio Luxury (9 captain seat) untuk kenyamanan suspensi maksimal, atau Hiace Commuter (14 seat) untuk rombongan lebih besar.',
        },
        {
          q: 'Bisa lanjut dari Berastagi langsung menuju Danau Toba?',
          a: 'Bisa sekali. Rute favorit 3H2M biasanya lewat Berastagi di hari pertama, lalu turun ke Samosir/Parapat, dan pulang via Tol Sinaksak.',
        },
      ],
      waPrefill: 'Halo Hiace Medan, saya ingin sewa Hiace rute Medan ke Berastagi.',
    },
    'charter-bus-medan': {
      slug: 'charter-bus-medan',
      eyebrow: 'GATHERING KANTOR & GRUP · 19–45 KURSI',
      title: 'Sewa Bus Pariwisata SHD & Grup Medan',
      subtitle: 'Medium Bus (31 seat) dan Big Bus SHD (45 seat) untuk outing perusahaan, study tour, dan rombongan acara di Sumatra Utara.',
      metaTitle: 'Sewa Bus Pariwisata SHD & Medium Bus Medan | Hiace Medan',
      metaDesc: 'Sewa Medium Bus 31 seat & Big Bus SHD 45 seat di Medan dengan air suspension, karaoke audio, dan invoice resmi perusahaan. Diskon grup hingga 15%.',
      facts: [
        { label: 'Pilihan Kapasitas', value: '19, 31 & 45 kursi' },
        { label: 'Tarif Harian Mulai', value: 'Rp 1.600.000 / hari' },
        { label: 'Kupon Korporat', value: 'CORP15 (Diskon s/d 15%)' },
      ],
      unitIds: [5, 4, 3],
      highlights: [
        'Big Bus Super High Deck (SHD) dengan suspensi udara, TV LED ganda, dan karaoke audio.',
        'Mendukung penawaran resmi & invoice perusahaan untuk instansi, kampus, dan korporasi.',
        'Siap koordinasi konvoi multi-unit untuk rombongan 50 hingga 300+ peserta.',
      ],
      faqs: [
        {
          q: 'Apakah Big Bus SHD bisa masuk ke Berastagi dan Parapat?',
          a: 'Bisa, jalur utama Medan–Berastagi dan Medan–Parapat dapat dilalui Big Bus SHD. Untuk jalan desa di Pulau Samosir disarankan Medium Bus atau Hiace.',
        },
        {
          q: 'Apakah tersedia faktur/invoice resmi untuk acara perusahaan?',
          a: 'Ya, kami menyediakan surat penawaran dan invoice resmi untuk kebutuhan gathering perusahaan, instansi, dan study tour.',
        },
        {
          q: 'Bagaimana cara mendapat diskon grup CORP15 hingga 15%?',
          a: 'Gunakan kode CORP15 saat pemesanan 2+ unit Hiace atau sewa Big Bus SHD melalui panel booking maupun WhatsApp admin.',
        },
      ],
      waPrefill: 'Halo Hiace Medan, saya ingin tanya sewa Bus Pariwisata / Rombongan di Medan (Promo CORP15).',
    },
  },
};

export function getRouteLanding(slug: string, lang: Lang): RouteLandingData | null {
  if (slug in DATA[lang]) {
    return DATA[lang][slug as RouteSlug];
  }
  return null;
}
