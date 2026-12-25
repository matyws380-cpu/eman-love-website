import { useState } from 'react';
import { Compass, Gift, RotateCcw, Sparkles } from 'lucide-react';
import { ART_ASSETS, FINALE_SIGNATURE, FINALE_TITLE, REAL_MEDIA } from '../data/content';
import { playGiftBurstChime } from '../utils/soundFx';
import { IllustratedChibi } from './ChibiCouple';
import { CornerFlourish, LuminousMoon, RoseDivider, RoseSvg } from './RomanticSvgs';
import { GlowingButterflySvg, MessengerBunnySvg } from './WorldCharacters';

interface FinaleSectionProps {
  onRestart: () => void;
  onBackToWorld?: () => void;
  onOpenBonusSurprise?: () => void;
}

export function FinaleSection({
  onRestart,
  onBackToWorld,
  onOpenBonusSurprise,
}: FinaleSectionProps) {
  const [bonusOpened, setBonusOpened] = useState(false);

  const handleBonus = () => {
    setBonusOpened(true);
    playGiftBurstChime();
    onOpenBonusSurprise?.();
  };

  return (
    <section
      id="finale"
      className="reveal-section relative overflow-hidden px-4 pb-28 pt-20 sm:px-6 sm:pb-32 sm:pt-28"
    >
      {/* Background luminous moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 opacity-55"
      >
        <LuminousMoon className="h-64 w-64 sm:h-80 sm:w-80" />
      </div>

      {/* Starlight Constellation Heart behind couple */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 260"
        className="pointer-events-none absolute left-1/2 top-16 h-64 w-80 -translate-x-1/2 opacity-55 sm:h-72 sm:w-96"
        fill="none"
      >
        <polyline
          points="160,235 90,170 48,110 68,58 118,46 160,88 202,46 252,58 272,110 230,170 160,235"
          stroke="rgba(242,199,123,0.52)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        {[
          [160, 235],
          [90, 170],
          [48, 110],
          [68, 58],
          [118, 46],
          [160, 88],
          [202, 46],
          [252, 58],
          [272, 110],
          [230, 170],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 0 || i === 5 ? 3.5 : 2.4}
            fill={i % 2 === 0 ? '#F2C77B' : '#FF9CBD'}
            style={{
              animation: `float-tiny ${2.6 + (i % 3) * 0.6}s ease-in-out ${i * 0.14}s infinite`,
            }}
          />
        ))}
      </svg>

      {/* Framing roses & cameos */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 right-4 hidden opacity-70 md:block lg:right-12">
        <RoseSvg className="h-24 w-24 -rotate-12" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 left-4 hidden opacity-70 md:block lg:left-12">
        <RoseSvg className="h-24 w-24 rotate-12 scale-x-[-1]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="mb-2 text-xs tracking-wide text-[#F2C77B]/90">الخاتمة السينمائية</p>

        <div className="mb-4 flex items-center justify-center gap-3 sm:gap-5">
          <div className="hidden sm:block" style={{ animation: 'float-slow 3.1s ease-in-out infinite' }}>
            <MessengerBunnySvg className="h-20 w-20" />
          </div>
          <div className="relative flex items-center justify-center">
            <CornerFlourish className="pointer-events-none absolute -right-4 -top-4 h-8 w-8" />
            <CornerFlourish className="pointer-events-none absolute -left-4 -bottom-4 h-8 w-8 -scale-x-100 -scale-y-100" />
            <div className="h-40 w-40 overflow-hidden rounded-full border-2 border-[#F2C77B] bg-[#180511] shadow-[0_0_52px_-8px_rgba(255,79,145,0.65)] sm:h-48 sm:w-48">
              <img
                src={REAL_MEDIA.coupleTogether}
                alt="يوسف وإيمان"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-2 -left-2 h-14 w-14 overflow-hidden rounded-full border-2 border-[#F2C77B] bg-[#180511] shadow-xl sm:h-16 sm:w-16">
              <img
                src={REAL_MEDIA.heartHands}
                alt="قلب بإيدينا"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="hidden md:block">
            <IllustratedChibi
              src={ART_ASSETS.chibiEmbrace}
              alt="يوسف وإيمان"
              fallbackScene="finale"
              className="w-36"
            />
          </div>
          <div className="hidden sm:block" style={{ animation: 'float-tiny 2.4s ease-in-out infinite' }}>
            <GlowingButterflySvg className="h-20 w-20" />
          </div>
        </div>

        <h2
          className="text-gold-shimmer font-display text-3xl font-bold leading-snug sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          {FINALE_TITLE}
        </h2>

        <RoseDivider />

        <p className="mt-4 max-w-2xl font-display text-xl leading-relaxed text-[#FFF0E8]/95 sm:text-2xl md:text-3xl">
          «بعض الحكايات لا تنتهي.. لأنها تعيش داخل القلب»
        </p>

        <p className="mt-5 font-display text-2xl font-bold text-[#FF9CBD] sm:text-3xl">
          {FINALE_SIGNATURE}
        </p>
        <p className="font-script mt-1 text-3xl text-[#F2C77B]" dir="ltr">
          Forever starts with us · 24/03/2026
        </p>

        {bonusOpened && (
          <div
            className="glass-panel mt-7 max-w-xl rounded-2xl border border-[#F2C77B]/55 px-6 py-5"
            style={{ animation: 'reveal-up 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F2C77B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>مفاجأة الخاتمة السرية</span>
            </p>
            <p className="font-display mt-2 text-xl leading-relaxed text-[#FFF0E8]">
              لو الدنيا كلها اتغيرت، هتفضلي دايمًا أغلى دعوة في صلاتي وأول فرحة في يومي وأحلى نعمة في حياتي يا إيمان.
            </p>
          </div>
        )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F2C77B]/45 bg-[#2A0A1E]/80 px-6 py-3 text-sm font-semibold text-[#FFF0E8] backdrop-blur-md transition hover:border-[#F2C77B] hover:bg-[#42102C] active:scale-95"
          >
            <RotateCcw className="h-4 w-4 text-[#F2C77B]" />
            <span>إعادة الرحلة</span>
          </button>

          {onBackToWorld && (
            <button
              type="button"
              onClick={onBackToWorld}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F2C77B]/45 bg-[#2A0A1E]/80 px-6 py-3 text-sm font-semibold text-[#FFF0E8] backdrop-blur-md transition hover:border-[#F2C77B] hover:bg-[#42102C] active:scale-95"
            >
              <Compass className="h-4 w-4 text-[#FF9CBD]" />
              <span>العودة إلى عالمنا</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleBonus}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F2C77B]/70 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-6 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_12px_28px_-8px_rgba(255,79,145,0.65)] transition hover:brightness-110 active:scale-95"
          >
            <Gift className="h-4 w-4 text-[#FFE6A8]" />
            <span>فتح مفاجأة جديدة</span>
          </button>
        </div>
      </div>
    </section>
  );
}
