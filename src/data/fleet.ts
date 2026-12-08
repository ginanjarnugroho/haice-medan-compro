import type { Lang } from './i18n';

export interface FleetItem {
  id: number;
  slug: string;
  group: 'Hiace' | 'Mini Bus' | 'Bus Gedek' | 'Mobil Premium';
  category: string;
  name: string;
  seats: string;
  maxPax: number;
  area: string;
  price: string;
  priceNum: number;
  cabin: string;
  img: string;
  desc: string;
}

export function getFleet(lang: Lang): FleetItem[] {
  const isEn = lang === 'en';
  return [
    {
      id: 0,
      slug: 'hiace-premio-luxury',
      group: 'Hiace',
      category: 'Hiace VIP',
      name: 'Hiace Premio Luxury',
      seats: isEn ? '9 Captain Seats' : '9 Captain Seat',
      maxPax: 9,
      area: isEn ? 'VIP 9 Seats · Medan & Toba' : 'VIP 9 Seat · Medan & Toba',
      price: 'Rp 1.850.000',
      priceNum: 1850000,
      cabin: isEn ? 'Leather Captain Seat + Legrest' : 'Captain Seat + Legrest',
      img: '/assets/card-hiace-lux.webp',
      desc: isEn
        ? 'Toyota Hiace Premio Luxury with 9 leather captain seats, electric legrests, warm ambient lighting, and whisper-quiet cabin for Lake Toba & Berastagi.'
        : 'Toyota Hiace Premio Luxury dengan konfigurasi 9 captain seat kulit premium, legrest elektrik, ambient lighting hangat, serta kabin senyap untuk perjalanan bisnis maupun liburan keluarga ke Danau Toba & Berastagi.',
    },
    {
      id: 1,
      slug: 'hiace-commuter-executive',
      group: 'Hiace',
      category: 'Hiace Commuter',
      name: 'Hiace Commuter Executive',
      seats: isEn ? '14 Seats' : '14 Kursi',
      maxPax: 14,
      area: isEn ? '14 Seats · Medan & North Sumatra' : '14 Seat · Medan & Sumut',
      price: 'Rp 1.350.000',
      priceNum: 1350000,
      cabin: isEn ? 'Reclining + Dual Blower AC' : 'Reclining + Double Blower',
      img: '/assets/card-hiace-commuter.webp',
      desc: isEn
        ? 'Toyota Hiace Commuter Executive for 14 passengers with comfortable suspension, dual-blower AC, USB ports per row, and spacious luggage.'
        : 'Toyota Hiace Commuter Executive berkapasitas 14 penumpang dengan suspensi nyaman, AC double blower merata, port USB di tiap baris, dan bagasi luas.',
    },
    {
      id: 2,
      slug: 'hiace-premio-standard',
      group: 'Hiace',
      category: 'Hiace Premio',
      name: 'Hiace Premio Standard',
      seats: isEn ? '12 Seats' : '12 Kursi',
      maxPax: 12,
      area: isEn ? '12 Seats · Kualanamu Airport' : '12 Seat · Bandara Kualanamu',
      price: 'Rp 1.500.000',
      priceNum: 1500000,
      cabin: 'Semi-Bonnet Executive',
      img: '/assets/hero-hiace.webp',
      desc: isEn
        ? 'Latest semi-bonnet Hiace offering smoother ride and lower engine noise—ideal for Kualanamu VIP transfers and Medan city tours.'
        : 'Generasi terbaru Hiace dengan moncong semi-bonnet yang lebih stabil dan senyap. Ideal untuk antar-jemput VIP Bandara Kualanamu dan city tour Medan.',
    },
    {
      id: 3,
      slug: 'isuzu-elf-long-giga',
      group: 'Mini Bus',
      category: 'Mini Bus',
      name: 'Isuzu Elf Long Giga',
      seats: isEn ? '19 Seats' : '19 Kursi',
      maxPax: 19,
      area: isEn ? 'Mini Bus 19 Seats · Medan' : 'Mini Bus 19 Seat · Medan',
      price: 'Rp 1.600.000',
      priceNum: 1600000,
      cabin: 'Reclining + TV LED',
      img: '/assets/card-minibus.webp',
      desc: isEn
        ? '19-seat Isuzu Elf Long Mini Bus with ergonomic reclining seats, LED entertainment, and strong torque for Berastagi & Parapat.'
        : 'Mini Bus Isuzu Elf Long 19 seat dengan kabin lega, reclining seat ergonomis, layar hiburan LED, dan tenaga tangguh untuk rute Berastagi & Parapat.',
    },
    {
      id: 4,
      slug: 'medium-bus-pariwisata',
      group: 'Mini Bus',
      category: 'Mini Bus',
      name: 'Medium Bus Pariwisata',
      seats: isEn ? '31 Seats' : '31 Kursi',
      maxPax: 31,
      area: isEn ? 'Mini Bus 31 Seats · Touring' : 'Mini Bus 31 Seat · Touring',
      price: 'Rp 2.400.000',
      priceNum: 2400000,
      cabin: isEn ? 'Tour Coach + Pass-Through Luggage' : 'Pariwisata + Bagasi Tembus',
      img: '/assets/card-minibus.webp',
      desc: isEn
        ? 'Modern 31-seat tour bus with pass-through luggage bay, karaoke audio, tour guide mic, and soft air suspension.'
        : 'Medium Bus 31 seat berstandar pariwisata modern dengan bagasi tembus, audio karaoke, microphone pemandu wisata, dan suspensi udara lembut.',
    },
    {
      id: 5,
      slug: 'big-bus-shd-luxury',
      group: 'Bus Gedek',
      category: 'Bus Gedek',
      name: 'Big Bus SHD Luxury',
      seats: isEn ? '45 Seats' : '45 Kursi',
      maxPax: 45,
      area: isEn ? 'Big Bus 45 Seats · Sumatra' : 'Bus Gedek 45 Seat · Sumatera',
      price: 'Rp 3.800.000',
      priceNum: 3800000,
      cabin: 'Super High Deck + Air Susp',
      img: '/assets/card-bigbus.webp',
      desc: isEn
        ? '45-seat Super High Deck (SHD) luxury coach with panoramic glass, optional restroom, dual LED TVs, and extra-large luggage.'
        : 'Bus Gedek Super High Deck (SHD) berkapasitas 45 kursi dengan kaca panorama luas, toilet kabin opsional, dispenser, TV LED ganda, dan bagasi ekstra besar.',
    },
    {
      id: 6,
      slug: 'toyota-alphard-transformer',
      group: 'Mobil Premium',
      category: 'Mobil Premium',
      name: 'Toyota Alphard Transformer',
      seats: isEn ? '6 VIP Seats' : '6 Kursi VIP',
      maxPax: 6,
      area: isEn ? 'Luxury MPV · VIP & Wedding' : 'Mobil Premium · VIP & Wedding',
      price: 'Rp 2.900.000',
      priceNum: 2900000,
      cabin: 'Ottoman Pilot Seat + Sunroof',
      img: '/assets/hero-premium.webp',
      desc: isEn
        ? 'Luxury Toyota Alphard MPV with executive Ottoman seats, dual sunroof, and uniformed chauffeur for VIP guests & weddings.'
        : 'MPV mewah Toyota Alphard dengan kursi Ottoman eksekutif, sunroof ganda, dan pengemudi berseragam rapi untuk tamu VVIP & wedding car.',
    },
    {
      id: 7,
      slug: 'mercedes-benz-s-class',
      group: 'Mobil Premium',
      category: 'Mobil Premium',
      name: 'Mercedes-Benz S-Class',
      seats: isEn ? '3 VIP Passengers' : '3 Penumpang VIP',
      maxPax: 3,
      area: isEn ? 'Luxury Sedan · Executive' : 'Mobil Premium · Executive',
      price: 'Rp 4.500.000',
      priceNum: 4500000,
      cabin: isEn ? 'Nappa Leather + Acoustic Cabin' : 'Kulit Nappa + Ultra Kedap',
      img: '/assets/card-luxury-sedan.webp',
      desc: isEn
        ? 'Flagship Mercedes-Benz S-Class sedan with private chauffeur protocol for VIP executives and state guests.'
        : 'Sedan flagship Mercedes-Benz S-Class dengan layanan chauffeur pribadi untuk tamu kehormatan dan acara kenegaraan.',
    },
  ];
}
