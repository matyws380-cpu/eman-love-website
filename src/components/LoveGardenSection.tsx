import { useState } from 'react';
import { Flower2, Moon, Sparkles, Sun, Sunrise } from 'lucide-react';
import { playGiftBurstChime, playSparkleNote } from '../utils/soundFx';
import { LadybugEmblem, RoseDivider, RoseSvg } from './RomanticSvgs';
import { GlowingButterflySvg } from './WorldCharacters';

type GardenMood = 'moonlight' | 'dawn' | 'gold';

interface GardenRose {
  id: string;
  label: string;
  x: string;
  y: string;
  message: string;
}

const GARDEN_ROSES: GardenRose[] = [
  {
    id: 'rose-smile',
    label: 'وردة الضحكة',
    x: '14%',
    y: '68%',
    message: 'أول ما تضحكي، كإن كل النور اللي في الحديقة دي ولّع في نفس اللحظة.',
  },
  {
    id: 'rose-calm',
    label: 'وردة السكينة',
    x: '31%',
    y: '58%',
    message: 'صوتك وكلامك هما المكان الهادي اللي قلبي بيرجع يرتاح فيه مهما كان اليوم طويل.',
  },
  {
    id: 'rose-dream',
    label: 'وردة الأحلام',
    x: '50%',
    y: '74%',
    message: 'كل حلم بتحلمي بيه يا إيمان، أنا أول واحد واقف في ضهرك وبيفرح ليكي من قلبه.',
  },
  {
    id: 'rose-memory',
    label: 'وردة الذكرى',
    x: '69%',
    y: '58%',
    message: 'تاريخ 24/03/2026 هو أول بذرة اتزرعت في أجمل حديقة في عمري كله.',
  },
  {
    id: 'rose-promise',
    label: 'وردة الأمان',
    x: '86%',
    y: '68%',
    message: 'دايمًا في صفّك، في الفرح قبل الزعل، وفي كل تفصيلة صغيرة بتعدي بينا.',
  },
];

const MOOD_STYLES: Record<GardenMood, { bg: string; label: string; Icon: typeof Moon }> = {
  moonlight: {
    bg: 'radial-gradient(ellipse at 50% 24%, #3D174A 0%, #1E0825 46%, #0D0312 100%)',
    label: 'ليل القمر',
    Icon: Moon,
  },
  dawn: {
    bg: 'radial-gradient(ellipse at 50% 22%, #8F2B63 0%, #441336 48%, #160515 100%)',
    label: 'فجر وردي',
    Icon: Sunrise,
  },
  gold: {
    bg: 'radial-gradient(ellipse at 50% 20%, #8A512A 0%, #4A1931 50%, #170614 100%)',
    label: 'شفق ذهبي',
    Icon: Sun,
  },
};

interface LoveGardenSectionProps {
  foundRoses: string[];
  secretFound: boolean;
  onFindRose: (roseId: string) => void;
  onFindSecret: () => void;
  onSecretBurst: () => void;
}

export function LoveGardenSection({
  foundRoses,
  secretFound,
  onFindRose,
  onFindSecret,
  onSecretBurst,
}: LoveGardenSectionProps) {
  const [mood, setMood] = useState<GardenMood>('moonlight');
  const [activeRose, setActiveRose] = useState<GardenRose | null>(null);
  const [showSecretModal, setShowSecretModal] = useState(false);

  const handleRoseClick = (rose: GardenRose) => {
    setActiveRose(rose);
    onFindRose(rose.id);
    playSparkleNote();
  };

  const handleLadybugClick = () => {
    if (!secretFound) {
      onFindSecret();
    }
    setShowSecretModal(true);
    playGiftBurstChime();
    onSecretBurst();
  };

  const allRosesFound = foundRoses.length >= GARDEN_ROSES.length;

  return (
    <section
      id="garden"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#F2C77B]/90">
            <Flower2 className="h-3.5 w-3.5" />
            <span>حديقة الحب السرية</span>
          </p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            حديقة الورود والفوانيس
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FFF0E8]/78 sm:text-base">
            غيّري إضاءة السماء، المسِي كل وردة تفتح لكِ سرها، ودوّري على «الدعسوقة السرية» المستخبية في الحديقة.
          </p>

          {/* Lighting Mood Switcher */}
          <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#F2C77B]/25 bg-[#1B0714]/80 p-1.5 backdrop-blur-md">
            {(Object.keys(MOOD_STYLES) as GardenMood[]).map((key) => {
              const { label, Icon } = MOOD_STYLES[key];
              const isActive = mood === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setMood(key);
                    playSparkleNote();
                  }}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] text-[#14050E] font-semibold'
                      : 'text-[#FFF0E8]/80 hover:bg-[#3A0E26]/65 hover:text-[#FFF0E8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Garden Canvas */}
        <div
          className="glass-panel relative min-h-[420px] w-full overflow-hidden rounded-[2rem] border border-[#F2C77B]/35 transition-all duration-1000 sm:min-h-[480px]"
          style={{ background: MOOD_STYLES[mood].bg }}
        >
          {/* Moon / Glow orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-8 h-28 w-28 -translate-x-1/2 rounded-full transition-all duration-1000 sm:h-36 sm:w-36"
            style={{
              background:
                mood === 'gold'
                  ? 'radial-gradient(circle, #FFF3CE 0%, #F2B56B 55%, rgba(242,181,107,0) 78%)'
                  : mood === 'dawn'
                    ? 'radial-gradient(circle, #FFEBF2 0%, #FF89B5 55%, rgba(255,137,181,0) 78%)'
                    : 'radial-gradient(circle, #FFF9F0 0%, #F2DFC4 55%, rgba(242,223,196,0) 78%)',
              boxShadow: '0 0 85px 22px rgba(242,199,123,0.22)',
            }}
          />

          {/* Floating Butterflies */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[16%] top-[24%]"
            style={{ animation: 'float-slow 3.2s ease-in-out infinite' }}
          >
            <GlowingButterflySvg className="h-12 w-12 sm:h-16 sm:w-16" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[18%] top-[28%]"
            style={{ animation: 'float-slow 3.8s ease-in-out 0.6s infinite' }}
          >
            <GlowingButterflySvg className="h-10 w-10 sm:h-14 sm:w-14" />
          </div>

          {/* Garden Lanterns hanging across top */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-around px-6">
            {[1, 2, 3, 4, 5].map((l) => (
              <div key={l} className="flex flex-col items-center">
                <span className="h-10 w-px bg-[#F2C77B]/45" />
                <span
                  className="h-6 w-4 rounded-full border border-[#F2C77B]/80 bg-gradient-to-b from-[#FFE6A8] to-[#FF8A5B] shadow-[0_0_24px_6px_rgba(242,199,123,0.45)]"
                  style={{ animation: `float-tiny ${2.4 + l * 0.25}s ease-in-out infinite` }}
                />
              </div>
            ))}
          </div>

          {/* Rolling Garden Silhouette, Trees, Bench & Fountain */}
          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] w-full"
          >
            {/* Distant hills */}
            <path d="M0 150Q300 70 600 135T1200 120V320H0Z" fill="#180615" opacity="0.72" />
            {/* Left & Right Stylized Garden Trees */}
            <g fill="#22081B">
              <rect x="65" y="120" width="16" height="90" />
              <circle cx="73" cy="100" r="56" />
              <rect x="1115" y="110" width="16" height="100" />
              <circle cx="1123" cy="92" r="58" />
            </g>
            {/* Glowing stone pathway */}
            <path d="M480 320L570 165H630L720 320Z" fill="rgba(242,199,123,0.16)" />
            {/* Enchanted Center Fountain */}
            <g transform="translate(600 158)">
              <ellipse cx="0" cy="40" rx="74" ry="16" fill="#2A0F28" stroke="#F2C77B" strokeWidth="1.5" strokeOpacity="0.55" />
              <ellipse cx="0" cy="36" rx="56" ry="10" fill="rgba(140,210,255,0.28)" />
              <rect x="-10" y="6" width="20" height="30" rx="4" fill="#3D1633" stroke="#F2C77B" strokeOpacity="0.45" />
              <ellipse cx="0" cy="6" rx="28" ry="7" fill="#3A1531" stroke="#F2C77B" strokeOpacity="0.65" />
              <path d="M0 6Q-18 -26 -30 30" stroke="#A6E0FF" strokeWidth="1.8" opacity="0.65" fill="none" />
              <path d="M0 6Q18 -26 30 30" stroke="#A6E0FF" strokeWidth="1.8" opacity="0.65" fill="none" />
            </g>
            {/* Foreground velvet meadow */}
            <path d="M0 210Q350 185 600 225T1200 205V320H0Z" fill="#1A0614" />
          </svg>

          {/* 5 Interactive Blooming Roses */}
          {GARDEN_ROSES.map((rose) => {
            const discovered = foundRoses.includes(rose.id);
            const selected = activeRose?.id === rose.id;
            return (
              <button
                key={rose.id}
                type="button"
                onClick={() => handleRoseClick(rose)}
                style={{ left: rose.x, top: rose.y }}
                aria-label={rose.label}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-300 hover:scale-110 focus-visible:ring-2 focus-visible:ring-[#F2C77B]"
              >
                <span
                  className={`rounded-full p-1 transition ${
                    selected
                      ? 'shadow-[0_0_28px_8px_rgba(255,79,145,0.65)] scale-110'
                      : discovered
                        ? 'shadow-[0_0_18px_4px_rgba(242,199,123,0.45)]'
                        : 'opacity-90 group-hover:shadow-[0_0_20px_6px_rgba(255,79,145,0.5)]'
                  }`}
                >
                  <RoseSvg className="h-12 w-12 sm:h-14 sm:w-14" />
                </span>
                <span className="mt-0.5 rounded-full bg-[#13050F]/80 px-2 py-0.5 text-[10px] font-medium text-[#FFF0E8] whitespace-nowrap backdrop-blur-sm">
                  {discovered ? `✓ ${rose.label}` : rose.label}
                </span>
              </button>
            );
          })}

          {/* Hidden Secret Ladybug Easter Egg tucked near right tree */}
          <button
            type="button"
            onClick={handleLadybugClick}
            aria-label="دعسوقة سرية"
            title="اضغطي هنا!"
            className="absolute bottom-6 left-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F2C77B]/30 bg-[#1B0714]/60 opacity-65 transition-all hover:scale-125 hover:opacity-100 hover:border-[#F2C77B]"
            style={{ animation: 'float-tiny 3.5s ease-in-out infinite' }}
          >
            <LadybugEmblem className="h-6 w-6" />
          </button>

          {/* Progress counter badge */}
          <div className="absolute right-4 top-4 z-20 rounded-full border border-[#F2C77B]/35 bg-[#12040D]/75 px-3.5 py-1.5 text-[11px] font-medium text-[#F2C77B] backdrop-blur-md">
            الورود المكتشفة: {foundRoses.length} / {GARDEN_ROSES.length}
            {allRosesFound ? ' · مكتملة' : ''}
          </div>
        </div>

        {/* Active Rose Whispered Message Card */}
        {activeRose && (
          <div
            key={activeRose.id}
            className="glass-panel mx-auto mt-5 max-w-2xl rounded-3xl border border-[#F2C77B]/45 p-6 text-center"
            style={{ animation: 'reveal-up 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2C77B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{activeRose.label}</span>
            </p>
            <p className="font-display mt-2 text-2xl leading-relaxed text-[#FFF0E8]">
              «{activeRose.message}»
            </p>
          </div>
        )}
      </div>

      {/* Secret Ladybug Easter Egg Modal */}
      {showSecretModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090208]/85 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="السر المخفي لدعسوقتي"
          onClick={() => setShowSecretModal(false)}
        >
          <div
            className="glass-panel w-full max-w-md rounded-3xl border border-[#F2C77B]/60 p-8 text-center"
            style={{ animation: 'reveal-up 360ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#F2C77B]/55 bg-[#3A0E26]">
              <LadybugEmblem className="h-10 w-10" />
            </div>
            <p className="text-xs font-semibold text-[#F2C77B]">مفاجأة سرية اكتشفتيها!</p>
            <h3 className="font-display mt-1 text-3xl font-bold text-[#FFF0E8]">
              لقيتي الدعسوقة المخبية
            </h3>
            <p className="font-display mt-4 text-xl leading-relaxed text-[#FFF0E8]/92">
              لإنك مهتمة بالتفاصيل الصغيرة... حبيت أقولك إني بعشق تفاصيلك كلها، وإنتِ أجمل سر حلو في حياتي يا إيمان.
            </p>
            <button
              type="button"
              onClick={() => setShowSecretModal(false)}
              className="mt-6 rounded-full border border-[#F2C77B]/65 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-7 py-2.5 text-sm font-semibold text-[#FFF0E8]"
            >
              إغلاق والعودة للحديقة
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
