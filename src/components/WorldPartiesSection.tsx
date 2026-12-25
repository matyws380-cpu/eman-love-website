import { useState } from 'react';
import { Cake, Crown, PartyPopper, Sparkles } from 'lucide-react';
import { playGiftBurstChime, playSparkleNote } from '../utils/soundFx';
import { SingleChibiSvg } from './ChibiCouple';
import { RoseDivider } from './RomanticSvgs';
import {
  CastleGuardSvg,
  GlowingButterflySvg,
  LittleWitchSvg,
  MessengerBunnySvg,
  StarDancerSvg,
} from './WorldCharacters';

type PartyKey = 'stars' | 'birthday' | 'palace' | 'butterflies';

interface WorldPartiesSectionProps {
  onPartyBurst: () => void;
}

const PARTIES: Array<{ key: PartyKey; label: string; Icon: typeof PartyPopper }> = [
  { key: 'stars', label: 'حفلة تحت النجوم', Icon: Sparkles },
  { key: 'birthday', label: 'حفلة عيد ميلاد', Icon: Cake },
  { key: 'palace', label: 'حفلة القصر', Icon: Crown },
  { key: 'butterflies', label: 'حفلة الفراشات', Icon: PartyPopper },
];

export function WorldPartiesSection({ onPartyBurst }: WorldPartiesSectionProps) {
  const [party, setParty] = useState<PartyKey>('stars');
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const allBlownOut = candlesLit.every((lit) => !lit);

  const toggleCandle = (idx: number) => {
    playSparkleNote();
    setCandlesLit((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      if (next.every((v) => !v)) {
        playGiftBurstChime();
        onPartyBurst();
      }
      return next;
    });
  };

  const triggerCheer = () => {
    setCelebrationCount((c) => c + 1);
    playGiftBurstChime();
    onPartyBurst();
  };

  const stageBg: Record<PartyKey, string> = {
    stars: 'linear-gradient(180deg, #100E2E 0%, #3E1547 58%, #150516 100%)',
    birthday: 'linear-gradient(180deg, #2D0D2A 0%, #7C1E58 58%, #1C0518 100%)',
    palace: 'linear-gradient(180deg, #2B170A 0%, #73441D 56%, #1B090C 100%)',
    butterflies: 'linear-gradient(180deg, #141038 0%, #4E2270 58%, #15061D 100%)',
  };

  return (
    <section
      id="parties"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#F2C77B]/90">
            <PartyPopper className="h-3.5 w-3.5" />
            <span>احتفالات عالمنا</span>
          </p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            حفلات عالمنا
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF0E8]/78 sm:text-base">
            أربع حفلات متحركة كل الشخصيات بتحتفل فيها بيكي يا دعسوقتي.
          </p>
        </div>

        {/* Party Selector Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {PARTIES.map(({ key, label, Icon }) => {
            const active = party === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setParty(key);
                  playSparkleNote();
                }}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  active
                    ? 'border-[#F2C77B] bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] text-[#14050E] font-semibold'
                    : 'border-[#F2C77B]/25 bg-[#1B0714]/75 text-[#FFF0E8]/80 hover:border-[#F2C77B]/55'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Animated Party Stage */}
        <div
          className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#F2C77B]/40 p-6 sm:p-10 transition-all duration-700"
          style={{ background: stageBg[party] }}
        >
          {/* Floating String Lights / Balloons */}
          <div aria-hidden="true" className="pointer-events-none flex justify-around pb-4">
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                className="h-3 w-3 rounded-full shadow-[0_0_16px_4px_rgba(242,199,123,0.5)]"
                style={{
                  backgroundColor: i % 3 === 0 ? '#F2C77B' : i % 2 === 0 ? '#FF4F91' : '#FF9CBD',
                  animation: `float-tiny ${1.8 + (i % 3) * 0.4}s ease-in-out ${i * 0.12}s infinite`,
                }}
              />
            ))}
          </div>

          <div key={party} style={{ animation: 'reveal-up 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
            {/* PARTY 1: Under the Stars */}
            {party === 'stars' && (
              <div className="flex flex-col items-center text-center">
                <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6">
                  <div style={{ animation: 'float-slow 2s ease-in-out infinite' }}>
                    <StarDancerSvg className="h-24 w-24 sm:h-28 sm:w-28" />
                  </div>
                  <div style={{ animation: 'float-slow 2.2s ease-in-out 0.2s infinite' }}>
                    <SingleChibiSvg character="yousef" celebrating className="h-28 w-24 sm:h-36 sm:w-28" />
                  </div>
                  <div style={{ animation: 'float-slow 2.2s ease-in-out 0.4s infinite' }}>
                    <SingleChibiSvg character="eman" celebrating className="h-28 w-24 sm:h-36 sm:w-28" />
                  </div>
                  <div style={{ animation: 'float-slow 1.9s ease-in-out 0.1s infinite' }}>
                    <MessengerBunnySvg className="h-20 w-20 sm:h-24 sm:w-24" />
                  </div>
                </div>
                <h3 className="font-display mt-5 text-3xl font-bold text-[#FFF0E8]">
                  حفلة ساهرة تحت النجوم
                </h3>
                <p className="mt-2 max-w-lg text-sm text-[#FFF0E8]/85">
                  كل الأصحاب والنجوم متجمعين علشان يحتفلوا بضحكة إيمان اللي بتنور ليلنا.
                </p>
              </div>
            )}

            {/* PARTY 2: Birthday Party with interactive 3D-style Cake & Candles */}
            {party === 'birthday' && (
              <div className="flex flex-col items-center text-center">
                {/* Interactive Cake SVG */}
                <div className="relative mb-4 flex flex-col items-center">
                  {/* Candles row */}
                  <div className="mb-[-6px] flex items-end gap-4 z-10">
                    {candlesLit.map((lit, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleCandle(idx)}
                        aria-label={lit ? `اطفئي الشمعة ${idx + 1}` : `ولّعي الشمعة ${idx + 1}`}
                        className="flex flex-col items-center transition hover:scale-110"
                      >
                        <span
                          className={`mb-1 h-4 w-3 rounded-full transition-all duration-300 ${
                            lit
                              ? 'bg-gradient-to-t from-[#FF8C00] via-[#FFE066] to-[#FFF] shadow-[0_0_16px_5px_rgba(255,210,80,0.8)] opacity-100 scale-100'
                              : 'opacity-0 scale-0'
                          }`}
                        />
                        <span className="h-9 w-2.5 rounded-t-sm border border-[#F2C77B]/60 bg-gradient-to-b from-[#FF9CBD] to-[#FF4F91]" />
                      </button>
                    ))}
                  </div>
                  {/* Layered Cake */}
                  <div className="h-10 w-40 rounded-t-2xl border-2 border-[#F2C77B]/70 bg-gradient-to-b from-[#FFF0E8] to-[#FFD1E3] shadow-lg" />
                  <div className="-mt-1 h-14 w-56 rounded-b-3xl rounded-t-lg border-2 border-[#F2C77B]/75 bg-gradient-to-b from-[#FF6EA6] to-[#9E1C52] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)] flex items-center justify-center">
                    <span className="font-display text-lg font-bold text-[#FFF7EE]">
                      إيمان ♡
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-center gap-4">
                  <SingleChibiSvg character="yousef" celebrating className="h-24 w-20 sm:h-28 sm:w-24" />
                  <SingleChibiSvg character="eman" celebrating className="h-24 w-20 sm:h-28 sm:w-24" />
                  <LittleWitchSvg className="h-20 w-20 sm:h-24 sm:w-24" />
                </div>

                <h3 className="font-display mt-4 text-3xl font-bold text-[#FFF0E8]">
                  {allBlownOut ? 'اتمنيتي أمنية؟ كل سنة وإنتِ منورة حياتي!' : 'اضغطي على الشموع علشان تطفّيها وتتمني أمنية'}
                </h3>
                {allBlownOut && (
                  <button
                    type="button"
                    onClick={() => setCandlesLit([true, true, true, true, true])}
                    className="mt-3 rounded-full border border-[#F2C77B]/50 bg-[#2A0A1E]/80 px-5 py-1.5 text-xs text-[#F2C77B]"
                  >
                    إعادة إشعال الشموع
                  </button>
                )}
              </div>
            )}

            {/* PARTY 3: Golden Palace Ball */}
            {party === 'palace' && (
              <div className="flex flex-col items-center text-center">
                <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-7">
                  <CastleGuardSvg className="h-24 w-24" />
                  <div style={{ animation: 'float-slow 2.4s ease-in-out infinite' }}>
                    <SingleChibiSvg character="yousef" holdingRose className="h-28 w-24 sm:h-36 sm:w-28" />
                  </div>
                  <div style={{ animation: 'float-slow 2.4s ease-in-out 0.25s infinite' }}>
                    <SingleChibiSvg character="eman" celebrating className="h-28 w-24 sm:h-36 sm:w-28" />
                  </div>
                  <StarDancerSvg className="h-24 w-24" />
                </div>
                <h3 className="font-display mt-5 text-3xl font-bold text-[#FFE6A8]">
                  حفلة القصر الذهبي الملكية
                </h3>
                <p className="mt-2 max-w-lg text-sm text-[#FFF0E8]/85">
                  في قصر الأحلام، أميرة الليلة هي إيمان... والجميع بيحيي وجودها الجميل.
                </p>
              </div>
            )}

            {/* PARTY 4: Glowing Butterflies Gala */}
            {party === 'butterflies' && (
              <div className="flex flex-col items-center text-center">
                <div className="relative flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                  <div style={{ animation: 'float-tiny 1.7s ease-in-out infinite' }}>
                    <GlowingButterflySvg className="h-16 w-16 sm:h-20 sm:w-20" />
                  </div>
                  <SingleChibiSvg character="eman" celebrating className="h-28 w-24 sm:h-36 sm:w-28" />
                  <LittleWitchSvg className="h-24 w-24" />
                  <div style={{ animation: 'float-tiny 1.9s ease-in-out 0.3s infinite' }}>
                    <GlowingButterflySvg className="h-16 w-16 sm:h-20 sm:w-20" />
                  </div>
                </div>
                <h3 className="font-display mt-5 text-3xl font-bold text-[#FFF0E8]">
                  حفلة الفراشات المضيئة
                </h3>
                <p className="mt-2 max-w-lg text-sm text-[#FFF0E8]/85">
                  سرب من الفراشات الوردية والذهبية بيدور حواليكي وبيكتب في الهوا «بحبك يا دعسوقتي».
                </p>
              </div>
            )}
          </div>

          {/* Celebrate Button */}
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={triggerCheer}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F2C77B]/70 bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] px-7 py-2.5 text-sm font-bold text-[#14050E] shadow-[0_12px_30px_-8px_rgba(242,199,123,0.65)] transition hover:brightness-110 active:scale-95"
            >
              <PartyPopper className="h-4 w-4" />
              <span>أطلقي احتفال وشرارات{celebrationCount > 0 ? ` (${celebrationCount})` : ''}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
