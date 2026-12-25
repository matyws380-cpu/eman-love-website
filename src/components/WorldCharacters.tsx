import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  SUPPORTING_CHARACTERS,
  type CharacterKey,
} from '../data/content';
import { playSparkleNote } from '../utils/soundFx';
import { SingleChibiSvg } from './ChibiCouple';
import { RoseDivider } from './RomanticSvgs';

export function MessengerBunnySvg({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 112" className={className} fill="none" aria-hidden="true">
      <ellipse cx="48" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.34)" />
      {/* Ears */}
      <g style={{ transformOrigin: '38px 34px', animation: 'chibi-nod 2.8s ease-in-out infinite' }}>
        <ellipse cx="36" cy="20" rx="7" ry="18" transform="rotate(-12 36 20)" fill="#FFF2F6" stroke="#F2C77B" strokeWidth="1.2" />
        <ellipse cx="36" cy="21" rx="3.4" ry="11" transform="rotate(-12 36 21)" fill="#FF9CBD" opacity="0.7" />
      </g>
      <g style={{ transformOrigin: '58px 34px', animation: 'chibi-nod-alt 3s ease-in-out infinite' }}>
        <ellipse cx="60" cy="20" rx="7" ry="18" transform="rotate(14 60 20)" fill="#FFF2F6" stroke="#F2C77B" strokeWidth="1.2" />
        <ellipse cx="60" cy="21" rx="3.4" ry="11" transform="rotate(14 60 21)" fill="#FF9CBD" opacity="0.7" />
      </g>
      {/* Body */}
      <ellipse cx="48" cy="76" rx="20" ry="21" fill="#FFF2F6" stroke="#F2C77B" strokeWidth="1.2" />
      <ellipse cx="48" cy="78" rx="12" ry="13" fill="#FFE2EC" />
      {/* Head */}
      <ellipse cx="48" cy="46" rx="20" ry="17" fill="#FFF7FA" stroke="#F2C77B" strokeWidth="1.2" />
      {/* Blush */}
      <ellipse cx="35" cy="50" rx="4.5" ry="2.6" fill="#FF89B5" opacity="0.45" />
      <ellipse cx="61" cy="50" rx="4.5" ry="2.6" fill="#FF89B5" opacity="0.45" />
      {/* Eyes */}
      <circle cx="40" cy="44" r="3" fill="#2A091B" />
      <circle cx="56" cy="44" r="3" fill="#2A091B" />
      <circle cx="39" cy="43" r="1" fill="#FFF" />
      <circle cx="55" cy="43" r="1" fill="#FFF" />
      {/* Nose & smile */}
      <path d="M46 49L48 51L50 49" fill="#FF4F91" />
      <path d="M44 53C46 55.5 50 55.5 52 53" stroke="#7C224A" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tiny love letter envelope */}
      <g transform="translate(34 68) rotate(-8)">
        <rect width="28" height="19" rx="3" fill="#FFF0E8" stroke="#D1984E" strokeWidth="1.4" />
        <path d="M1 1L14 11L27 1" stroke="#D1984E" strokeWidth="1.3" fill="none" />
        <circle cx="14" cy="10" r="3.4" fill="#FF4F91" />
      </g>
      {/* Feet */}
      <ellipse cx="38" cy="95" rx="8" ry="5" fill="#FFF2F6" stroke="#F2C77B" strokeWidth="1" />
      <ellipse cx="58" cy="95" rx="8" ry="5" fill="#FFF2F6" stroke="#F2C77B" strokeWidth="1" />
    </svg>
  );
}

export function GlowingButterflySvg({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bfGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2C77B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF4F91" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bfWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE6A8" />
          <stop offset="52%" stopColor="#FF89B5" />
          <stop offset="100%" stopColor="#A62B6F" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="42" fill="url(#bfGlow)" />
      {/* Left wing */}
      <g style={{ transformOrigin: '48px 48px', animation: 'float-tiny 1.9s ease-in-out infinite' }}>
        <path d="M46 46C34 20 14 22 18 42C20 52 34 52 46 48Z" fill="url(#bfWing)" stroke="#FFF0E8" strokeWidth="1.2" />
        <path d="M46 50C32 54 22 68 32 74C40 78 46 64 46 52Z" fill="url(#bfWing)" stroke="#F2C77B" strokeWidth="1" opacity="0.92" />
        <circle cx="30" cy="36" r="3" fill="#FFF7EE" opacity="0.85" />
      </g>
      {/* Right wing */}
      <g style={{ transformOrigin: '48px 48px', animation: 'float-tiny 1.9s ease-in-out 0.12s infinite' }}>
        <path d="M50 46C62 20 82 22 78 42C76 52 62 52 50 48Z" fill="url(#bfWing)" stroke="#FFF0E8" strokeWidth="1.2" />
        <path d="M50 50C64 54 74 68 64 74C56 78 50 64 50 52Z" fill="url(#bfWing)" stroke="#F2C77B" strokeWidth="1" opacity="0.92" />
        <circle cx="66" cy="36" r="3" fill="#FFF7EE" opacity="0.85" />
      </g>
      {/* Body & antennae */}
      <ellipse cx="48" cy="50" rx="3.8" ry="15" fill="#2A091B" stroke="#F2C77B" strokeWidth="1.1" />
      <path d="M46 36C42 26 36 22 33 23" stroke="#F2C77B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M50 36C54 26 60 22 63 23" stroke="#F2C77B" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="33" cy="23" r="2" fill="#FFE6A8" />
      <circle cx="63" cy="23" r="2" fill="#FFE6A8" />
    </svg>
  );
}

export function MagicKeyBirdSvg({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 108" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="birdBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B8E5FF" />
          <stop offset="60%" stopColor="#69AEE8" />
          <stop offset="100%" stopColor="#3B5BA9" />
        </linearGradient>
      </defs>
      {/* Tail */}
      <path d="M22 60L6 48L14 66L6 74L26 70Z" fill="#4E83C9" stroke="#F2C77B" strokeWidth="1" />
      {/* Body */}
      <ellipse cx="48" cy="56" rx="25" ry="20" fill="url(#birdBody)" stroke="#F2C77B" strokeWidth="1.3" />
      <ellipse cx="52" cy="63" rx="16" ry="10" fill="#E6F6FF" opacity="0.72" />
      {/* Wing */}
      <path
        d="M34 52C44 38 62 42 56 58C48 62 36 60 34 52Z"
        fill="#8CD2FF"
        stroke="#FFF0E8"
        strokeWidth="1.1"
        style={{ transformOrigin: '36px 54px', animation: 'chibi-wave 2.2s ease-in-out infinite' }}
      />
      {/* Eye & cheek */}
      <circle cx="63" cy="48" r="3" fill="#162140" />
      <circle cx="62" cy="47" r="1.1" fill="#FFF" />
      <ellipse cx="60" cy="54" rx="4" ry="2.2" fill="#FF9CBD" opacity="0.45" />
      {/* Beak */}
      <path d="M72 50L84 54L71 57Z" fill="#F2C77B" />
      {/* Tiny crest */}
      <path d="M52 37C50 28 58 26 59 35" stroke="#FFE6A8" strokeWidth="2.4" strokeLinecap="round" />
      {/* Golden magic key dangling from beak */}
      <g transform="translate(80 56)" style={{ transformOrigin: '0px 0px', animation: 'gift-bow-sway 2.6s ease-in-out infinite' }}>
        <line x1="0" y1="0" x2="0" y2="26" stroke="#F2C77B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="0" cy="0" r="5" fill="none" stroke="#F2C77B" strokeWidth="2.2" />
        <path d="M0 19H7M0 24H5" stroke="#F2C77B" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CastleGuardSvg({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 112" className={className} fill="none" aria-hidden="true">
      <ellipse cx="48" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.34)" />
      {/* Cape */}
      <path d="M30 62L22 96H74L66 62Z" fill="#7D1843" stroke="#F2C77B" strokeWidth="1.2" />
      {/* Armor tunic */}
      <rect x="33" y="60" width="30" height="30" rx="10" fill="#F2C77B" stroke="#7A4C1E" strokeWidth="1.4" />
      <path d="M48 68L44 74L48 80L52 74Z" fill="#FF4F91" />
      {/* Lance */}
      <line x1="76" y1="16" x2="76" y2="98" stroke="#F2C77B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M76 12L71 24H81Z" fill="#FFF0E8" stroke="#F2C77B" strokeWidth="1" />
      {/* Helmet + plume */}
      <path d="M48 16C48 8 60 8 58 20" stroke="#FF4F91" strokeWidth="5" strokeLinecap="round" />
      <circle cx="48" cy="40" r="19" fill="#FFE6CC" stroke="#F2C77B" strokeWidth="1.4" />
      <path d="M29 39C29 22 67 22 67 39Z" fill="#E6C275" stroke="#7A4C1E" strokeWidth="1.2" />
      {/* Friendly eyes & smile */}
      <circle cx="41" cy="43" r="2.8" fill="#2A091B" />
      <circle cx="55" cy="43" r="2.8" fill="#2A091B" />
      <circle cx="40" cy="42" r="0.9" fill="#FFF" />
      <circle cx="54" cy="42" r="0.9" fill="#FFF" />
      <path d="M43 49C46 52 50 52 53 49" stroke="#7C224A" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="35" cy="47" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.4" />
      <ellipse cx="61" cy="47" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.4" />
    </svg>
  );
}

export function LittleWitchSvg({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 112" className={className} fill="none" aria-hidden="true">
      <ellipse cx="48" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.34)" />
      {/* Dress */}
      <path d="M34 62L24 95H72L62 62Z" fill="#5D248A" stroke="#F2C77B" strokeWidth="1.2" />
      <circle cx="40" cy="80" r="2" fill="#FFE6A8" />
      <circle cx="56" cy="85" r="2.4" fill="#FF9CBD" />
      {/* Hair */}
      <circle cx="48" cy="48" r="21" fill="#3B125E" />
      {/* Face */}
      <ellipse cx="48" cy="49" rx="16" ry="15" fill="#FFE7D6" />
      {/* Witch Hat */}
      <path d="M22 38H74C68 33 28 33 22 38Z" fill="#4B1973" stroke="#F2C77B" strokeWidth="1.2" />
      <path d="M31 36L52 10L65 36Z" fill="#68279C" stroke="#F2C77B" strokeWidth="1.2" />
      <path d="M34 32H62" stroke="#F2C77B" strokeWidth="3" />
      <circle cx="52" cy="12" r="3.2" fill="#FFE6A8" />
      {/* Eyes & blush */}
      <circle cx="42" cy="48" r="2.8" fill="#2A091B" />
      <circle cx="54" cy="48" r="2.8" fill="#2A091B" />
      <circle cx="41" cy="47" r="1" fill="#FFF" />
      <circle cx="53" cy="47" r="1" fill="#FFF" />
      <path d="M44 55C46.5 57.5 49.5 57.5 52 55" stroke="#8C184A" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="37" cy="52" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.48" />
      <ellipse cx="59" cy="52" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.48" />
      {/* Star Wand */}
      <g style={{ transformOrigin: '68px 72px', animation: 'chibi-wave 2.4s ease-in-out infinite' }}>
        <line x1="64" y1="74" x2="82" y2="54" stroke="#F2C77B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M82 47L84 52L89 53L85 56L86 61L82 58L78 61L79 56L75 53L80 52Z" fill="#FFE6A8" />
      </g>
    </svg>
  );
}

export function StarDancerSvg({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 112" className={className} fill="none" aria-hidden="true">
      <ellipse cx="48" cy="100" rx="22" ry="6" fill="rgba(0,0,0,0.34)" />
      {/* Glowing aura */}
      <circle cx="48" cy="56" r="34" fill="rgba(255,79,145,0.14)" />
      {/* Swirling dress */}
      <path d="M36 60L20 92Q48 102 76 92L60 60Z" fill="#FF4F91" stroke="#FFE6A8" strokeWidth="1.3" />
      <path d="M32 76Q48 84 64 76" stroke="#FFE6A8" strokeWidth="1.4" strokeLinecap="round" />
      {/* Arms dancing */}
      <path
        d="M36 62C22 52 18 40 24 34"
        stroke="#FFE7D6"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ transformOrigin: '36px 62px', animation: 'chibi-wave 2.2s ease-in-out infinite' }}
      />
      <path
        d="M60 62C74 52 78 40 72 34"
        stroke="#FFE7D6"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ transformOrigin: '60px 62px', animation: 'chibi-nod 2.2s ease-in-out infinite' }}
      />
      {/* Head & star crown */}
      <circle cx="48" cy="40" r="18" fill="#4A1230" />
      <ellipse cx="48" cy="43" rx="15" ry="14" fill="#FFE7D6" />
      <path d="M48 16L50.5 22L57 22.5L52 26.5L53.5 33L48 29.5L42.5 33L44 26.5L39 22.5L45.5 22Z" fill="#F2C77B" />
      <circle cx="42" cy="43" r="2.7" fill="#2A091B" />
      <circle cx="54" cy="43" r="2.7" fill="#2A091B" />
      <path d="M43 49C46 52 50 52 53 49" stroke="#8C184A" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="37" cy="47" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.48" />
      <ellipse cx="59" cy="47" rx="3.8" ry="2.2" fill="#FF89B5" opacity="0.48" />
    </svg>
  );
}

export function CharacterSprite({
  character,
  className = 'w-20 h-24',
}: {
  character: 'yousef' | 'eman' | CharacterKey;
  className?: string;
}) {
  switch (character) {
    case 'yousef':
      return <SingleChibiSvg character="yousef" wave className={className} />;
    case 'eman':
      return <SingleChibiSvg character="eman" wave className={className} />;
    case 'bunny':
      return <MessengerBunnySvg className={className} />;
    case 'butterfly':
      return <GlowingButterflySvg className={className} />;
    case 'bird':
      return <MagicKeyBirdSvg className={className} />;
    case 'guard':
      return <CastleGuardSvg className={className} />;
    case 'witch':
      return <LittleWitchSvg className={className} />;
    case 'dancer':
      return <StarDancerSvg className={className} />;
  }
}

export function CharacterCastSection() {
  const [activeId, setActiveId] = useState<CharacterKey | null>(null);
  const [quoteIdxMap, setQuoteIdxMap] = useState<Record<string, number>>({});

  const handleTap = (id: CharacterKey) => {
    playSparkleNote();
    setActiveId(id);
    setQuoteIdxMap((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? -1) + 1) % 3,
    }));
  };

  return (
    <section
      id="characters"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">أصدقاء الحكاية</p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            شخصيات عالمنا السحري
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FFF0E8]/78 sm:text-base">
            مش يوسف وإيمان بس... اضغطي على أي شخصية وشوفي رسالتها السرية لدعسوقتي.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {SUPPORTING_CHARACTERS.map((char) => {
            const isActive = activeId === char.id;
            const quoteIdx = quoteIdxMap[char.id] ?? 0;
            const quote = char.quotes[quoteIdx];
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => handleTap(char.id)}
                className="glass-panel group relative flex flex-col items-center rounded-3xl p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2C77B]/65 active:scale-[0.98]"
                style={{
                  borderColor: isActive ? char.accent : undefined,
                  boxShadow: isActive
                    ? `0 22px 50px -16px rgba(0,0,0,0.8), 0 0 32px -10px ${char.accent}80`
                    : undefined,
                }}
              >
                <div
                  className={`relative mb-3 transition-transform duration-300 ${
                    isActive ? 'scale-110 -translate-y-1' : 'group-hover:scale-105'
                  }`}
                >
                  <CharacterSprite character={char.id} className="h-24 w-24" />
                </div>

                <h3 className="font-display text-2xl font-bold text-[#FFF0E8]">{char.name}</h3>
                <p className="mt-0.5 text-xs font-medium" style={{ color: char.accent }}>
                  {char.role}
                </p>

                <div
                  className={`mt-4 w-full rounded-2xl border px-4 py-3 text-xs leading-relaxed transition-all duration-300 sm:text-sm ${
                    isActive
                      ? 'border-[#F2C77B]/45 bg-[#2A0A1E]/90 text-[#FFF0E8]'
                      : 'border-[#F2C77B]/15 bg-[#160612]/55 text-[#FFF0E8]/70'
                  }`}
                >
                  {isActive ? (
                    <span className="flex items-start justify-center gap-1.5">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2C77B]" />
                      <span>{quote}</span>
                    </span>
                  ) : (
                    <span>اضغطي للتحدث مع {char.name}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
