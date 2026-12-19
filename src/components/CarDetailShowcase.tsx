import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Check, X, MapPin, ShieldCheck, CalendarDays, Users, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Lang } from '../data/i18n';
import type { FleetItem } from '../data/fleet';

export type { FleetItem };

export interface BookingDetails {
  pkg: 'driver' | 'allin';
  days: number;
  route: string;
  pax: number;
  date: string;
  notes: string;
  promoCode?: string;
  totalStr: string;
}

interface GalleryView {
  label: string;
  img: string;
  imgClass: string;
  caption: string;
}

interface Props {
  lang: Lang;
  unit: FleetItem;
  checkinText: string;
  checkoutText: string;
  initialDays?: number;
  initialDateIso?: string;
  initialPromoCode?: string | null;
  paxCount: number;
  onClose: () => void;
  onBookWa: (unit: FleetItem, details: BookingDetails) => void;
}

function buildCarGallery(unit: FleetItem, lang: Lang): GalleryView[] {
  const isEn = lang === 'en';
  const interiorImg =
    unit.group === 'Hiace' || unit.group === 'Mobil Premium'
      ? '/assets/card-hiace-lux.webp'
      : unit.img;

  const altExterior =
    unit.group === 'Hiace'
      ? '/assets/hero-hiace.webp'
      : unit.group === 'Bus Gedek'
        ? '/assets/hero-bus.webp'
        : unit.img;

  return [
    {
      label: isEn ? 'Main Exterior' : 'Eksterior Utama',
      img: unit.img,
      imgClass: 'object-center',
      caption: isEn
        ? `Main view of ${unit.name}, ready for VIP charter across Medan & North Sumatra.`
        : `Tampilan utama ${unit.name} siap jalan untuk layanan VIP Medan & Sumatera Utara.`,
    },
    {
      label: isEn ? 'Cabin Interior' : 'Interior & Kabin',
      img: interiorImg,
      imgClass: 'object-center scale-105',
      caption: isEn
        ? `${unit.cabin} configuration with generous legroom and full cabin climate control.`
        : `Konfigurasi ${unit.cabin} dengan ruang kaki lega dan pendingin kabin merata.`,
    },
    {
      label: isEn ? 'On The Road' : 'Sudut Perjalanan',
      img: altExterior,
      imgClass: 'object-center',
      caption: isEn
        ? `Smooth performance for Medan city, Kualanamu Airport, Berastagi, and Lake Toba.`
        : `Performa stabil di rute kota Medan, Bandara Kualanamu, Berastagi hingga Danau Toba.`,
    },
    {
      label: isEn ? 'Comfort Details' : 'Detail Kenyamanan',
      img: unit.img,
      imgClass: 'object-bottom scale-110',
      caption: isEn
        ? `Equipped with comfortable suspension, cabin entertainment, and 24/7 professional driver.`
        : `Dilengkapi suspensi nyaman, sistem hiburan kabin, dan sopir profesional 24 jam.`,
    },
  ];
}

export default function CarDetailShowcase({
  lang,
  unit,
  checkinText,
  checkoutText,
  initialDays = 2,
  initialDateIso = '2026-12-22',
  initialPromoCode = null,
  paxCount,
  onClose,
  onBookWa,
}: Props) {
  const isEn = lang === 'en';
  const gallery = buildCarGallery(unit, lang);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hotPin, setHotPin] = useState<number | null>(null);
  const [openStep, setOpenStep] = useState<number | null>(null);
  const [pkgType, setPkgType] = useState<'driver' | 'allin'>('driver');
  const [days, setDays] = useState(() => (initialPromoCode === 'TOBA10' ? Math.max(3, initialDays) : initialDays));
  const [pax, setPax] = useState(() => Math.min(unit.maxPax, Math.max(1, paxCount || 4)));
  const [pickupDate, setPickupDate] = useState(initialDateIso);
  const [notes, setNotes] = useState('');
  const [routeOption, setRouteOption] = useState<'Dalam Kota' | 'Bandara KNO' | 'Berastagi' | 'Danau Toba'>(() =>
    initialPromoCode === 'TOBA10' ? 'Danau Toba' : initialPromoCode === 'KNO750' ? 'Bandara KNO' : 'Dalam Kota',
  );
  const [promoInput, setPromoInput] = useState(initialPromoCode || '');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(initialPromoCode ? initialPromoCode.toUpperCase() : null);
  const [sweepKey, setSweepKey] = useState(0);

  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; startT: number; locked: 'h' | 'v' | null }>({
    active: false,
    startX: 0,
    startY: 0,
    startT: 0,
    locked: null,
  });
  const wheelLockRef = useRef(false);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const view = gallery[index];
  const prevView = gallery[(index - 1 + gallery.length) % gallery.length];
  const nextView = gallery[(index + 1) % gallery.length];

  const switchTo = (nextIdx: number) => {
    const normalized = ((nextIdx % gallery.length) + gallery.length) % gallery.length;
    setIndex(normalized);
    setHotPin(null);
    setSweepKey((k) => k + 1);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => switchTo(index + 1), 5000);
    return () => clearInterval(t);
  }, [playing, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        switchTo(index + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        switchTo(index - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, startT: performance.now(), locked: null };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.locked) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        d.locked = 'h';
        setIsDragging(true);
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 10) {
        d.locked = 'v';
        d.active = false;
        return;
      }
    }
    if (d.locked === 'h') setDragX(dx);
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dt = Math.max(16, performance.now() - d.startT);
    const vx = dx / dt;
    if (d.locked === 'h') {
      if (dx < -45 || vx < -0.35) {
        setPlaying(false);
        switchTo(index + 1);
      } else if (dx > 45 || vx > 0.35) {
        setPlaying(false);
        switchTo(index - 1);
      }
    }
    dragRef.current = { active: false, startX: 0, startY: 0, startT: 0, locked: null };
    setIsDragging(false);
    setDragX(0);
  };

  const onWheel = (e: React.WheelEvent) => {
    if (wheelLockRef.current) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 28) {
      wheelLockRef.current = true;
      setPlaying(false);
      switchTo(e.deltaX > 0 ? index + 1 : index - 1);
      setTimeout(() => { wheelLockRef.current = false; }, 450);
    }
  };

  const routeMultMap = {
    'Dalam Kota': 1,
    'Bandara KNO': 0.85,
    'Berastagi': 1.15,
    'Danau Toba': 1.25,
  };
  const routeLabels: Record<typeof routeOption, string> = {
    'Dalam Kota': isEn ? 'Medan City' : 'Dalam Kota Medan',
    'Bandara KNO': isEn ? 'Kualanamu (KNO)' : 'Bandara Kualanamu',
    'Berastagi': 'Berastagi',
    'Danau Toba': isEn ? 'Lake Toba' : 'Danau Toba',
  };
  const routeMult = routeMultMap[routeOption];
  const baseTripNum = Math.round(unit.priceNum * routeMult * days);
  const allInExtra = pkgType === 'allin' ? 450000 * days : 0;
  const rawTotalNum = baseTripNum + allInExtra;

  let discountNum = 0;
  let validPromo: string | null = null;
  let promoHint: string | null = null;
  if (appliedPromo === 'TOBA10') {
    if (days >= 3) {
      discountNum = Math.round(rawTotalNum * 0.1);
      validPromo = 'TOBA10';
    } else {
      promoHint = isEn ? 'TOBA10 requires min. 3 days' : 'Kupon TOBA10 minimal 3 hari sewa';
    }
  } else if (appliedPromo === 'KNO750') {
    if (routeOption === 'Bandara KNO' && days === 1) {
      discountNum = Math.max(0, rawTotalNum - 750000);
      validPromo = 'KNO750';
    } else {
      promoHint = isEn ? 'KNO750 applies to 1-day Kualanamu route' : 'KNO750 khusus rute Bandara KNO (1 hari)';
    }
  } else if (appliedPromo === 'CORP15') {
    discountNum = Math.round(rawTotalNum * 0.15);
    validPromo = 'CORP15';
  } else if (appliedPromo) {
    promoHint = isEn ? 'Unknown code. Try TOBA10, KNO750, or CORP15' : 'Kode tidak dikenal. Coba TOBA10, KNO750, atau CORP15';
  }

  const totalNum = Math.max(0, rawTotalNum - discountNum);
  const baseTripStr = 'Rp ' + baseTripNum.toLocaleString('id-ID');
  const allInExtraStr = 'Rp ' + allInExtra.toLocaleString('id-ID');
  const rawTotalStr = 'Rp ' + rawTotalNum.toLocaleString('id-ID');
  const discountStr = 'Rp ' + discountNum.toLocaleString('id-ID');
  const totalStr = 'Rp ' + totalNum.toLocaleString('id-ID');

  const pins = [
    { n: 1, label: `${unit.seats} · ${routeLabels[routeOption]}`, left: '26%', top: '34%' },
    { n: 2, label: pkgType === 'allin' ? (isEn ? 'All-In Fuel & Tolls' : 'All-In BBM & Tol') : (isEn ? 'Vehicle + VIP Driver' : 'Unit + Sopir VIP'), left: '54%', top: '52%' },
    { n: 3, label: `${days} ${isEn ? 'Days' : 'Hari'} · ${pax} ${isEn ? 'Guests' : 'Org'}`, left: '76%', top: '66%' },
  ];

  const handlePinClick = (pinN: number) => {
    setHotPin(pinN);
    setOpenStep(pinN);
    setPlaying(false);
    const stepEl = stepRefs.current[pinN - 1];
    if (stepEl) {
      stepEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      className="fixed inset-0 z-[1100] bg-[#fffcf9] flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_430px] overflow-y-auto lg:overflow-hidden"
      aria-label={`Detail armada ${unit.name}`}
    >
      {/* Left Stage (Gallery of the clicked car) */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={onWheel}
        style={{ touchAction: 'pan-y' }}
        className={`relative bg-gradient-to-b from-[#f7d9c6] via-[#fbe7da] to-[#f7d9c6] flex flex-col justify-between overflow-hidden min-h-[52svh] lg:min-h-full pb-8 lg:pb-0 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Top Stage Bar */}
        <div className="flex items-center justify-between px-4 sm:px-10 pt-4 sm:pt-7 z-20">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 backdrop-blur-md text-[12px] sm:text-[12.5px] font-semibold text-[#1d1a1c] shadow-sm hover:bg-white transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Back' : 'Kembali'}</span>
          </button>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5c5156] tabular-nums">
              0{index + 1} / 0{gallery.length} · {view.label}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-[#1d1a1c] hover:rotate-90 transition-transform duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Ring Carousel Stage */}
        <div className="relative flex-1 flex items-center justify-center px-4 sm:px-12 py-3 sm:py-4">
          <div key={sweepKey} className="absolute inset-0 overflow-hidden pointer-events-none z-20 mix-blend-soft-light">
            <div
              className="rw-sweep-band absolute -top-[20%] -bottom-[20%] w-[42%]"
              style={{
                background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.3) 42%, rgba(255,255,255,.65) 50%, rgba(255,255,255,.3) 58%, transparent)',
              }}
            />
          </div>

          {/* Left Blurred Angle */}
          <button
            type="button"
            onClick={() => switchTo(index - 1)}
            aria-label={prevView.label}
            className="hidden md:block absolute left-[-4%] w-[26%] aspect-[4/3] rounded-[16px] overflow-hidden opacity-60 scale-[0.82] blur-[2.5px] hover:opacity-85 hover:blur-[1px] transition-all duration-500 cursor-pointer"
          >
            <img src={prevView.img} alt={prevView.label} width={800} height={550} loading="lazy" className={`w-full h-full object-cover ${prevView.imgClass}`} draggable={false} />
          </button>

          {/* Center Hero View of Clicked Car */}
          <div
            className={`relative z-10 w-full max-w-[540px] ${isDragging ? '' : 'transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]'}`}
            style={{ transform: `translate3d(${dragX * 0.45}px, 0, 0) rotate(${dragX * 0.012}deg)` }}
          >
            <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden shadow-[0_24px_54px_-16px_rgba(42,20,36,0.38)] bg-[#231e20]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={`${unit.id}-${index}-${view.img}`}
                  src={view.img}
                  alt={`${unit.name} — ${view.label}`}
                  width={800}
                  height={550}
                  draggable={false}
                  initial={{ opacity: 0.35, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full h-full object-cover ${view.imgClass}`}
                />
              </AnimatePresence>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(180deg, rgba(29,26,28,.08) 0%, rgba(29,26,28,0) 45%, rgba(29,26,28,.35) 100%)' }}
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10.5px] sm:text-[11px] font-bold text-[#1d1a1c]">
                {unit.category} · {view.label}
              </span>

              {hotPin !== null && (
                <div className="sm:hidden absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#1d1a1c]/85 backdrop-blur-md text-white text-[10.5px] font-semibold">
                  {pins.find((p) => p.n === hotPin)?.label}
                </div>
              )}

              {pins.map((pin) => {
                const isHot = hotPin === pin.n;
                return (
                  <motion.button
                    key={`${index}-${pin.n}`}
                    type="button"
                    onClick={() => handlePinClick(pin.n)}
                    aria-label={`${pin.n}: ${pin.label}`}
                    style={{ left: pin.left, top: pin.top }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', bounce: 0.38, visualDuration: 0.36, delay: 0.08 + pin.n * 0.06 }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center cursor-pointer z-20"
                  >
                    <span
                      className={`rw-pin-halo relative w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold tabular-nums transition-transform duration-300 ${
                        isHot
                          ? 'bg-[#f39419] text-white scale-125 shadow-[0_0_0_6px_rgba(243,148,25,0.28)]'
                          : 'bg-white/90 backdrop-blur-md text-[#1d1a1c] group-hover:scale-125 group-hover:bg-[#f39419] group-hover:text-white'
                      }`}
                    >
                      {pin.n}
                    </span>
                    <span
                      className={`hidden sm:block absolute left-[calc(100%-4px)] top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md text-[11px] font-medium text-[#1d1a1c] shadow-lg transition-all duration-300 pointer-events-none ${
                        isHot ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                    >
                      {pin.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div
              className="mx-auto w-[84%] h-5 sm:h-6 -mt-2 blur-[3px] pointer-events-none"
              style={{ background: 'radial-gradient(closest-side, rgba(29,26,28,0.28), rgba(29,26,28,0.08) 55%, transparent)' }}
            />
          </div>

          {/* Right Blurred Angle */}
          <button
            type="button"
            onClick={() => switchTo(index + 1)}
            aria-label={nextView.label}
            className="hidden md:block absolute right-[-4%] w-[26%] aspect-[4/3] rounded-[16px] overflow-hidden opacity-60 scale-[0.82] blur-[2.5px] hover:opacity-85 hover:blur-[1px] transition-all duration-500 cursor-pointer"
          >
            <img src={nextView.img} alt={nextView.label} width={800} height={550} loading="lazy" className={`w-full h-full object-cover ${nextView.imgClass}`} draggable={false} />
          </button>
        </div>

        {/* Title & 01–04 Gallery Controls */}
        <div className="px-4 sm:px-10 pb-2 sm:pb-6 z-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 mb-3 sm:mb-4">
            <div>
              <h1 className="font-serif-display text-[24px] sm:text-[40px] leading-[1.06] text-[#1d1a1c]">
                {unit.name}
              </h1>
              <p className="text-[12px] sm:text-[13px] text-[#5c5156] mt-1 max-w-[56ch] line-clamp-2 sm:line-clamp-none">
                {view.caption}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-[11.5px] font-semibold text-[#8C431C]">
                <a
                  href={`${isEn ? '' : '/id'}/${unit.id >= 6 ? 'medan-car-rental' : unit.id >= 3 ? 'charter-bus-medan' : 'medan-to-lake-toba-hiace'}`}
                  className="hover:underline"
                >
                  {unit.id >= 6
                    ? (isEn ? 'Medan Car Rental' : 'Rental Mobil Medan')
                    : unit.id >= 3
                    ? (isEn ? 'Charter Bus Medan' : 'Sewa Bus Pariwisata Medan')
                    : (isEn ? 'Medan to Lake Toba Hiace' : 'Sewa Hiace Medan ke Danau Toba')}
                </a>
                <span className="text-black/25">&middot;</span>
                <a
                  href={`${isEn ? '' : '/id'}/kualanamu-airport-transfer`}
                  className="hover:underline"
                >
                  {isEn ? 'Kualanamu Airport Transfer' : 'Antar Jemput Bandara Kualanamu'}
                </a>
              </div>
            </div>
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#5c5156] hidden sm:inline">
              {isEn ? 'Swipe or tap pins 1–3' : 'Geser atau ketuk titik 1–3'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <button
              type="button"
              onClick={() => switchTo(index - 1)}
              aria-label="Foto sebelumnya"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/60 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 flex items-center gap-1.5 min-w-0">
              {gallery.map((g, i) => {
                const isAct = i === index;
                return (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => switchTo(i)}
                    aria-current={isAct ? 'true' : 'false'}
                    className={`flex flex-col gap-1.5 text-left transition-all duration-500 cursor-pointer ${
                      isAct ? 'flex-[0_0_190px] text-[#1d1a1c]' : 'flex-[0_1_48px] text-[#76606f] hover:text-[#1d1a1c]'
                    }`}
                  >
                    <div className="w-full h-[2px] bg-[#1d1a1c]/15 overflow-hidden">
                      <div
                        className={`h-full transition-transform duration-700 origin-left ${
                          isAct ? 'bg-[#f39419] scale-x-100' : i < index ? 'bg-[#1d1a1c]/35 scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                    <span className="text-[10px] tracking-[0.12em] tabular-nums truncate">
                      0{i + 1}
                      {isAct && <span className="ml-2 font-semibold">{g.label}</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              aria-label={playing ? 'Pause autoplay' : 'Play autoplay'}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/60 transition cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => switchTo(index + 1)}
              aria-label="Foto berikutnya"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/60 transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex sm:hidden items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => switchTo(index - 1)}
              aria-label="Foto sebelumnya"
              className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex-1 h-[2.5px] bg-[#1d1a1c]/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#f39419] transition-all duration-500"
                style={{ width: `${((index + 1) / gallery.length) * 100}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => switchTo(index + 1)}
              aria-label="Foto berikutnya"
              className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right-Hand Panel: Calm Editorial 3-Step Rental Configurator */}
      <aside className="relative z-30 -mt-5 lg:mt-0 rounded-t-[26px] lg:rounded-none bg-[#fffcf9] lg:border-l border-[#e6c7b4] flex flex-col justify-between shadow-[0_-16px_40px_rgba(42,20,36,0.12)] lg:shadow-none">
        <div className="p-5 sm:p-7 flex-1 lg:overflow-y-auto">
          {/* Panel Header */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#e6c7b4]">
            <div>
              <h2 className="font-serif-display text-[20px] sm:text-[22px] text-[#1d1a1c] leading-tight">
                {isEn ? 'Configure Rental' : 'Atur Pesanan Sewa'}
              </h2>
              <p className="text-[11px] text-[#8a7f83] mt-0.5">
                {isEn ? 'Tap any step to customize' : 'Ketuk langkah di bawah untuk ubah'}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#f7d9c6]/80 px-3 py-1 text-[11px] font-semibold text-[#1d1a1c]">
              {unit.seats}
            </span>
          </div>

          {/* Clean Hairline Accordion Steps */}
          <div className="divide-y divide-[#e6c7b4]">
            {/* Step 1: Destination / Route */}
            <div
              ref={(el) => { stepRefs.current[0] = el; }}
              onMouseEnter={() => setHotPin(1)}
              onMouseLeave={() => setHotPin(null)}
              className={`py-4 transition-colors ${hotPin === 1 ? 'bg-[#fdf0e7]/50 -mx-3 px-3 rounded-xl' : ''}`}
            >
              <button
                type="button"
                onClick={() => setOpenStep(openStep === 1 ? null : 1)}
                className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#f7d9c6]/70 text-[#1d1a1c] text-[11px] font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a7f83] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#f39419]" />
                      {isEn ? 'Destination / Route' : 'Tujuan / Rute'}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#1d1a1c] truncate mt-0.5">
                      {routeLabels[routeOption]}
                    </div>
                  </div>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold border transition ${openStep === 1 ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#1d1a1c] border-[#e6c7b4]'}`}>
                  {openStep === 1 ? (isEn ? 'Done' : 'Selesai') : (isEn ? 'Change' : 'Ubah')}
                </span>
              </button>

              {openStep === 1 && (
                <div className="mt-3 pt-3 border-t border-dashed border-[#e6c7b4] grid grid-cols-2 gap-2">
                  {(['Dalam Kota', 'Bandara KNO', 'Berastagi', 'Danau Toba'] as const).map((r) => {
                    const active = routeOption === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRouteOption(r);
                          setOpenStep(null);
                        }}
                        className={`px-3 py-2 rounded-xl text-[12px] font-semibold border text-left transition cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]'
                            : 'bg-white text-[#1d1a1c] border-[#e6c7b4] hover:border-[#1d1a1c]'
                        }`}
                      >
                        <span className="truncate">{routeLabels[r]}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0 text-[#f39419]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Step 2: Service Package */}
            <div
              ref={(el) => { stepRefs.current[1] = el; }}
              onMouseEnter={() => setHotPin(2)}
              onMouseLeave={() => setHotPin(null)}
              className={`py-4 transition-colors ${hotPin === 2 ? 'bg-[#fdf0e7]/50 -mx-3 px-3 rounded-xl' : ''}`}
            >
              <button
                type="button"
                onClick={() => setOpenStep(openStep === 2 ? null : 2)}
                className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#f7d9c6]/70 text-[#1d1a1c] text-[11px] font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a7f83] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#f39419]" />
                      {isEn ? 'Service Package' : 'Paket Layanan'}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#1d1a1c] truncate mt-0.5">
                      {pkgType === 'allin'
                        ? (isEn ? 'All-In (Fuel & Tolls Included)' : 'All-In (Termasuk BBM & Tol)')
                        : (isEn ? 'Unit + Pro Driver' : 'Unit + Sopir VIP')}
                    </div>
                  </div>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold border transition ${openStep === 2 ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#1d1a1c] border-[#e6c7b4]'}`}>
                  {openStep === 2 ? (isEn ? 'Done' : 'Selesai') : (isEn ? 'Change' : 'Ubah')}
                </span>
              </button>

              {openStep === 2 && (
                <div className="mt-3 pt-3 border-t border-dashed border-[#e6c7b4] space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPkgType('driver');
                      setOpenStep(null);
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                      pkgType === 'driver'
                        ? 'border-[#1d1a1c] bg-[#1d1a1c] text-white'
                        : 'border-[#e6c7b4] bg-white text-[#1d1a1c] hover:border-[#1d1a1c]'
                    }`}
                  >
                    <div>
                      <div className="text-[12px] font-bold">{isEn ? 'Unit + Pro Driver' : 'Unit + Sopir VIP'}</div>
                      <div className={`text-[10.5px] ${pkgType === 'driver' ? 'text-white/75' : 'text-[#5c5156]'}`}>
                        {isEn ? 'Fuel, tolls & parking paid as used' : 'BBM, tol & parkir sesuai pemakaian'}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold shrink-0">{isEn ? 'Base' : 'Standar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPkgType('allin');
                      setOpenStep(null);
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                      pkgType === 'allin'
                        ? 'border-[#1d1a1c] bg-[#1d1a1c] text-white'
                        : 'border-[#e6c7b4] bg-white text-[#1d1a1c] hover:border-[#1d1a1c]'
                    }`}
                  >
                    <div>
                      <div className="text-[12px] font-bold">{isEn ? 'All-In Worry-Free' : 'Paket All-In (BBM & Tol)'}</div>
                      <div className={`text-[10.5px] ${pkgType === 'allin' ? 'text-white/75' : 'text-[#5c5156]'}`}>
                        {isEn ? 'Includes fuel, tolls & driver meals' : 'Termasuk BBM, tol & makan sopir'}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold shrink-0 text-[#f39419]">+Rp 450k/{isEn ? 'day' : 'hr'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Step 3: Schedule, Duration, Passengers & Notes */}
            <div
              ref={(el) => { stepRefs.current[2] = el; }}
              onMouseEnter={() => setHotPin(3)}
              onMouseLeave={() => setHotPin(null)}
              className={`py-4 transition-colors ${hotPin === 3 ? 'bg-[#fdf0e7]/50 -mx-3 px-3 rounded-xl' : ''}`}
            >
              <button
                type="button"
                onClick={() => setOpenStep(openStep === 3 ? null : 3)}
                className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#f7d9c6]/70 text-[#1d1a1c] text-[11px] font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a7f83] flex items-center gap-1">
                      <CalendarDays className="w-3 h-3 text-[#f39419]" />
                      {isEn ? 'Date, Duration & Guests' : 'Jadwal, Durasi & Penumpang'}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#1d1a1c] truncate mt-0.5">
                      {pickupDate} · {days} {isEn ? 'Days' : 'Hari'} · {pax} {isEn ? 'Pax' : 'Org'}
                    </div>
                  </div>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold border transition ${openStep === 3 ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#1d1a1c] border-[#e6c7b4]'}`}>
                  {openStep === 3 ? (isEn ? 'Done' : 'Selesai') : (isEn ? 'Change' : 'Ubah')}
                </span>
              </button>

              {openStep === 3 && (
                <div className="mt-3 pt-3 border-t border-dashed border-[#e6c7b4] space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5c5156] mb-1">
                        {isEn ? 'Pickup Date' : 'Tanggal Jemput'}
                      </label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full h-9 px-2.5 rounded-xl border border-[#e6c7b4] bg-white text-[12px] font-medium text-[#1d1a1c]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5c5156] mb-1">
                        {isEn ? 'Passengers' : 'Penumpang'}
                      </label>
                      <div className="h-9 px-2 rounded-xl border border-[#e6c7b4] bg-white flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setPax((p) => Math.max(1, p - 1))}
                          className="w-6 h-6 rounded-full hover:bg-[#f7d9c6] text-sm font-bold cursor-pointer"
                        >
                          &minus;
                        </button>
                        <span className="inline-flex items-center gap-1 text-[12px] font-semibold tabular-nums">
                          <Users className="w-3 h-3 text-[#5c5156]" />
                          {pax}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPax((p) => Math.min(unit.maxPax, p + 1))}
                          className="w-6 h-6 rounded-full hover:bg-[#f7d9c6] text-sm font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#5c5156]">
                      {isEn ? 'Rental Duration' : 'Durasi Sewa'}
                    </span>
                    <div className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setDays((d) => Math.max(1, d - 1))}
                        className="w-7 h-7 rounded-full border border-[#e6c7b4] bg-white hover:bg-[#1d1a1c] hover:text-white font-bold cursor-pointer"
                      >
                        &minus;
                      </button>
                      <strong className="text-[12.5px] tabular-nums min-w-[48px] text-center">
                        {days} {isEn ? 'Days' : 'Hari'}
                      </strong>
                      <button
                        type="button"
                        onClick={() => setDays((d) => Math.min(14, d + 1))}
                        className="w-7 h-7 rounded-full border border-[#e6c7b4] bg-white hover:bg-[#1d1a1c] hover:text-white font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={isEn ? 'Optional note: Flight no., Hotel, baby seat...' : 'Catatan opsional: No. Flight, Hotel, baby seat...'}
                    className="w-full h-9 px-3 rounded-xl border border-[#e6c7b4] bg-white text-[12px] text-[#1d1a1c] placeholder:text-[#8a7f83]"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mt-2 text-[11px] text-[#8a7f83] leading-relaxed">
            {isEn
              ? `Synced from your search (${checkinText} – ${checkoutText}).`
              : `Tersinkron dengan pencarian (${checkinText} – ${checkoutText}).`}
          </div>
        </div>

        {/* Transparent Price Breakdown & Booking Footer (Always Visible) */}
        <div className="px-5 pt-3.5 pb-[calc(18px+env(safe-area-inset-bottom))] sm:px-7 sm:pb-6 border-t border-[#e6c7b4] bg-white">
          {/* Promo Code Input */}
          <div className="mb-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                placeholder={isEn ? 'Promo code (e.g. TOBA10)' : 'Kode promo (misal: TOBA10)'}
                className="flex-1 h-9 px-3 rounded-xl border border-[#e6c7b4] bg-[#faf9f6] text-[12px] font-semibold uppercase tracking-wider text-[#1d1a1c] placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-[#8a7f83]"
              />
              {appliedPromo ? (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedPromo(null);
                    setPromoInput('');
                  }}
                  className="h-9 px-3 rounded-xl border border-black/15 text-[11.5px] font-semibold text-[#5c5156] hover:bg-black/5 cursor-pointer"
                >
                  {isEn ? 'Clear' : 'Hapus'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAppliedPromo(promoInput.trim().toUpperCase() || null)}
                  className="h-9 px-3.5 rounded-xl bg-[#1d1a1c] text-white text-[11.5px] font-semibold hover:bg-[#f39419] transition cursor-pointer"
                >
                  {isEn ? 'Apply' : 'Pakai'}
                </button>
              )}
            </div>
            {validPromo && (
              <div className="mt-1.5 text-[11px] font-semibold text-[#25a25a]">
                ✓ {isEn ? `Coupon ${validPromo} applied (-${discountStr})` : `Kupon ${validPromo} aktif (Hemat ${discountStr})`}
              </div>
            )}
            {promoHint && (
              <div className="mt-1.5 text-[11px] font-medium text-[#8C431C]">
                {promoHint}
              </div>
            )}
          </div>

          <div className="flex items-end justify-between gap-3 mb-3.5">
            <div>
              <div className="text-[12.5px] font-bold text-[#1d1a1c]">
                {isEn ? `Estimated Total (${days} Days)` : `Estimasi Total (${days} Hari)`}
              </div>
              <div className="text-[11px] text-[#8a7f83]">
                {routeLabels[routeOption]} · {pkgType === 'allin' ? (isEn ? 'All-In' : 'All-In BBM & Tol') : (isEn ? 'Unit + Driver' : 'Unit + Sopir')}
              </div>
              {pkgType === 'allin' && (
                <div className="text-[10.5px] text-[#8C431C]">
                  {baseTripStr} + {allInExtraStr} All-In
                </div>
              )}
            </div>
            <div className="text-right">
              {discountNum > 0 ? (
                <div className="text-[11px] line-through text-[#8a7f83]">{rawTotalStr}</div>
              ) : (
                <div className="text-[10.5px] text-[#8a7f83]">{unit.price}{isEn ? '/day' : '/hr'}</div>
              )}
              <div className="font-serif-display text-[22px] sm:text-[24px] text-[#1d1a1c] leading-none">{totalStr}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onBookWa(unit, {
                pkg: pkgType,
                days,
                route: routeLabels[routeOption],
                pax,
                date: pickupDate || checkinText,
                notes: notes.trim(),
                promoCode: validPromo || undefined,
                totalStr,
              })
            }
            className="w-full h-12 sm:h-[52px] rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white text-[13.5px] font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isEn ? 'Book via WhatsApp' : 'Booking via WhatsApp'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="mt-2 text-center text-[10.5px] text-[#8a7f83]">
            +62 822-7750-8804 · {isEn ? '24/7 Fast Confirmation' : 'Konfirmasi Cepat 24 Jam'}
          </div>
        </div>
      </aside>
    </section>
  );
}
