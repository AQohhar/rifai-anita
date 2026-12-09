"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type TouchEvent } from "react";

const weddingDate = new Date("2026-12-27T08:00:00+07:00").getTime();
const mapUrl = "https://maps.app.goo.gl/L9G3AuZfgRUU8HW17";
const venueName = "Bale Agung, Dusun Semilir";
const venueAddress = "Jl. Soekarno-Hatta No. 49, Ngemple, Bawen, Kabupaten Semarang, Jawa Tengah 50661";
const verseArabic = "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةًۭ وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍۢ لِّقَوْمٍۢ يَتَفَكَّرُونَ";
const verseTranslation = "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.";

const googleCalendarParams = new URLSearchParams({
  action: "TEMPLATE",
  text: "Akad & Resepsi Pernikahan — Ahmad Rifa'i & Anitalia",
  dates: "20261227T010000Z/20261227T050000Z",
  details: `Akad Nikah: Minggu, 27 Desember 2026 pukul 08.00 WIB hingga selesai.\nResepsi Nikah: Minggu, 27 Desember 2026 pukul 10.00–12.00 WIB.\n\n${venueName}\n${venueAddress}\nPeta lokasi: ${mapUrl}`,
  location: `${venueName}, ${venueAddress}`,
  sf: "true",
  output: "xml",
});
const googleCalendarUrl = `https://calendar.google.com/calendar/render?${googleCalendarParams.toString()}`;

const galleryImages = [
  { src: "/wedding/DSCF0044.jpg", alt: "Potret pasangan dengan dekorasi bunga" },
  { src: "/wedding/DSCF0086.jpg", alt: "Potret berdua di depan dekorasi" },
  { src: "/wedding/DSCF0105.jpg", alt: "Potret pasangan dalam suasana yang hangat" },
  { src: "/wedding/DSCF0110.jpg", alt: "Potret pasangan bersama" },
  { src: "/wedding/DSCF0113.jpg", alt: "Potret berdua dengan dekorasi bunga" },
  { src: "/wedding/DSCF0157.jpg", alt: "Siluet pasangan dalam sorot cahaya" },
  { src: "/wedding/DSCF0184.jpg", alt: "Potret pasangan di depan tirai putih" },
  { src: "/wedding/DSCF0187.jpg", alt: "Potret pasangan dalam busana pernikahan" },
  { src: "/wedding/DSCF0189.jpg", alt: "Potret pasangan dari sisi samping" },
  { src: "/wedding/DSCF0199.jpg", alt: "Potret pasangan di studio" },
  { src: "/wedding/DSCF0213.jpg", alt: "Potret pasangan dalam suasana studio" },
  { src: "/wedding/DSCF0217.jpg", alt: "Potret pasangan dengan buket bunga" },
  { src: "/wedding/DSCF0224.jpg", alt: "Potret pasangan bersama" },
  { src: "/wedding/HMZ01435.JPG", alt: "Potret pasangan di dekat dinding bata" },
  { src: "/wedding/HMZ01478.JPG", alt: "Momen berdua di sebuah meja" },
  { src: "/wedding/HMZ01591.JPG", alt: "Potret pasangan di area interior" },
  { src: "/wedding/HMZ01614.JPG", alt: "Momen kebersamaan di tangga" },
];

type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function getCountdown(now: number): Countdown | null {
  const distance = weddingDate - now;
  if (distance <= 0) return null;
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1_000),
  };
}

function Icon({ name, className = "" }: { name: "pin" | "close" | "previous" | "next" | "spark" | "copy" | "calendar" | "music" | "pause"; className?: string }) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "pin") {
    return <svg {...shared}><path d="M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
  }
  if (name === "close") {
    return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
  if (name === "previous") {
    return <svg {...shared}><path d="m14.5 5-7 7 7 7" /></svg>;
  }
  if (name === "next") {
    return <svg {...shared}><path d="m9.5 5 7 7-7 7" /></svg>;
  }
  if (name === "copy") {
    return <svg {...shared}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>;
  }
  if (name === "calendar") {
    return <svg {...shared}><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" /></svg>;
  }
  if (name === "music") {
    return <svg {...shared}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>;
  }
  if (name === "pause") {
    return <svg {...shared}><path d="M8 5v14M16 5v14" /></svg>;
  }
  return <svg {...shared}><path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8-1.8 5.7-1.8-5.7-5.7-1.8L10.2 9 12 3.5Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></svg>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={elementRef} className={"reveal " + (visible ? "reveal--visible " : "") + className}>{children}</div>;
}

function FlowerMark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" focusable="false" aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="24" cy="11" rx="6.2" ry="9.2" />
        <ellipse cx="24" cy="11" rx="6.2" ry="9.2" transform="rotate(72 24 24)" />
        <ellipse cx="24" cy="11" rx="6.2" ry="9.2" transform="rotate(144 24 24)" />
        <ellipse cx="24" cy="11" rx="6.2" ry="9.2" transform="rotate(216 24 24)" />
        <ellipse cx="24" cy="11" rx="6.2" ry="9.2" transform="rotate(288 24 24)" />
      </g>
      <circle cx="24" cy="24" r="3.2" fill="var(--copper)" />
    </svg>
  );
}

function FloralSprig({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 56 72" fill="none" focusable="false" aria-hidden="true">
      <path d="M7 68C18 57 33 40 49 12" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M23 52C14 52 10 48 9 41C17 42 22 46 25 51Z" fill="currentColor" fillOpacity="0.46" />
      <path d="M34 37C42 36 46 31 47 24C39 25 35 29 33 35Z" fill="currentColor" fillOpacity="0.46" />
      <path d="M43 22C36 20 33 16 34 10C41 12 44 16 45 21Z" fill="currentColor" fillOpacity="0.46" />
      <g fill="currentColor">
        <ellipse cx="49" cy="7" rx="2.7" ry="4.5" />
        <ellipse cx="49" cy="7" rx="2.7" ry="4.5" transform="rotate(72 49 12)" />
        <ellipse cx="49" cy="7" rx="2.7" ry="4.5" transform="rotate(144 49 12)" />
        <ellipse cx="49" cy="7" rx="2.7" ry="4.5" transform="rotate(216 49 12)" />
        <ellipse cx="49" cy="7" rx="2.7" ry="4.5" transform="rotate(288 49 12)" />
      </g>
      <circle cx="49" cy="12" r="1.5" fill="var(--copper)" />
    </svg>
  );
}

function FloralMotion() {
  return (
    <div className="floral-motion" aria-hidden="true">
      <FlowerMark className="floral-motion__blossom floral-motion__blossom--one" />
      <FlowerMark className="floral-motion__blossom floral-motion__blossom--two" />
      <FlowerMark className="floral-motion__blossom floral-motion__blossom--three" />
      <FlowerMark className="floral-motion__blossom floral-motion__blossom--four" />
    </div>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return <p className="section-eyebrow"><span className="eyebrow-rule" aria-hidden="true" />{children}<span className="eyebrow-rule" aria-hidden="true" /></p>;
}

function Cover({ guest, opening, onOpen }: { guest: string; opening: boolean; onOpen: () => void }) {
  return (
    <main className={opening ? "cover cover--leaving" : "cover"} aria-label="Sampul undangan pernikahan">
      <div className="cover-image" aria-hidden="true">
        <Image src="/wedding/HMZ01434.JPG" alt="" fill priority unoptimized sizes="100vw" className="cover-photo" />
      </div>
      <div className="cover-shade" aria-hidden="true" />
      <div className="cover-frame" aria-hidden="true" />
      <header className="cover-topline">
        <span className="cover-mark">A<span className="mark-join">&</span>A</span>
        <span className="cover-topline-copy">UNDANGAN PERNIKAHAN</span>
        <span className="cover-topline-date">27 · 12 · 2026</span>
      </header>
      <div className="cover-copy">
        <p className="cover-kicker">THE WEDDING OF</p>
        <h1 className="cover-title">Ahmad <span className="cover-ampersand">&</span><br />Anitalia</h1>
        <div className="cover-ornament" aria-hidden="true"><span /><Icon name="spark" /><span /></div>
        <p className="cover-date">Minggu, 27 Desember 2026</p>
        <div className="cover-guest">
          <span className="guest-label">Kepada Yth.</span>
          <span className="guest-name">{guest}</span>
        </div>
        <button className="open-invitation" type="button" onClick={onOpen} disabled={opening}>
          <span className="open-invitation-seal" aria-hidden="true"><Icon name="spark" /></span>
          <span>Buka Undangan</span>
        </button>
      </div>
      <p className="cover-side cover-side--left" aria-hidden="true">SEMARANG · JAWA TENGAH</p>
      <p className="cover-side cover-side--right" aria-hidden="true">SEBUAH HARI YANG ISTIMEWA</p>
      <p className="cover-bottom-note">Dengan penuh syukur, kami mengundang Anda</p>
    </main>
  );
}

function CountdownSection() {
  const [remaining, setRemaining] = useState<Countdown | null | undefined>(undefined);

  useEffect(() => {
    const update = () => setRemaining(getCountdown(Date.now()));
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const units: { label: string; value: number | null }[] = [
    { label: "Hari", value: remaining?.days ?? null },
    { label: "Jam", value: remaining?.hours ?? null },
    { label: "Menit", value: remaining?.minutes ?? null },
    { label: "Detik", value: remaining?.seconds ?? null },
  ];

  return (
    <section className="countdown-band" aria-label="Hitung mundur menuju akad nikah">
      <div className="countdown-inner">
        <div className="countdown-intro">
          <p className="countdown-kicker">MENUJU HARI BAHAGIA</p>
          <h2 className="countdown-title">Hari yang dinanti</h2>
          <p className="countdown-caption">27 Desember 2026 · akad dimulai 08.00 WIB</p>
        </div>
        {remaining !== null ? (
          <div className="countdown-units" aria-label="Sisa waktu menuju akad">
            {units.map((unit) => (
              <div className="countdown-unit" key={unit.label}>
                <span className="countdown-value">{unit.value === null ? "––" : String(unit.value).padStart(2, "0")}</span>
                <span className="countdown-label">{unit.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="countdown-arrived">Hari bahagia telah tiba. Terima kasih telah menjadi bagian dari kebahagiaan kami.</p>
        )}
      </div>
    </section>
  );
}

function VerseSection() {
  return (
    <section className="verse-section" aria-label="Ayat tentang pasangan dan kasih sayang">
      <div className="section-shell verse-shell">
        <Reveal className="verse-panel">
          <SectionEyebrow>SAKINAH · MAWADDAH · RAHMAH</SectionEyebrow>
          <p className="verse-arabic" lang="ar" dir="rtl">{verseArabic}</p>
          <span className="verse-ornament" aria-hidden="true">✳</span>
          <p className="verse-translation">{verseTranslation}</p>
          <p className="verse-reference">QS. AR-RŪM · 21</p>
        </Reveal>
      </div>
    </section>
  );
}

function CoupleCard({
  eyebrow,
  name,
  parents,
  portraits,
  side,
}: {
  eyebrow: string;
  name: ReactNode;
  parents: ReactNode;
  portraits: { src: string; alt: string }[];
  side: "groom" | "bride";
}) {
  return (
    <article className={"couple-card couple-card--" + side}>
      <div className="couple-profile-row">
        <div className={`couple-portrait-set couple-portrait-set--${side}`} role="group" aria-label={`Potret ${eyebrow.toLowerCase()}`}>
          {portraits.map((portrait, index) => (
            <span className={`couple-portrait couple-portrait--${index + 1}`} key={portrait.src}>
              <Image src={portrait.src} alt={portrait.alt} fill unoptimized sizes="(max-width: 760px) 206px, 228px" className="couple-portrait-image" />
            </span>
          ))}
          <FloralSprig className="couple-frame-sprig couple-frame-sprig--upper" />
          <FloralSprig className="couple-frame-sprig couple-frame-sprig--lower" />
        </div>
        <div className="couple-profile-copy">
          <p className="couple-role">{eyebrow}</p>
          <h3 className="couple-name">{name}</h3>
          <div className="couple-rule" aria-hidden="true"><span /></div>
          <p className="couple-parents">{parents}</p>
        </div>
      </div>
    </article>
  );
}

function EventCard({ number, title, time, note }: { number: string; title: string; time: string; note: string }) {
  return (
    <article className="event-card">
      <div className="event-card-copy">
        <div className="event-card-top">
          <span className="event-index" aria-hidden="true">{number}</span>
          <p className="event-label">{title}</p>
        </div>
        <p className="event-note">{note}</p>
        <p className="event-date">Minggu, 27 Desember 2026</p>
      </div>
      <div className="event-time-block" aria-label={`${title}, pukul ${time} WIB`}>
        <span className="event-time-label">PUKUL</span>
        <p className="event-time">{time}</p>
        <span className="event-timezone">WIB</span>
      </div>
    </article>
  );
}

function CalendarAction() {
  return (
    <Reveal className="calendar-action">
      <a className="calendar-button" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer" aria-label="Tambahkan akad dan resepsi ke Google Calendar">
        <span className="calendar-button-icon"><Icon name="calendar" /></span>
        <span className="calendar-button-copy"><strong>Ingatkan saya di Google Calendar</strong><small>Agenda terisi otomatis · tinggal simpan</small></span>
        <Icon name="next" className="calendar-button-arrow" />
      </a>
    </Reveal>
  );
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (nextIndex: number) => void }) {
  const image = galleryImages[index];
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const thumbnailRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const thumbnailRailRef = useRef<HTMLDivElement>(null);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onChange((index + galleryImages.length - 1) % galleryImages.length);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onChange((index + 1) % galleryImages.length);
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("button:not([disabled]):not([tabindex='-1'])");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !panelRef.current.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, onChange, onClose]);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => onChange((index + 1) % galleryImages.length), 4800);
    return () => window.clearInterval(timer);
  }, [autoPlay, index, onChange]);

  useEffect(() => {
    const rail = thumbnailRailRef.current;
    const thumbnail = thumbnailRefs.current[index];
    if (!rail || !thumbnail) return;
    const left = thumbnail.offsetLeft - (rail.clientWidth - thumbnail.clientWidth) / 2;
    rail.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const previous = () => onChange((index + galleryImages.length - 1) % galleryImages.length);
  const next = () => onChange((index + 1) % galleryImages.length);
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined || Math.abs(endX - startX) < 44) return;
    if (endX < startX) next();
    else previous();
  };

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={"Galeri foto " + (index + 1) + " dari " + galleryImages.length}>
      <button className="lightbox-backdrop" type="button" onClick={onClose} aria-label="Tutup galeri" tabIndex={-1} />
      <div className="lightbox-panel" ref={panelRef}>
        <div className="lightbox-topline">
          <span>GALERI KENANGAN</span>
          <span className="lightbox-counter" aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</span>
          <button className="lightbox-close" type="button" onClick={onClose} aria-label="Tutup galeri" ref={closeButtonRef}><Icon name="close" /><span>Tutup</span></button>
        </div>
        <div className="lightbox-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <Image src={image.src} alt={image.alt} fill unoptimized sizes="(max-width: 900px) 96vw, 84vw" className="lightbox-image" />
          <button className="lightbox-arrow lightbox-arrow--previous" type="button" onClick={previous} aria-label="Lihat foto sebelumnya"><Icon name="previous" /></button>
          <button className="lightbox-arrow lightbox-arrow--next" type="button" onClick={next} aria-label="Lihat foto berikutnya"><Icon name="next" /></button>
        </div>
        <div className="lightbox-controls">
          <button className="lightbox-play" type="button" onClick={() => setAutoPlay((playing) => !playing)} aria-pressed={autoPlay} aria-label={autoPlay ? "Jeda putar otomatis" : "Putar galeri otomatis"}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {autoPlay ? <path d="M8 5h3v14H8zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}
            </svg>
            <span>{autoPlay ? "Jeda otomatis" : "Putar otomatis"}</span>
          </button>
          <span className="lightbox-controls-hint">Geser foto atau pilih thumbnail</span>
        </div>
        <div className="lightbox-thumbnail-rail" ref={thumbnailRailRef} role="group" aria-label="Pilih foto galeri">
          {galleryImages.map((item, thumbnailIndex) => (
            <button
              className={"lightbox-thumbnail" + (index === thumbnailIndex ? " lightbox-thumbnail--active" : "")}
              type="button"
              key={item.src}
              ref={(element) => { thumbnailRefs.current[thumbnailIndex] = element; }}
              onClick={() => onChange(thumbnailIndex)}
              aria-label={"Pilih foto " + (thumbnailIndex + 1)}
              aria-pressed={index === thumbnailIndex}
            >
              <span className="lightbox-thumbnail-frame">
                <Image src={item.src} alt="" fill unoptimized sizes="80px" className="lightbox-thumbnail-image" loading="lazy" />
              </span>
            </button>
          ))}
        </div>
        <button className="lightbox-return" type="button" onClick={onClose}>Kembali ke undangan</button>
      </div>
    </div>
  );
}

function GallerySection({ onOpen }: { onOpen: (index: number) => void }) {
  const previewImages = galleryImages.slice(0, 4);

  return (
    <section className="gallery-section section-anchor" id="galeri">
      <div className="section-shell gallery-shell">
        <Reveal className="gallery-heading">
          <SectionEyebrow>FRAGMEN KEBAHAGIAAN</SectionEyebrow>
          <h2 className="section-heading">Galeri</h2>
          <p className="section-description">Empat cuplikan kecil dari hari yang akan selalu kami kenang.</p>
        </Reveal>
        <Reveal className="gallery-preview-grid">
          {previewImages.map((item, index) => {
            const isTeaser = index === 3;
            const remainingCount = galleryImages.length - 3;
            return (
              <button
                className={"gallery-preview-card" + (isTeaser ? " gallery-preview-card--teaser" : "")}
                type="button"
                key={item.src}
                onClick={() => onOpen(index)}
                aria-label={isTeaser ? "Buka galeri lengkap, " + remainingCount + " foto lainnya" : "Buka galeri dari foto " + (index + 1)}
              >
                <span className="gallery-preview-media">
                  <Image src={item.src} alt="" fill unoptimized sizes="(max-width: 760px) 45vw, 23vw" className="gallery-preview-image" loading={index > 1 ? "lazy" : "eager"} />
                </span>
                {isTeaser && (
                  <span className="gallery-preview-overlay">
                    <strong className="gallery-preview-count">+{remainingCount}</strong>
                    <span className="gallery-preview-more">FOTO LAINNYA</span>
                    <span className="gallery-preview-cta">Lihat semua potret</span>
                  </span>
                )}
              </button>
            );
          })}
        </Reveal>
        <p className="gallery-preview-note">Pilih foto untuk melihat galeri lengkap.</p>
      </div>
    </section>
  );
}

function AccountCard({
  kind,
  role,
  owner,
  number,
  formattedNumber,
  copied,
  copyFailed,
  onCopy,
}: {
  kind: "groom" | "bride";
  role: string;
  owner: string;
  number: string;
  formattedNumber: string;
  copied: boolean;
  copyFailed: boolean;
  onCopy: (number: string) => void;
}) {
  return (
    <article className={`account-card account-card--${kind}`}>
      <div className="account-card-top">
        <span className="account-role">{role}</span>
        <Image src="/brand/bca-logo-white.png" alt="Logo BCA" width={180} height={127} unoptimized className="account-bank-logo" />
      </div>
      <span className="account-chip" aria-hidden="true"><i /><b /></span>
      <div className="account-number-group">
        <span className="account-number-label">NOMOR REKENING</span>
        <p className="account-number" aria-label={`Nomor rekening ${number}`}>{formattedNumber}</p>
      </div>
      <div className="account-card-footer">
        <div className="account-holder">
          <span>ATAS NAMA</span>
          <strong>{owner}</strong>
        </div>
        <button className="account-copy" type="button" onClick={() => onCopy(number)} aria-label={`Salin nomor rekening BCA atas nama ${owner}`}>
          <Icon name="copy" />
          <span aria-live="polite">{copied ? "Tersalin" : copyFailed ? "Coba lagi" : "Salin"}</span>
        </button>
      </div>
    </article>
  );
}

function GiftSection() {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [copyErrorNumber, setCopyErrorNumber] = useState<string | null>(null);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
  }, []);

  const copyAccount = async (number: string) => {
    const fallbackCopy = () => {
      const field = document.createElement("textarea");
      field.value = number;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Clipboard copy failed");
    };

    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(number);
        } catch {
          fallbackCopy();
        }
      } else {
        fallbackCopy();
      }
      setCopiedNumber(number);
      setCopyErrorNumber(null);
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
      feedbackTimer.current = window.setTimeout(() => setCopiedNumber(null), 2200);
    } catch {
      setCopyErrorNumber(number);
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
      feedbackTimer.current = window.setTimeout(() => setCopyErrorNumber(null), 2500);
    }
  };

  return (
    <section className="gift-section section-anchor" id="hadiah">
      <div className="section-shell gift-shell">
        <Reveal className="gift-heading">
          <SectionEyebrow>TANDA KASIH</SectionEyebrow>
          <h2 className="section-heading">Hadiah pernikahan</h2>
          <p className="section-description">Doa restu Anda adalah hadiah terindah. Bagi yang berkenan berbagi tanda kasih, dapat melalui rekening berikut.</p>
        </Reveal>
        <div className="gift-grid">
          <Reveal>
            <AccountCard kind="groom" role="MEMPELAI PRIA" owner="Ahmad Rifai" number="4621079144" formattedNumber="4621 0791 44" copied={copiedNumber === "4621079144"} copyFailed={copyErrorNumber === "4621079144"} onCopy={copyAccount} />
          </Reveal>
          <Reveal>
            <AccountCard kind="bride" role="MEMPELAI WANITA" owner="Anitalia Sukma Permata Sari" number="3200683349" formattedNumber="3200 6833 49" copied={copiedNumber === "3200683349"} copyFailed={copyErrorNumber === "3200683349"} onCopy={copyAccount} />
          </Reveal>
        </div>
        <p className="gift-thanks">Terima kasih atas doa, kasih, dan perhatian Anda.</p>
      </div>
    </section>
  );
}

type WeddingWish = { id: string; name: string; message: string; createdAt: string };
const wishesStorageKey = "ahmad-anitalia-wishes-v1";

function WishesSection() {
  const [wishes, setWishes] = useState<WeddingWish[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(wishesStorageKey);
      if (!stored) return;
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        setWishes(parsed.filter((wish): wish is WeddingWish =>
          typeof wish?.id === "string" && typeof wish?.name === "string" &&
          typeof wish?.message === "string" && typeof wish?.createdAt === "string"
        ));
      }
    } catch {
      setWishes([]);
    }
  }, []);

  const submitWish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setNotice("Mohon isi nama dan ucapan terlebih dahulu.");
      return;
    }

    const wish: WeddingWish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmedName.slice(0, 70),
      message: trimmedMessage.slice(0, 500),
      createdAt: new Date().toISOString(),
    };
    const nextWishes = [wish, ...wishes].slice(0, 50);
    setWishes(nextWishes);
    try {
      window.localStorage.setItem(wishesStorageKey, JSON.stringify(nextWishes));
      setNotice("Terima kasih, ucapan Anda sudah tercatat.");
    } catch {
      setNotice("Ucapan tampil di halaman ini, tetapi tidak tersimpan pada perangkat.");
    }
    setName("");
    setMessage("");
  };

  const visibleWishes = showAll ? wishes : wishes.slice(0, 4);

  return (
    <section className="wishes-section section-anchor" id="ucapan">
      <div className="section-shell wishes-shell">
        <Reveal className="wishes-heading">
          <SectionEyebrow>WISHES</SectionEyebrow>
          <h2 className="section-heading">Ucapan &amp; Doa</h2>
          <p className="section-description">Sampaikan harapan terbaik untuk perjalanan baru Ahmad dan Anitalia.</p>
        </Reveal>
        <Reveal className="wishes-panel">
          <form className="wishes-form" onSubmit={submitWish}>
            <div className="wishes-field">
              <label htmlFor="wish-name">Nama</label>
              <input
                id="wish-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={70}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nama Anda"
                required
              />
            </div>
            <div className="wishes-field">
              <label htmlFor="wish-message">Ucapan selamat &amp; doa</label>
              <textarea
                id="wish-message"
                name="message"
                rows={4}
                maxLength={500}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tuliskan doa terbaik untuk kedua mempelai…"
                required
              />
            </div>
            <div className="wishes-form-footer">
              <span>{message.length}/500</span>
              <button className="wishes-submit" type="submit">Kirim ucapan <span aria-hidden="true">↗</span></button>
            </div>
            <p className="wishes-notice" role="status" aria-live="polite">{notice}</p>
          </form>
          <div className="wishes-list" aria-live="polite">
            <div className="wishes-list-heading">
              <div><SectionEyebrow>DOA UNTUK KAMI</SectionEyebrow><h3>Ucapan dari keluarga &amp; sahabat</h3></div>
              <span className="wishes-count">{wishes.length.toString().padStart(2, "0")}</span>
            </div>
            {visibleWishes.length > 0 ? (
              <div className="wishes-items">
                {visibleWishes.map((wish) => (
                  <article className="wish-item" key={wish.id}>
                    <span className="wish-initial" aria-hidden="true">{wish.name.trim().charAt(0).toUpperCase()}</span>
                    <div className="wish-copy">
                      <div className="wish-byline"><strong>{wish.name}</strong><time dateTime={wish.createdAt}>{new Date(wish.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</time></div>
                      <p>{wish.message}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="wishes-empty">Belum ada ucapan. Jadilah yang pertama mengirimkan doa.</p>
            )}
            {wishes.length > 4 && (
              <button className="wishes-more" type="button" onClick={() => setShowAll((current) => !current)}>
                {showAll ? "Tampilkan lebih sedikit" : "Lihat semua ucapan"}
              </button>
            )}
          </div>
          <p className="wishes-storage-note">Ucapan saat ini tersimpan pada perangkat ini. Sinkronisasi untuk semua tamu memerlukan koneksi Firebase.</p>
        </Reveal>
      </div>
    </section>
  );
}

function PageNavigation({ musicPlaying, onToggleMusic }: { musicPlaying: boolean; onToggleMusic: () => void }) {
  return (
    <>
      <header className="site-header">
        <a className="site-brand" href="#top" aria-label="Kembali ke awal undangan"><span>A<span>&</span>A</span><small>AHMAD &amp; ANITALIA</small></a>
        <nav className="desktop-navigation" aria-label="Navigasi undangan">
          <a href="#pasangan">Mempelai</a>
          <a href="#acara">Acara</a>
          <a href="#galeri">Galeri</a>
          <a href="#hadiah">Hadiah</a>
        </nav>
        <div className="header-tools">
          <a className="header-date" href="#acara">27 DES · SEMARANG</a>
          <button className="music-toggle" type="button" onClick={onToggleMusic} aria-label={musicPlaying ? "Jeda musik latar" : "Putar musik latar"} aria-pressed={musicPlaying} title={musicPlaying ? "Jeda musik" : "Putar musik"}>
            <Icon name={musicPlaying ? "pause" : "music"} />
            <span className="music-toggle-label">{musicPlaying ? "Jeda musik" : "Musik"}</span>
          </button>
        </div>
      </header>
      <nav className="mobile-navigation" aria-label="Navigasi undangan">
        <a href="#pasangan">Mempelai</a>
        <a href="#acara">Acara</a>
        <a href="#galeri">Galeri</a>
        <a href="#hadiah">Hadiah</a>
      </nav>
    </>
  );
}

function InvitationContent({ guest, musicPlaying, onToggleMusic }: { guest: string; musicPlaying: boolean; onToggleMusic: () => void }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeLightbox = () => setLightboxIndex(null);
  const openGalleryPhoto = (index: number) => setLightboxIndex(index);
  const changeLightboxPhoto = (index: number) => setLightboxIndex(index);

  return (
    <div className="invitation-content" id="top">
      <PageNavigation musicPlaying={musicPlaying} onToggleMusic={onToggleMusic} />
      <FloralMotion />
      <main>
        <section className="intro-section section-anchor" id="pengantar">
          <div className="intro-orbit intro-orbit--one" aria-hidden="true" />
          <div className="intro-orbit intro-orbit--two" aria-hidden="true" />
          <Reveal className="intro-content">
            <SectionEyebrow>DENGAN PENUH RASA SYUKUR</SectionEyebrow>
            <p className="invitation-greeting">Kepada Yth. {guest}</p>
            <h2 className="intro-heading">Dengan bahagia, kami mengundang Anda untuk menyaksikan awal perjalanan kami.</h2>
            <p className="intro-copy">Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu pada hari pernikahan kami.</p>
            <div className="monogram-stamp" aria-label="Ahmad dan Anitalia"><span>A</span><i>&amp;</i><span>A</span></div>
          </Reveal>
          <a className="intro-scroll-note" href="#pasangan"><span className="scroll-line" aria-hidden="true" />MENGENAL KAMI</a>
        </section>

        <section className="couple-section section-anchor" id="pasangan">
          <div className="section-shell couple-shell">
            <Reveal className="section-heading-wrap">
              <SectionEyebrow>DUA NAMA, SATU JANJI</SectionEyebrow>
              <h2 className="section-heading">Mempelai</h2>
              <p className="section-description">Dengan restu keluarga, kami melangkah menuju hari yang telah lama dinanti.</p>
            </Reveal>
            <div className="couple-grid">
              <Reveal className="couple-reveal">
                <CoupleCard
                  eyebrow="MEMPELAI PRIA"
                  name={<>Ahmad Rifa&apos;i, <span className="couple-degree">S.Kom., M.Kom.</span></>}
                  side="groom"
                  portraits={[{ src: "/wedding/DSCF0133.jpg", alt: "Potret Ahmad Rifa'i" }]}
                  parents={<>Putra dari<br /><strong>Bapak Hadi Suharno, S.Pd.</strong><br />&amp; <strong>Ibu Dra. Siti Haryati</strong></>}
                />
              </Reveal>
              <div className="couple-emblem" aria-hidden="true"><span>&amp;</span><i /></div>
              <Reveal className="couple-reveal couple-reveal--bride">
                <CoupleCard
                  eyebrow="MEMPELAI WANITA"
                  name={<>drg. Anitalia Sukma Permata Sari</>}
                  side="bride"
                  portraits={[
                    { src: "/wedding/DSCF0117.jpg", alt: "Potret Anitalia dalam busana putih" },
                  ]}
                  parents={<>Putri dari<br /><strong>Bapak Badrus Soleh (Alm.)</strong><br />&amp; <strong>Ibu Hj. Nur Hidayah</strong></>}
                />
              </Reveal>
            </div>
            <Reveal className="couple-footnote"><span aria-hidden="true">✳</span> Dengan doa dan restu keluarga</Reveal>
          </div>
        </section>

        <VerseSection />

        <CountdownSection />

        <section className="event-section section-anchor" id="acara">
          <div className="event-section-glow" aria-hidden="true" />
          <div className="section-shell event-shell">
            <Reveal className="event-heading">
              <SectionEyebrow>CATAT TANGGALNYA</SectionEyebrow>
              <h2 className="section-heading">Hari istimewa</h2>
              <p className="section-description">Dua momen penuh makna dalam satu hari yang akan selalu kami kenang.</p>
            </Reveal>
            <Reveal className="event-date-plaque">
              <span className="plaque-month">DESEMBER</span>
              <span className="plaque-day">27</span>
              <span className="plaque-weekday">MINGGU · 2026</span>
            </Reveal>
            <div className="event-cards">
              <Reveal><EventCard number="01" title="Akad Nikah" time="08.00 – selesai" note="Mengawali janji suci" /></Reveal>
              <Reveal><EventCard number="02" title="Resepsi Nikah" time="10.00 – 12.00" note="Berbagi kebahagiaan bersama" /></Reveal>
            </div>
            <Reveal className="venue-card">
              <div className="venue-heading">
                <span className="venue-icon"><Icon name="pin" /></span>
                <div><p className="venue-label">TEMPAT ACARA</p><h3>Bale Agung <span>·</span> Dusun Semilir</h3></div>
              </div>
              <p className="venue-address">{venueAddress}</p>
              <a className="map-button" href={mapUrl} target="_blank" rel="noreferrer"><Icon name="pin" /><span>Buka Google Maps</span></a>
            </Reveal>
            <CalendarAction />
          </div>
        </section>

        <GallerySection onOpen={openGalleryPhoto} />

        <GiftSection />

        <WishesSection />

        <section className="closing-section">
          <div className="closing-inner">
            <Reveal>
              <div className="closing-mark" aria-hidden="true">A <span>&amp;</span> A</div>
              <SectionEyebrow>DENGAN HANGAT</SectionEyebrow>
              <h2 className="closing-heading">Sampai berjumpa di hari bahagia.</h2>
              <p className="closing-copy">Kehadiran dan doa restu Anda adalah kebahagiaan yang tak ternilai bagi kami.</p>
              <p className="closing-names">Ahmad Rifa&apos;i <span>&amp;</span> Anitalia Sukma Permata Sari</p>
            </Reveal>
          </div>
          <footer className="site-footer">
            <span>27 DESEMBER 2026</span>
            <span>SEMARANG, JAWA TENGAH</span>
          </footer>
        </section>
      </main>
      {lightboxIndex !== null && <Lightbox index={lightboxIndex} onClose={closeLightbox} onChange={changeLightboxPhoto} />}
    </div>
  );
}

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [guest, setGuest] = useState("Bapak/Ibu/Saudara/i");
  const openTimer = useRef<number | null>(null);
  const musicRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const recipient = new URLSearchParams(window.location.search).get("to");
    if (recipient?.trim()) setGuest(recipient.trim().slice(0, 90));
    return () => {
      if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const toggleMusic = () => {
    const audio = musicRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };

  const openInvitation = () => {
    if (isOpening) return;
    const audio = musicRef.current;
    if (audio) {
      audio.volume = 0.26;
      void audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
    setIsOpening(true);
    openTimer.current = window.setTimeout(() => {
      setIsOpen(true);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 620);
  };

  return (
    <>
      {/* Romantic Wedding Background Music by ViacheslavStarostin, via Pixabay (Pixabay Content License). */}
      <audio className="wedding-audio" ref={musicRef} src="/music/romantic-wedding.mp3" loop preload="none" onPlay={() => setMusicPlaying(true)} onPause={() => setMusicPlaying(false)} />
      {!isOpen ? <Cover guest={guest} opening={isOpening} onOpen={openInvitation} /> : <InvitationContent guest={guest} musicPlaying={musicPlaying} onToggleMusic={toggleMusic} />}
    </>
  );
}
