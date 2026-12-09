import type { Lang } from './i18n';
import fleetCatalog from './fleet-catalog.json';

export interface FleetCatalogRecord {
  id: number;
  slug: string;
  group: 'Hiace' | 'Mini Bus' | 'Bus Gedek' | 'Mobil Premium';
  category: string;
  name: string;
  seatsEn: string;
  seatsId: string;
  maxPax: number;
  areaEn: string;
  areaId: string;
  price: string;
  priceNum: number;
  cabinEn: string;
  cabinId: string;
  img: string;
  descEn: string;
  descId: string;
}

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

export function getFleetCatalog(): FleetCatalogRecord[] {
  return fleetCatalog as FleetCatalogRecord[];
}

export function getFleet(lang: Lang): FleetItem[] {
  const isEn = lang === 'en';
  return getFleetCatalog().map((item) => ({
    id: item.id,
    slug: item.slug,
    group: item.group,
    category: item.category,
    name: item.name,
    seats: isEn ? item.seatsEn : item.seatsId,
    maxPax: item.maxPax,
    area: isEn ? item.areaEn : item.areaId,
    price: item.price,
    priceNum: item.priceNum,
    cabin: isEn ? item.cabinEn : item.cabinId,
    img: item.img,
    desc: isEn ? item.descEn : item.descId,
  }));
}
