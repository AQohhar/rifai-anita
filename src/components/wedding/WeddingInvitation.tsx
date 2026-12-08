"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";

const weddingDate = new Date("2026-12-27T08:00:00+07:00").getTime();
const mapUrl = "https://maps.app.goo.gl/L9G3AuZfgRUU8HW17";

const galleryImages = [
  { src: "/wedding/DSCF0044.jpg", alt: "Potret pasangan dengan dekorasi bunga" },
  { src: "/wedding/DSCF0086.jpg", alt: "Potret berdua di depan dekorasi" },
  { src: "/wedding/DSCF0105.jpg", alt: "Potret pasangan dalam suasana yang hangat" },
  { src: "/wedding/DSCF0110.jpg", alt: "Potret pasangan bersama" },
  { src: "/wedding/DSCF0113.jpg", alt: "Potret berdua dengan dekorasi bunga" },
  { src: "/wedding/DSCF0117.jpg", alt: "Potret Anitalia dalam busana putih" },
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
  { src: "/wedding/HMZ01617.JPG", alt: "Potret pasangan di dalam ruang" },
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

function Icon({ name, className = "" }: { name: "pin" | "close" | "previous" | "next" | "spark" | "copy"; className?: string }) {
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
          <p className="countdown-caption">27 Desember 2026 · pukul 08.00 WIB</p>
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

function CoupleCard({
  eyebrow,
  name,
  parents,
  side,
}: {
  eyebrow: string;
  name: ReactNode;
  parents: ReactNode;
  side: "groom" | "bride";
}) {
  return (
    <article className={"couple-card couple-card--" + side}>
      <p className="couple-role">{eyebrow}</p>
      <h3 className="couple-name">{name}</h3>
      <div className="couple-rule" aria-hidden="true"><span /></div>
      <p className="couple-parents">{parents}</p>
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

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (nextIndex: number) => void }) {
  const image = galleryImages[index];
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index + galleryImages.length - 1) % galleryImages.length);
      if (event.key === "ArrowRight") onChange((index + 1) % galleryImages.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [index, onChange, onClose]);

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
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galeri foto">
      <button className="lightbox-backdrop" type="button" onClick={onClose} aria-label="Tutup galeri" />
      <div className="lightbox-panel">
        <div className="lightbox-topline">
          <span>GALERI KENANGAN</span>
          <button className="lightbox-close" type="button" onClick={onClose} aria-label="Tutup galeri"><Icon name="close" /><span>Tutup</span></button>
        </div>
        <div className="lightbox-image-wrap" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <Image src={image.src} alt={image.alt} fill unoptimized sizes="(max-width: 900px) 94vw, 78vw" className="lightbox-image" />
        </div>
        <div className="lightbox-controls">
          <button type="button" className="lightbox-control" onClick={previous} aria-label="Lihat foto sebelumnya"><span>Sebelumnya</span></button>
          <p className="lightbox-caption">{image.alt}<span>{String(index + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</span></p>
          <button type="button" className="lightbox-control lightbox-control--next" onClick={next} aria-label="Lihat foto berikutnya"><span>Berikutnya</span></button>
        </div>
      </div>
    </div>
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
        <span className="account-bank"><span className="account-bank-mark" aria-hidden="true">✳</span>BCA</span>
      </div>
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

function PageNavigation() {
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
        <a className="header-date" href="#acara">27 DES · SEMARANG</a>
      </header>
      <nav className="mobile-navigation" aria-label="Navigasi undangan">
        <a href="#pasangan">Mempelai</a>
        <a href="#acara"><span className="nav-dot" aria-hidden="true" />Acara</a>
        <a href="#galeri"><span className="nav-dot" aria-hidden="true" />Galeri</a>
        <a href="#hadiah"><span className="nav-dot" aria-hidden="true" />Hadiah</a>
      </nav>
    </>
  );
}

function InvitationContent({ guest }: { guest: string }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <div className="invitation-content" id="top">
      <PageNavigation />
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
                  parents={<>Putra dari<br /><strong>Bapak Hadi Suharno, S.Pd.</strong><br />&amp; <strong>Ibu Dra. Siti Haryati</strong></>}
                />
              </Reveal>
              <div className="couple-emblem" aria-hidden="true"><span>&amp;</span><i /></div>
              <Reveal className="couple-reveal couple-reveal--bride">
                <CoupleCard
                  eyebrow="MEMPELAI WANITA"
                  name={<>drg. Anitalia<br />Sukma Permata Sari</>}
                  side="bride"
                  parents={<>Putri dari<br /><strong>Bapak Badrus Soleh (Alm.)</strong><br />&amp; <strong>Ibu Hj. Nur Hidayah</strong></>}
                />
              </Reveal>
            </div>
            <Reveal className="couple-footnote"><span aria-hidden="true">✳</span> Dengan doa dan restu keluarga</Reveal>
          </div>
        </section>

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
              <Reveal><EventCard number="01" title="Akad Nikah" time="08.00" note="Mengawali janji suci" /></Reveal>
              <Reveal><EventCard number="02" title="Resepsi Nikah" time="10.00 – 12.00" note="Berbagi kebahagiaan bersama" /></Reveal>
            </div>
            <Reveal className="venue-card">
              <div className="venue-heading">
                <span className="venue-icon"><Icon name="pin" /></span>
                <div><p className="venue-label">TEMPAT ACARA</p><h3>Bale Agung <span>·</span> Dusun Semilir</h3></div>
              </div>
              <p className="venue-address">Jl. Soekarno-Hatta No. 49, Ngemple, Bawen, Kabupaten Semarang, Jawa Tengah 50661</p>
              <a className="map-button" href={mapUrl} target="_blank" rel="noreferrer"><Icon name="pin" /><span>Buka Google Maps</span></a>
            </Reveal>
          </div>
        </section>

        <section className="gallery-section section-anchor" id="galeri">
          <div className="section-shell gallery-shell">
            <Reveal className="gallery-heading">
              <SectionEyebrow>FRAGMEN KEBAHAGIAAN</SectionEyebrow>
              <h2 className="section-heading">Galeri</h2>
              <p className="section-description">Simpan sejenak, kenang selamanya.</p>
            </Reveal>
            <div className="gallery-grid gallery-grid--preview">
              {galleryImages.slice(0, 4).map((image, index) => (
                <Reveal className="gallery-reveal" key={image.src}>
                  <button className={index % 5 === 1 ? "gallery-card gallery-card--wide" : index % 5 === 0 ? "gallery-card gallery-card--tall" : "gallery-card"} type="button" onClick={() => setLightboxIndex(index)} aria-label={"Buka foto " + (index + 1) + ": " + image.alt}>
                    <Image src={image.src} alt={image.alt} fill unoptimized sizes="(max-width: 640px) 48vw, (max-width: 1100px) 31vw, 24vw" className="gallery-image" loading="lazy" />
                    <span className="gallery-open" aria-hidden="true"><span>+</span></span>
                  </button>
                </Reveal>
              ))}
            </div>
            <div className="gallery-actions">
              <p className="gallery-note">Pilih foto lalu geser untuk menjelajahi seluruh koleksi.</p>
              <button className="gallery-all-button" type="button" onClick={() => setLightboxIndex(0)} aria-label={`Buka seluruh galeri, ${galleryImages.length} foto`}>
                <span>Lihat semua foto</span><span className="gallery-all-count">{galleryImages.length}</span><Icon name="next" />
              </button>
            </div>
          </div>
        </section>

        <GiftSection />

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
          <footer className="site-footer"><span>27 DESEMBER 2026</span><span>SEMARANG, JAWA TENGAH</span></footer>
        </section>
      </main>
      {lightboxIndex !== null && <Lightbox index={lightboxIndex} onClose={closeLightbox} onChange={setLightboxIndex} />}
    </div>
  );
}

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [guest, setGuest] = useState("Bapak/Ibu/Saudara/i");
  const openTimer = useRef<number | null>(null);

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

  const openInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    openTimer.current = window.setTimeout(() => {
      setIsOpen(true);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 620);
  };

  if (!isOpen) return <Cover guest={guest} opening={isOpening} onOpen={openInvitation} />;
  return <InvitationContent guest={guest} />;
}
