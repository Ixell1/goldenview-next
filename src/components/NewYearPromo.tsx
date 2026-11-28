import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

// Seasonal promo for New Year 2027 (Dec 31 + Jan 1 encore night).
// Self-contained on purpose: after the holidays remove the single
// <NewYearPromo /> line from src/app/page.tsx (and this file + its CSS block).

// Snowflakes use a seeded integer PRNG (Math.imul) instead of Math.random(),
// so server and browser render the exact same styles - no hydration mismatch.
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const PILL_SR = 'Ograničeno na 50 mesta - rezervišite na vreme';
const PILL_EN = 'Limited to 50 seats - book early';

const rand = seeded(20261231);
const FLAKES = Array.from({ length: 38 }, () => ({
  left: (rand() * 100).toFixed(2),
  size: (2 + rand() * 4).toFixed(1),
  duration: (7 + rand() * 8).toFixed(2),
  delay: (-rand() * 15).toFixed(2),
  drift: Math.round((rand() - 0.5) * 70),
  opacity: (0.45 + rand() * 0.5).toFixed(2),
}));

function SantaHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 172 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nyHatRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8403F" />
          <stop offset="0.55" stopColor="#BC1F27" />
          <stop offset="1" stopColor="#87121A" />
        </linearGradient>
        <radialGradient id="nyHatFur" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6E0D4" />
        </radialGradient>
      </defs>
      {/* cone bending right, tip drooping down */}
      <path
        d="M22 96 C 26 58 56 22 100 20 C 132 19 150 34 150 62 C 140 48 126 44 116 50 C 106 57 112 80 128 96 Z"
        fill="url(#nyHatRed)"
      />
      {/* shade inside the fold + soft highlight */}
      <path d="M116 50 C 106 57 112 80 128 96 L 117 96 C 103 79 101 60 116 50 Z" fill="#000" opacity="0.2" />
      <path d="M34 90 C 38 62 58 36 88 30" stroke="#fff" strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* fluffy fur brim */}
      <rect x="10" y="88" width="132" height="30" rx="15" fill="url(#nyHatFur)" />
      <g fill="#fff">
        {[20, 34, 48, 62, 76, 90, 104, 118, 132].map((x) => (
          <circle key={x} cx={x} cy="90" r="7" />
        ))}
      </g>
      {/* pompom */}
      <circle cx="150" cy="66" r="13" fill="url(#nyHatFur)" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function NewYearPromo() {
  return (
    <section className="ny-section" aria-labelledby="ny-title">
      <div className="container">
        <div className="ny-wrap reveal">
          <SantaHat className="ny-hat" />
          <div className="ny-card">
            <div className="ny-media">
              <Image
                src="/rest-images/nova-godina-2027.webp"
                alt="Goldenview restoran okićen za doček Nove godine"
                fill
                sizes="(max-width: 960px) 100vw, 640px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div className="ny-snow" aria-hidden="true">
              {FLAKES.map((f, i) => (
                <span
                  key={i}
                  className="ny-flake"
                  style={
                    {
                      left: `${f.left}%`,
                      width: `${f.size}px`,
                      height: `${f.size}px`,
                      opacity: f.opacity,
                      animationDuration: `${f.duration}s`,
                      animationDelay: `${f.delay}s`,
                      '--drift': `${f.drift}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>

            <div className="ny-content">
              <span className="ny-pill">
                <span className="ny-pill-dot" aria-hidden="true" />
                {/*   keeps the dash on line 1 when the pill wraps on phones */}
                <span className="ny-pill-text" data-sr={PILL_SR} data-en={PILL_EN}>{PILL_SR}</span>
              </span>
              <span className="eyebrow">
                <span data-sr="31. decembar i 1. januar" data-en="December 31 & January 1">31. decembar i 1. januar</span>
              </span>
              <h2 id="ny-title" className="ny-title">
                <span data-sr="Nova godina 2027." data-en="New Year 2027">Nova godina 2027.</span>{' '}
                <span className="cursive" data-sr="u Goldenview restoranu i apartmanima" data-en="at Goldenview restaurant & apartments">
                  u Goldenview restoranu i apartmanima
                </span>
              </h2>
              <p className="ny-lead">
                <span
                  data-sr="Dočekajte 2027. uz muziku uživo, bogat praznični meni i neograničeno piće sa velikim izborom. Slavlje nastavljamo i 1. januara na reprizi."
                  data-en="Ring in 2027 with live music, a rich festive menu and unlimited drinks with a wide selection. The celebration continues on January 1 with an encore night."
                >
                  Dočekajte 2027. uz muziku uživo, bogat praznični meni i neograničeno piće sa velikim izborom. Slavlje nastavljamo i 1. januara na reprizi.
                </span>
              </p>
              <ul className="ny-includes">
                <li><span data-sr="Muzika uživo" data-en="Live music">Muzika uživo</span></li>
                <li><span data-sr="Praznični meni" data-en="Festive menu">Praznični meni</span></li>
                <li><span data-sr="Neograničeno piće" data-en="Unlimited drinks">Neograničeno piće</span></li>
              </ul>

              <div className="ny-prices">
                <div className="ny-price ny-price--main">
                  <span className="ny-date">31.12.</span>
                  <span className="ny-price-label"><span data-sr="Doček Nove godine" data-en="New Year's Eve">Doček Nove godine</span></span>
                  <span className="ny-amount">90 €</span>
                  <span className="ny-per"><span data-sr="po osobi" data-en="per person">po osobi</span></span>
                </div>
                <div className="ny-price">
                  <span className="ny-date">1.1.</span>
                  <span className="ny-price-label"><span data-sr="Repriza" data-en="Encore night">Repriza</span></span>
                  <span className="ny-amount">60 €</span>
                  <span className="ny-per"><span data-sr="po osobi" data-en="per person">po osobi</span></span>
                </div>
              </div>

              <div className="ny-actions">
                <span className="ny-actions-label">
                  <span data-sr="Rezervacije za restoran" data-en="Restaurant reservations">Rezervacije za restoran</span>
                </span>
                <a href="tel:063661263" className="btn btn-gold ny-cta">
                  <PhoneIcon />
                  <span data-sr="Pozovite: 063 / 661-263" data-en="Call: 063 / 661-263">Pozovite: 063 / 661-263</span>
                </a>
              </div>

              <p className="ny-note">
                <span
                  data-sr="Smeštaj u apartmanima se doplaćuje i rezerviše posebno."
                  data-en="Apartment stays are charged and booked separately."
                >
                  Smeštaj u apartmanima se doplaćuje i rezerviše posebno.
                </span>{' '}
                <Link href="/apartmani">
                  <span data-sr="Pogledajte apartmane" data-en="View apartments">Pogledajte apartmane</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
