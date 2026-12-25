import { useState } from 'react';
import { CHIBI_QUOTES } from '../data/content';
import { playSparkleNote } from '../utils/soundFx';

export type ChibiScene =
  | 'lock'
  | 'moon'
  | 'roses'
  | 'letter'
  | 'memories'
  | 'surprise'
  | 'finale';

interface ChibiCoupleProps {
  scene?: ChibiScene;
  className?: string;
  compact?: boolean;
}

function FloatingHearts({ count = 3 }: { count?: number }) {
  const positions = [
    { x: 108, y: 26, delay: '0s', scale: 0.9, color: '#FF4F91' },
    { x: 122, y: 42, delay: '1.1s', scale: 0.65, color: '#FF9CBD' },
    { x: 96, y: 44, delay: '2s', scale: 0.72, color: '#F2C77B' },
    { x: 132, y: 28, delay: '0.6s', scale: 0.55, color: '#FF4F91' },
  ];
  return (
    <g aria-hidden="true">
      {positions.slice(0, count).map((h, i) => (
        <g
          key={i}
          transform={`translate(${h.x} ${h.y}) scale(${h.scale})`}
          style={{ animation: `rise-heart 3.2s ease-in-out ${h.delay} infinite` }}
        >
          <path
            d="M0 4C-2 1 -5.5 1.5 -5.5 4.8C-5.5 7.8 0 11 0 11C0 11 5.5 7.8 5.5 4.8C5.5 1.5 2 1 0 4Z"
            fill={h.color}
            opacity="0.88"
          />
        </g>
      ))}
    </g>
  );
}

/**
 * Refined cel-shaded Anime Chibi character: Yousef
 */
function YousefChibi({
  wave = false,
  holdingRose = false,
  holdingLetter = false,
  celebrating = false,
  leaning = false,
}: {
  wave?: boolean;
  holdingRose?: boolean;
  holdingLetter?: boolean;
  celebrating?: boolean;
  leaning?: boolean;
}) {
  return (
    <g transform={leaning ? 'translate(8 0) rotate(3 60 120)' : ''}>
      {/* Ground shadow */}
      <ellipse cx="60" cy="144" rx="28" ry="6" fill="#090208" opacity="0.55" />

      {/* Head group with gentle nod */}
      <g
        style={{
          transformOrigin: '60px 84px',
          animation: 'chibi-nod 4.6s ease-in-out infinite',
        }}
      >
        {/* Back hair */}
        <path
          d="M27 56C25 32 41 18 60 18C79 18 95 32 93 56C93 67 88 75 82 78H38C32 75 27 67 27 56Z"
          fill="url(#yHairDark)"
        />

        {/* Ears */}
        <circle cx="31" cy="61" r="6" fill="url(#skinGrad)" />
        <circle cx="89" cy="61" r="6" fill="url(#skinGrad)" />

        {/* Face */}
        <path
          d="M32 54C32 36 44 26 60 26C76 26 88 36 88 54C88 72 76 84 60 84C44 84 32 72 32 54Z"
          fill="url(#skinGrad)"
        />

        {/* Blush */}
        <ellipse cx="42" cy="66" rx="6" ry="3.2" fill="#FF7EA8" opacity="0.42" />
        <ellipse cx="78" cy="66" rx="6" ry="3.2" fill="#FF7EA8" opacity="0.42" />

        {/* Anime Eyes */}
        <g style={{ transformOrigin: '60px 58px', animation: 'chibi-blink 5.2s ease-in-out infinite' }}>
          {/* Left eye */}
          <ellipse cx="46" cy="58" rx="6.2" ry="7.4" fill="#2A0F1F" />
          <ellipse cx="46" cy="59.5" rx="4.7" ry="5.1" fill="url(#yEyeGrad)" />
          <circle cx="48" cy="55.2" r="2.1" fill="#FFF8F3" />
          <circle cx="44" cy="61.5" r="1" fill="#FF9CBD" opacity="0.7" />
          {/* Right eye */}
          <ellipse cx="74" cy="58" rx="6.2" ry="7.4" fill="#2A0F1F" />
          <ellipse cx="74" cy="59.5" rx="4.7" ry="5.1" fill="url(#yEyeGrad)" />
          <circle cx="76" cy="55.2" r="2.1" fill="#FFF8F3" />
          <circle cx="72" cy="61.5" r="1" fill="#FF9CBD" opacity="0.7" />
        </g>

        {/* Brows */}
        <path d="M40 48.5C43 46.8 48 46.8 51 48.2" stroke="#2D1622" strokeWidth="1.9" strokeLinecap="round" fill="none" />
        <path d="M69 48.2C72 46.8 77 46.8 80 48.5" stroke="#2D1622" strokeWidth="1.9" strokeLinecap="round" fill="none" />

        {/* Gentle warm smile */}
        <path
          d={celebrating ? 'M54 71C56.5 76 63.5 76 66 71' : 'M55.5 71.5C58 74.2 62 74.2 64.5 71.5'}
          stroke="#9E4A5F"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill={celebrating ? '#FF9CBD' : 'none'}
          fillOpacity={celebrating ? 0.35 : 0}
        />

        {/* Hair bangs & layered strands */}
        <path
          d="M27 52C29 31 44 19 60 19C78 19 92 31 93 52C91 42 84 36 78 38C79 44 77 47 73 44C72 37 66 34 61 36C60 44 55 48 51 42C49 36 44 37 42 46C38 41 34 40 31 49C29 53 27 56 27 52Z"
          fill="url(#yHairGrad)"
        />
        {/* Specular hair sheen */}
        <path
          d="M42 29C49 25 63 24 72 28"
          stroke="#7A5265"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.45"
          fill="none"
        />
        {/* Cute hair ahoge */}
        <path
          d="M58 19C57 12 63 9 67 13"
          stroke="#2A1420"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Legs */}
      <rect x="46" y="120" width="11" height="19" rx="5" fill="#1D1220" />
      <rect x="63" y="120" width="11" height="19" rx="5" fill="#1D1220" />
      <ellipse cx="51" cy="140" rx="7.5" ry="4" fill="#0F0812" stroke="#F2C77B" strokeWidth="0.6" strokeOpacity="0.4" />
      <ellipse cx="69" cy="140" rx="7.5" ry="4" fill="#0F0812" stroke="#F2C77B" strokeWidth="0.6" strokeOpacity="0.4" />

      {/* Torso: tailored midnight-burgundy jacket */}
      <path
        d="M39 90C39 84 48 82 60 82C72 82 81 84 81 90L84 123C84 126 78 127 60 127C42 127 36 126 36 123L39 90Z"
        fill="url(#ySuitGrad)"
        stroke="#F2C77B"
        strokeWidth="0.8"
        strokeOpacity="0.35"
      />
      {/* Cream shirt V */}
      <path d="M51 83L60 105L69 83H51Z" fill="#FFF0E8" />
      {/* Burgundy bow / collar tie */}
      <path d="M55 86L60 89L65 86L64 91L60 90L56 91L55 86Z" fill="#FF4F91" />
      {/* Lapels */}
      <path d="M50 83L46 101L59 107" stroke="#6E1A44" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M70 83L74 101L61 107" stroke="#6E1A44" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Tiny crimson rose lapel pin */}
      <circle cx="48" cy="94" r="2.8" fill="#FF4F91" />
      <circle cx="48" cy="94" r="1.2" fill="#FFF0E8" opacity="0.65" />

      {/* Left Arm */}
      <g
        style={
          wave || celebrating
            ? { transformOrigin: '39px 92px', animation: 'chibi-wave 2.4s ease-in-out infinite' }
            : undefined
        }
      >
        <path
          d={wave || celebrating ? 'M39 92C28 84 22 72 24 64' : 'M39 92C31 99 30 110 34 115'}
          stroke="url(#ySuitGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={wave || celebrating ? 24 : 34}
          cy={wave || celebrating ? 63 : 115}
          r="5.6"
          fill="url(#skinGrad)"
        />
      </g>

      {/* Right Arm */}
      <g>
        <path
          d={
            holdingRose || holdingLetter
              ? 'M81 92C92 94 97 91 100 84'
              : celebrating
                ? 'M81 92C92 84 98 72 96 64'
                : 'M81 92C89 99 90 110 86 115'
          }
          stroke="url(#ySuitGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={holdingRose || holdingLetter ? 100 : celebrating ? 96 : 86}
          cy={holdingRose || holdingLetter ? 83 : celebrating ? 63 : 115}
          r="5.6"
          fill="url(#skinGrad)"
        />
        {holdingRose && (
          <g transform="translate(97 64)">
            <path d="M5 18L2 2" stroke="#4F7B64" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="1.5" cy="1" r="6" fill="#FF4F91" />
            <path d="M-2 0C-1 -3 4 -3 4.5 1C4.5 3.5 1 4.5 -0.5 2.5" stroke="#FFF0E8" strokeWidth="1.2" fill="none" />
          </g>
        )}
        {holdingLetter && (
          <g transform="translate(93 74) rotate(-14)">
            <rect x="0" y="0" width="22" height="15" rx="2" fill="#FFF0E8" stroke="#F2C77B" strokeWidth="1" />
            <path d="M0 1L11 9L22 1" stroke="#D19A53" strokeWidth="1" fill="none" />
            <circle cx="11" cy="8.5" r="2.2" fill="#FF4F91" />
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Refined cel-shaded Anime Chibi character: Eman (دعسوقتي)
 */
function EmanChibi({
  wave = false,
  celebrating = false,
  leaning = false,
}: {
  wave?: boolean;
  celebrating?: boolean;
  leaning?: boolean;
}) {
  return (
    <g transform={leaning ? 'translate(-8 0) rotate(-3 60 120)' : ''}>
      {/* Ground shadow */}
      <ellipse cx="60" cy="144" rx="30" ry="6" fill="#090208" opacity="0.55" />

      {/* Long flowing back hair */}
      <path
        d="M25 56C22 30 39 16 60 16C81 16 98 30 95 56C97 80 100 98 92 110C84 108 79 98 76 92H44C41 98 36 108 28 110C20 98 23 80 25 56Z"
        fill="url(#eHairDark)"
      />

      {/* Legs */}
      <rect x="48" y="124" width="9" height="16" rx="4.5" fill="url(#skinGrad)" />
      <rect x="63" y="124" width="9" height="16" rx="4.5" fill="url(#skinGrad)" />
      {/* Cute rose-gold flats */}
      <ellipse cx="52.5" cy="140" rx="6.8" ry="3.8" fill="#8C184A" stroke="#F2C77B" strokeWidth="0.7" />
      <ellipse cx="67.5" cy="140" rx="6.8" ry="3.8" fill="#8C184A" stroke="#F2C77B" strokeWidth="0.7" />

      {/* Flowing romantic dress */}
      <path
        d="M44 88C46 83 52 82 60 82C68 82 74 83 76 88L91 128C80 134 40 134 29 128L44 88Z"
        fill="url(#eDressGrad)"
        stroke="#F2C77B"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      {/* Lace hem scalloped detail */}
      <path
        d="M31 126C38 131 46 130 52 127C56 131 64 131 68 127C74 130 82 131 89 126"
        stroke="#FFF0E8"
        strokeWidth="1.6"
        fill="none"
        opacity="0.72"
      />
      {/* Gold ribbon sash */}
      <path d="M43 100C52 103 68 103 77 100" stroke="#F2C77B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="102" r="3" fill="#FF4F91" stroke="#F2C77B" strokeWidth="0.8" />

      {/* Arms */}
      <g
        style={
          celebrating
            ? { transformOrigin: '43px 91px', animation: 'chibi-wave 2.3s ease-in-out infinite' }
            : undefined
        }
      >
        <path
          d={celebrating ? 'M43 91C32 82 26 70 28 62' : 'M43 91C35 98 33 109 37 115'}
          stroke="url(#skinGrad)"
          strokeWidth="8.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={celebrating ? 28 : 37}
          cy={celebrating ? 61 : 115}
          r="5"
          fill="url(#skinGrad)"
        />
      </g>
      <g
        style={
          wave || celebrating
            ? { transformOrigin: '77px 91px', animation: 'chibi-wave 2.6s ease-in-out infinite' }
            : undefined
        }
      >
        <path
          d={wave || celebrating ? 'M77 91C88 82 94 70 92 62' : 'M77 91C85 98 87 109 83 115'}
          stroke="url(#skinGrad)"
          strokeWidth="8.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={wave || celebrating ? 92 : 83}
          cy={wave || celebrating ? 61 : 115}
          r="5"
          fill="url(#skinGrad)"
        />
      </g>

      {/* Head group with gentle alternate nod */}
      <g
        style={{
          transformOrigin: '60px 82px',
          animation: 'chibi-nod-alt 4.4s ease-in-out infinite',
        }}
      >
        {/* Ears */}
        <circle cx="31" cy="61" r="5.5" fill="url(#skinGrad)" />
        <circle cx="89" cy="61" r="5.5" fill="url(#skinGrad)" />

        {/* Face */}
        <path
          d="M32 54C32 36 44 26 60 26C76 26 88 36 88 54C88 72 76 84 60 84C44 84 32 72 32 54Z"
          fill="url(#skinGrad)"
        />

        {/* Soft rosy blush */}
        <ellipse cx="42" cy="66" rx="6.4" ry="3.5" fill="#FF6B9C" opacity="0.52" />
        <ellipse cx="78" cy="66" rx="6.4" ry="3.5" fill="#FF6B9C" opacity="0.52" />

        {/* Sparkling anime eyes */}
        <g style={{ transformOrigin: '60px 58px', animation: 'chibi-blink 4.8s ease-in-out 1.4s infinite' }}>
          {/* Lashes */}
          <path d="M38.5 53C42 49.5 50 49.5 53 53" stroke="#2D0C1E" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M67 53C70 49.5 78 49.5 81.5 53" stroke="#2D0C1E" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* Left iris */}
          <ellipse cx="46" cy="58.5" rx="6.6" ry="7.8" fill="#2A0B1D" />
          <ellipse cx="46" cy="60" rx="5.1" ry="5.5" fill="url(#eEyeGrad)" />
          <circle cx="48.2" cy="55.4" r="2.3" fill="#FFF8F3" />
          <circle cx="43.8" cy="62" r="1.2" fill="#FFF0E8" opacity="0.85" />
          {/* Right iris */}
          <ellipse cx="74" cy="58.5" rx="6.6" ry="7.8" fill="#2A0B1D" />
          <ellipse cx="74" cy="60" rx="5.1" ry="5.5" fill="url(#eEyeGrad)" />
          <circle cx="76.2" cy="55.4" r="2.3" fill="#FFF8F3" />
          <circle cx="71.8" cy="62" r="1.2" fill="#FFF0E8" opacity="0.85" />
        </g>

        {/* Brows */}
        <path d="M40.5 47.5C43.5 46 48 46.2 50.5 47.6" stroke="#3B1A2A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M69.5 47.6C72 46.2 76.5 46 79.5 47.5" stroke="#3B1A2A" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Sweet smile */}
        <path
          d={celebrating ? 'M54 71C56.5 76.2 63.5 76.2 66 71' : 'M55.5 71.5C58 74.6 62 74.6 64.5 71.5'}
          stroke="#B5496C"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill={celebrating ? '#FF9CBD' : 'none'}
          fillOpacity={celebrating ? 0.4 : 0}
        />

        {/* Headband */}
        <path
          d="M30 42C36 22 84 22 90 42"
          stroke="#F2C77B"
          strokeWidth="2.8"
          fill="none"
        />

        {/* Front bangs */}
        <path
          d="M27 54C28 31 43 18 60 18C77 18 92 31 93 54C91 44 85 40 80 42C79 49 75 50 71 42C68 36 62 37 60 46C58 37 52 36 49 42C45 50 41 49 40 42C35 40 29 44 27 54Z"
          fill="url(#eHairGrad)"
        />

        {/* Glossy hair highlight */}
        <path
          d="M40 31C48 26 65 25 76 30"
          stroke="#D799B3"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.38"
          fill="none"
        />

        {/* Signature tiny ladybug hairpin for «دعسوقتي» */}
        <g transform="translate(76 28) rotate(18)">
          <ellipse cx="0" cy="0" rx="6.2" ry="5.2" fill="#FF4F91" stroke="#F2C77B" strokeWidth="0.9" />
          <path d="M-6.2 0H6.2" stroke="#240818" strokeWidth="1.2" />
          <circle cx="-2.4" cy="-2" r="1" fill="#240818" />
          <circle cx="2" cy="-2" r="1" fill="#240818" />
          <circle cx="-2.4" cy="2" r="0.9" fill="#240818" />
          <circle cx="2" cy="2" r="0.9" fill="#240818" />
          <circle cx="-5.8" cy="0" r="2.2" fill="#240818" />
        </g>
      </g>
    </g>
  );
}

export function ChibiCouple({
  scene = 'moon',
  className = '',
  compact = false,
}: ChibiCoupleProps) {
  const isRoses = scene === 'roses';
  const isLetter = scene === 'letter';
  const isSurprise = scene === 'surprise';
  const isFinale = scene === 'finale';
  const isLock = scene === 'lock';

  return (
    <div
      className={`pointer-events-none select-none flex items-end justify-center ${className}`}
      aria-label="رسم لطيف ليوسف وإيمان"
    >
      <svg
        viewBox="0 0 248 158"
        className={compact ? 'h-auto w-44 sm:w-52' : 'h-auto w-56 sm:w-[272px] md:w-[304px]'}
        fill="none"
      >
        <defs>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE9DF" />
            <stop offset="100%" stopColor="#F5CBB9" />
          </linearGradient>
          <linearGradient id="yHairDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E1622" />
            <stop offset="100%" stopColor="#160911" />
          </linearGradient>
          <linearGradient id="yHairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3E2030" />
            <stop offset="100%" stopColor="#1A0C15" />
          </linearGradient>
          <linearGradient id="yEyeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A2B3D" />
            <stop offset="100%" stopColor="#F2C77B" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="ySuitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4B1432" />
            <stop offset="100%" stopColor="#1F0816" />
          </linearGradient>
          <linearGradient id="eHairDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#381828" />
            <stop offset="100%" stopColor="#190A14" />
          </linearGradient>
          <linearGradient id="eHairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4B2237" />
            <stop offset="100%" stopColor="#1E0C17" />
          </linearGradient>
          <linearGradient id="eEyeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6E2B4F" />
            <stop offset="100%" stopColor="#FF9CBD" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="eDressGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0E8" />
            <stop offset="52%" stopColor="#F8C8DA" />
            <stop offset="100%" stopColor="#D66B95" />
          </linearGradient>
        </defs>

        {/* Soft ambient halo behind couple */}
        <ellipse cx="124" cy="96" rx="108" ry="52" fill="rgba(255, 79, 145, 0.1)" />

        {/* Yousef on left */}
        <g transform={isFinale ? 'translate(14 4)' : 'translate(4 4)'}>
          <YousefChibi
            wave={isLock || scene === 'moon'}
            holdingRose={isRoses}
            holdingLetter={isLetter}
            celebrating={isSurprise}
            leaning={isFinale}
          />
        </g>

        {/* Eman on right */}
        <g transform={isFinale ? 'translate(114 4)' : 'translate(124 4)'}>
          <EmanChibi
            wave={isLock || scene === 'memories'}
            celebrating={isSurprise}
            leaning={isFinale}
          />
        </g>

        {/* Floating ambient hearts */}
        <FloatingHearts count={isSurprise || isFinale ? 4 : 3} />
      </svg>
    </div>
  );
}

export function SingleChibiSvg({
  character,
  wave = false,
  holdingRose = false,
  holdingLetter = false,
  celebrating = false,
  className = 'w-24 h-28',
}: {
  character: 'yousef' | 'eman';
  wave?: boolean;
  holdingRose?: boolean;
  holdingLetter?: boolean;
  celebrating?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 155" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE9DF" />
          <stop offset="100%" stopColor="#F5CBB9" />
        </linearGradient>
        <linearGradient id="yHairDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E1622" />
          <stop offset="100%" stopColor="#160911" />
        </linearGradient>
        <linearGradient id="yHairGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3E2030" />
          <stop offset="100%" stopColor="#1A0C15" />
        </linearGradient>
        <linearGradient id="yEyeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A2B3D" />
          <stop offset="100%" stopColor="#F2C77B" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="ySuitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B1432" />
          <stop offset="100%" stopColor="#1F0816" />
        </linearGradient>
        <linearGradient id="eHairDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#381828" />
          <stop offset="100%" stopColor="#190A14" />
        </linearGradient>
        <linearGradient id="eHairGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4B2237" />
          <stop offset="100%" stopColor="#1E0C17" />
        </linearGradient>
        <linearGradient id="eEyeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E2B4F" />
          <stop offset="100%" stopColor="#FF9CBD" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="eDressGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0E8" />
          <stop offset="52%" stopColor="#F8C8DA" />
          <stop offset="100%" stopColor="#D66B95" />
        </linearGradient>
      </defs>
      {character === 'yousef' ? (
        <YousefChibi
          wave={wave}
          holdingRose={holdingRose}
          holdingLetter={holdingLetter}
          celebrating={celebrating}
        />
      ) : (
        <EmanChibi wave={wave} celebrating={celebrating} />
      )}
    </svg>
  );
}

interface IllustratedChibiProps {
  src: string;
  alt: string;
  fallbackScene?: ChibiScene;
  className?: string;
}

export function IllustratedChibi({
  src,
  alt,
  fallbackScene = 'moon',
  className = '',
}: IllustratedChibiProps) {
  const [quoteIdx, setQuoteIdx] = useState<number | null>(null);
  const [popping, setPopping] = useState(false);

  const handleTap = () => {
    playSparkleNote();
    setPopping(true);
    setQuoteIdx((prev) => (prev === null ? 0 : (prev + 1) % CHIBI_QUOTES.length));
    window.setTimeout(() => setPopping(false), 320);
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label={`${alt} — اضغطي للتفاعل`}
      className={`group relative mx-auto flex cursor-pointer items-center justify-center rounded-full select-none focus-visible:ring-2 focus-visible:ring-[#F2C77B] ${className}`}
      style={{ animation: 'float-slow 6.5s ease-in-out infinite' }}
    >
      {/* Cute interactive speech bubble */}
      {quoteIdx !== null && (
        <span
          key={quoteIdx}
          className="pointer-events-none absolute -top-6 z-20 whitespace-nowrap rounded-full border border-[#F2C77B]/55 bg-[#2A091C]/92 px-4 py-1.5 font-display text-sm font-bold text-[#FFF0E8] shadow-[0_8px_22px_rgba(0,0,0,0.65)] backdrop-blur-md"
          style={{ animation: 'reveal-up 260ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {CHIBI_QUOTES[quoteIdx]}
        </span>
      )}

      {/* Ambient rose-gold glow behind artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#FF4F91]/25 via-[#F2C77B]/15 to-[#FF9CBD]/20 blur-3xl transition-opacity group-hover:opacity-100"
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`relative z-10 h-auto w-full object-contain transition-transform duration-300 ${
          popping ? 'scale-105 -rotate-1' : 'group-hover:scale-[1.03]'
        }`}
        style={{
          maskImage:
            'radial-gradient(ellipse 78% 78% at 50% 50%, #000 58%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 78% at 50% 50%, #000 58%, transparent 100%)',
        }}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
          const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = 'flex';
        }}
      />
      <div className="hidden items-center justify-center">
        <ChibiCouple scene={fallbackScene} />
      </div>
    </button>
  );
}


