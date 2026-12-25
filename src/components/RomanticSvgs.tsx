import { useEffect, useState } from 'react';
import type { ReasonCard } from '../data/content';

export function LadybugEmblem({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ladyWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF5D99" />
          <stop offset="100%" stopColor="#B81D59" />
        </linearGradient>
      </defs>
      {/* Antennae */}
      <path d="M14 9C12.5 6.5 10.5 6 9 6.5" stroke="#F2C77B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22 9C23.5 6.5 25.5 6 27 6.5" stroke="#F2C77B" strokeWidth="1.4" strokeLinecap="round" />
      {/* Head */}
      <circle cx="18" cy="11.5" r="4" fill="#2A091B" stroke="#F2C77B" strokeWidth="1.1" />
      {/* Shell */}
      <ellipse cx="18" cy="21" rx="9.5" ry="10.2" fill="url(#ladyWing)" stroke="#F2C77B" strokeWidth="1.1" />
      {/* Center line */}
      <path d="M18 11.2V31" stroke="#2A091B" strokeWidth="1.6" />
      {/* Spots */}
      <circle cx="13.2" cy="18.2" r="1.7" fill="#2A091B" />
      <circle cx="22.8" cy="18.2" r="1.7" fill="#2A091B" />
      <circle cx="13.8" cy="24.2" r="1.5" fill="#2A091B" />
      <circle cx="22.2" cy="24.2" r="1.5" fill="#2A091B" />
      <circle cx="18" cy="28" r="1.2" fill="#2A091B" opacity="0.65" />
      {/* Gloss */}
      <ellipse cx="14" cy="15.5" rx="2.6" ry="1.1" transform="rotate(-24 14 15.5)" fill="#FFF0E8" opacity="0.38" />
    </svg>
  );
}

export function RoseSvg({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="roseGradA" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FF9CBD" />
          <stop offset="55%" stopColor="#FF4F91" />
          <stop offset="100%" stopColor="#6D1039" />
        </radialGradient>
        <linearGradient id="stemGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F7B64" />
          <stop offset="100%" stopColor="#264035" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M40 44C39 54 41 64 40 74" stroke="url(#stemGrad)" strokeWidth="2.6" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M39.5 58C31 56 26 52 24 47C30 46 36 49 39.5 58Z" fill="#325343" stroke="#F2C77B" strokeWidth="0.6" strokeOpacity="0.45" />
      <path d="M40.5 62C49 60 54 55 56 50C50 49 44 53 40.5 62Z" fill="#2A4638" stroke="#F2C77B" strokeWidth="0.6" strokeOpacity="0.45" />
      {/* Outer petals */}
      <path d="M40 16C29 14 20 22 22 33C24 43 32 47 40 47C48 47 56 43 58 33C60 22 51 14 40 16Z" fill="#8C184A" opacity="0.9" />
      <path d="M40 20C32 18 25 24 27 33C29 40 34 44 40 44C46 44 51 40 53 33C55 24 48 18 40 20Z" fill="url(#roseGradA)" />
      {/* Inner spiral */}
      <path d="M34 31C34 26 39 23 43 25C47 27 47 33 43 35C39 37 35 35 36 30C37 28 41 28 42 30" stroke="#FFF0E8" strokeWidth="1.4" strokeLinecap="round" opacity="0.68" />
    </svg>
  );
}

export function LuminousMoon({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0E8" stopOpacity="0.42" />
          <stop offset="48%" stopColor="#F2C77B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FF4F91" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonBody" cx="38%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#FFF7EE" />
          <stop offset="55%" stopColor="#F6DEC0" />
          <stop offset="100%" stopColor="#D7A76B" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#moonHalo)" />
      <circle cx="100" cy="100" r="46" fill="url(#moonBody)" />
      <circle cx="88" cy="86" r="8" fill="#E3C197" opacity="0.35" />
      <circle cx="115" cy="109" r="10.5" fill="#D5AF7F" opacity="0.28" />
      <circle cx="110" cy="79" r="5" fill="#E3C197" opacity="0.26" />
    </svg>
  );
}

export function RoseDivider() {
  return (
    <div className="mx-auto my-2 flex items-center justify-center gap-4 opacity-80" aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-l from-[#F2C77B]/60 to-transparent sm:w-24" />
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#F2C77B]" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-r from-[#F2C77B]/60 to-transparent sm:w-24" />
    </div>
  );
}

export function CornerFlourish({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 37V14C3 7.9 7.9 3 14 3H37"
        stroke="#F2C77B"
        strokeWidth="1.2"
        strokeOpacity="0.62"
        strokeLinecap="round"
      />
      <path
        d="M7 29V15C7 10.6 10.6 7 15 7H29"
        stroke="#FF9CBD"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="2.2" fill="#F2C77B" fillOpacity="0.82" />
      <circle cx="15.5" cy="7" r="1.2" fill="#FF4F91" fillOpacity="0.8" />
      <circle cx="7" cy="15.5" r="1.2" fill="#FF4F91" fillOpacity="0.8" />
    </svg>
  );
}

export function ReasonMotifSvg({ motif }: { motif: ReasonCard['motif'] | 'moon' }) {
  const stroke = '#F2C77B';
  const accent = '#FF4F91';
  switch (motif) {
    case 'moon':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M31 10C23.5 11.2 18 17.6 18 25.4C18 33.8 24.8 40.6 33.2 40.6C35.8 40.6 38.2 40 40.4 38.8C36.8 40.8 32.5 42 27.9 42C17.1 42 8.4 33.3 8.4 22.5C8.4 13.3 14.8 5.6 23.4 3.6C26 3 28.6 6.8 31 10Z"
            fill="rgba(242,199,123,0.18)"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="18" r="1.8" fill="#FFF0E8" />
          <circle cx="38" cy="24" r="1.2" fill={accent} />
        </svg>
      );
    case 'smile':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="18" stroke={stroke} strokeWidth="1.4" opacity="0.8" />
          <path d="M16 20C16.8 18.2 19.2 18.2 20 20" stroke="#FFF0E8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28 20C28.8 18.2 31.2 18.2 32 20" stroke="#FFF0E8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.5 28.5C19 32.5 29 32.5 31.5 28.5" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="14" cy="26" r="2" fill="#FF9CBD" opacity="0.45" />
          <circle cx="34" cy="26" r="2" fill="#FF9CBD" opacity="0.45" />
        </svg>
      );
    case 'voice':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path d="M14 34L10 38V14C10 11.8 11.8 10 14 10H34C36.2 10 38 11.8 38 14V28C38 30.2 36.2 32 34 32H18L14 34Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 19H30M18 24H26" stroke="#FFF0E8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M31 23C31 21.6 32.6 20.9 33.4 22C34.2 20.9 35.8 21.6 35.8 23C35.8 24.7 33.4 26 33.4 26C33.4 26 31 24.7 31 23Z" fill={accent} />
        </svg>
      );
    case 'sparkle':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path d="M24 7L27.2 19.8L40 23L27.2 26.2L24 39L20.8 26.2L8 23L20.8 19.8L24 7Z" stroke={stroke} strokeWidth="1.4" fill="rgba(242,199,123,0.12)" strokeLinejoin="round" />
          <path d="M36 9L37.2 13L41 14L37.2 15L36 19L34.8 15L31 14L34.8 13L36 9Z" fill={accent} opacity="0.9" />
          <circle cx="13" cy="34" r="2" fill="#FF9CBD" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path d="M24 39L21.8 37C13.6 29.6 8 24.6 8 18.2C8 13 12 9 17 9C19.8 9 22.5 10.3 24 12.4C25.5 10.3 28.2 9 31 9C36 9 40 13 40 18.2C40 24.6 34.4 29.6 26.2 37L24 39Z" stroke={stroke} strokeWidth="1.4" fill="rgba(255,79,145,0.22)" />
          <path d="M16 17C16.8 14.5 19 13.5 21 14" stroke="#FFF0E8" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'photo':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect x="8" y="12" width="32" height="24" rx="3" stroke={stroke} strokeWidth="1.4" />
          <path d="M12 31L20 22L27 29L32 24L37 31" stroke="#FFF0E8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="31" cy="18.5" r="2.5" fill={accent} />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path d="M24 9L28.4 18L38.3 19.4L31.1 26.4L32.8 36.2L24 31.6L15.2 36.2L16.9 26.4L9.7 19.4L19.6 18L24 9Z" stroke={stroke} strokeWidth="1.4" fill="rgba(242,199,123,0.16)" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="3" fill={accent} opacity="0.85" />
        </svg>
      );
    case 'rose':
      return <RoseSvg className="h-12 w-12" />;
    case 'ladybug':
      return <LadybugEmblem className="h-11 w-11" />;
  }
}

export function FloatingPetals() {
  const petals = [
    { right: '6%', delay: '0s', dur: '16s', size: 14, color: '#FF4F91' },
    { right: '18%', delay: '4s', dur: '19s', size: 11, color: '#FF9CBD' },
    { right: '34%', delay: '8s', dur: '17s', size: 13, color: '#F2C77B' },
    { right: '52%', delay: '2s', dur: '21s', size: 12, color: '#FF4F91' },
    { right: '68%', delay: '6s', dur: '18s', size: 15, color: '#FF9CBD' },
    { right: '82%', delay: '10s', dur: '20s', size: 11, color: '#FF4F91' },
    { right: '92%', delay: '12s', dur: '17s', size: 13, color: '#F2C77B' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {petals.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute top-0 opacity-0"
          style={{
            right: p.right,
            width: p.size,
            height: p.size,
            animation: `petal-drift ${p.dur} linear ${p.delay} infinite`,
          }}
          fill="none"
        >
          <path
            d="M12 2C7 5.5 4.5 11.5 7 17C9.2 21.6 15.5 22 18 17C20.5 12 17 5.5 12 2Z"
            fill={p.color}
            fillOpacity="0.45"
          />
        </svg>
      ))}
    </div>
  );
}

const STORM_ITEMS = Array.from({ length: 28 }, (_, i) => {
  const right = 3 + ((i * 37) % 94);
  const delay = ((i * 19) % 180) / 100;
  const dur = 3.2 + ((i * 13) % 18) / 10;
  const size = 14 + ((i * 7) % 16);
  const kind: 'petal' | 'heart' = i % 4 === 0 ? 'heart' : 'petal';
  const colors = ['#FF4F91', '#FF9CBD', '#F2C77B', '#E32B73', '#FFD6E5'];
  const color = colors[i % colors.length];
  return { id: i, right, delay, dur, size, kind, color };
});

export function RosePetalStorm({ triggerKey }: { triggerKey: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 6200);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (!visible) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {STORM_ITEMS.map((item) => (
        <svg
          key={item.id}
          viewBox="0 0 24 24"
          className="absolute top-0 opacity-0 drop-shadow-[0_0_8px_rgba(255,79,145,0.45)]"
          style={{
            right: `${item.right}%`,
            width: item.size,
            height: item.size,
            animation: `rose-storm-fall ${item.dur}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${item.delay}s forwards`,
          }}
          fill="none"
        >
          {item.kind === 'heart' ? (
            <path
              d="M12 21.2l-1.4-1.26C5.5 15.2 2 12.1 2 8.3 2 5.2 4.4 2.8 7.5 2.8c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.5 6.9-8.6 11.64L12 21.2z"
              fill={item.color}
              fillOpacity="0.92"
            />
          ) : (
            <path
              d="M12 1.8C6.6 5.6 3.8 11.8 6.6 17.6C9 22.3 15.6 22.6 18.2 17.4C20.9 12 17.4 5.5 12 1.8Z"
              fill={item.color}
              fillOpacity="0.88"
            />
          )}
        </svg>
      ))}
    </div>
  );
}

