import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { LOVE_METER_MESSAGES } from '../data/content';
import { playSparkleNote, playUnlockChime } from '../utils/soundFx';
import { RoseDivider } from './RomanticSvgs';

interface LoveMeterSectionProps {
  onMaxBurst?: () => void;
}

export function LoveMeterSection({ onMaxBurst }: LoveMeterSectionProps) {
  const [level, setLevel] = useState(0);
  const [tapPulse, setTapPulse] = useState(false);

  const isInfinite = level > 100;
  const displayPct = Math.min(100, level);

  const message = useMemo(() => {
    let best = LOVE_METER_MESSAGES[0].text;
    for (const stage of LOVE_METER_MESSAGES) {
      if (level >= stage.min) best = stage.text;
    }
    return best;
  }, [level]);

  const handlePump = () => {
    setTapPulse(true);
    window.setTimeout(() => setTapPulse(false), 220);

    if (level >= 100 && level <= 100) {
      setLevel(999);
      playUnlockChime();
      onMaxBurst?.();
      window.setTimeout(() => onMaxBurst?.(), 350);
      return;
    }
    if (isInfinite) {
      playUnlockChime();
      onMaxBurst?.();
      return;
    }

    const next = Math.min(100, level + 15);
    setLevel(next);
    if (next === 100) {
      playUnlockChime();
      onMaxBurst?.();
    } else {
      playSparkleNote();
    }
  };

  return (
    <section
      id="lovemeter"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٧ · لعبة صغيرة</p>
        <h2
          className="font-display mt-2 text-3xl font-bold text-[#FFF0E8] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          مقياس حب يوسف ليكي
        </h2>
        <RoseDivider />
        <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF0E8]/76 sm:text-base">
          اضغطي على القلب السحري كذا مرة وشوفي هيوصل لحد فين.
        </p>

        <div className="glass-panel relative mx-auto mt-10 flex flex-col items-center overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12">
          {/* Ambient radial aura scaling with love level */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500"
            style={{
              background:
                'radial-gradient(circle, rgba(255,79,145,0.45) 0%, rgba(242,199,123,0.18) 45%, transparent 72%)',
              transform: `translate(-50%, -50%) scale(${0.65 + (displayPct / 100) * 0.85})`,
              opacity: 0.35 + (displayPct / 100) * 0.65,
            }}
          />

          {/* Interactive giant beating heart */}
          <button
            type="button"
            onClick={handlePump}
            aria-label="اضغطي لزيادة مقياس الحب"
            className={`relative z-10 flex h-36 w-36 items-center justify-center rounded-full transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#F2C77B] sm:h-40 sm:w-40 ${
              tapPulse ? 'scale-110' : 'hover:scale-105 active:scale-95'
            }`}
          >
            <svg
              viewBox="0 0 180 166"
              className="h-32 w-32 drop-shadow-[0_12px_34px_rgba(255,79,145,0.65)] sm:h-36 sm:w-36"
              fill="none"
            >
              <defs>
                <radialGradient id="meterHeartGrad" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor={isInfinite ? '#FFF6D6' : '#FFC4DA'} />
                  <stop offset="35%" stopColor={isInfinite ? '#F2C77B' : '#FF4F91'} />
                  <stop offset="78%" stopColor={isInfinite ? '#FF4F91' : '#A61854'} />
                  <stop offset="100%" stopColor="#420922" />
                </radialGradient>
              </defs>
              <path
                d="M90 156C84 150 18 104 18 54C18 28 38 10 62 10C75 10 85 17 90 28C95 17 105 10 118 10C142 10 162 28 162 54C162 104 96 150 90 156Z"
                fill="url(#meterHeartGrad)"
                stroke="#F2C77B"
                strokeWidth={isInfinite ? '3' : '2'}
              />
              <path
                d="M42 46C42 32 54 24 66 26C56 30 49 38 48 52C45 52 42 49 42 46Z"
                fill="#FFF0E8"
                opacity="0.48"
              />
            </svg>
            <span
              dir="ltr"
              className={`pointer-events-none absolute font-sans font-bold text-[#FFF0E8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] ${
                isInfinite ? 'text-4xl' : 'text-2xl tabular-nums'
              }`}
            >
              {isInfinite ? '∞' : `${displayPct}%`}
            </span>
          </button>

          {/* Horizontal glowing progress bar */}
          <div className="relative z-10 mt-8 h-3.5 w-full max-w-md overflow-hidden rounded-full border border-[#F2C77B]/25 bg-[#12040D]/80 p-0.5">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${isInfinite ? 100 : displayPct}%`,
                background: isInfinite
                  ? 'linear-gradient(90deg, #FF4F91 0%, #F2C77B 50%, #FFF0E8 100%)'
                  : 'linear-gradient(90deg, #FF9CBD 0%, #FF4F91 55%, #F2C77B 100%)',
                boxShadow: '0 0 18px rgba(255,79,145,0.75)',
              }}
            />
          </div>

          <p className="relative z-10 mt-6 min-h-[3.2rem] font-display text-2xl leading-relaxed text-[#FFF0E8] sm:text-3xl">
            {message}
          </p>

          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePump}
              className="min-h-[46px] rounded-full border border-[#F2C77B]/55 bg-gradient-to-r from-[#FF4F91] to-[#8C184A] px-7 py-2.5 text-sm font-semibold text-[#FFF0E8] shadow-[0_10px_24px_-8px_rgba(255,79,145,0.65)] transition hover:brightness-110 active:scale-95"
            >
              {isInfinite ? 'احتفلي تاني ♡' : 'زوّدي الحب'}
            </button>

            {level > 0 && (
              <button
                type="button"
                onClick={() => setLevel(0)}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#F2C77B]/28 bg-[#240818]/75 px-5 py-2.5 text-xs font-medium text-[#F2C77B] transition hover:border-[#F2C77B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>إعادة</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
