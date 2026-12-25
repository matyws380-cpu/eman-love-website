import { useState } from 'react';
import { X } from 'lucide-react';
import { MOOD_LETTERS, type MoodLetter } from '../data/content';
import { playSealBreakChime, playSparkleNote } from '../utils/soundFx';
import { ReasonMotifSvg, RoseDivider } from './RomanticSvgs';

interface MoodLettersSectionProps {
  onOpenBurst?: () => void;
  readIds?: string[];
  onRead?: (id: string) => void;
}

export function MoodLettersSection({ onOpenBurst, readIds = [], onRead }: MoodLettersSectionProps) {
  const [activeLetter, setActiveLetter] = useState<MoodLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});

  const openLetter = (letter: MoodLetter) => {
    setActiveLetter(letter);
    setOpenedIds((prev) => ({ ...prev, [letter.id]: true }));
    onRead?.(letter.id);
    playSealBreakChime();
    onOpenBurst?.();
  };

  const closeLetter = () => {
    playSparkleNote();
    setActiveLetter(null);
  };

  return (
    <section
      id="moods"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٤ · رسائل حسب المود</p>
          <h2
            className="font-display mt-2 text-3xl font-bold text-[#FFF0E8] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            افتحيها لما...
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF0E8]/76 sm:text-base">
            اختاري الحالة اللي إنتي حاسة بيها دلوقتي، وجوّا كل ظرف كلمة مخصوصة من يوسف ليكي.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {MOOD_LETTERS.map((item) => {
            const wasOpened = Boolean(openedIds[item.id] || readIds.includes(item.id));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openLetter(item)}
                className="glass-panel group relative flex min-h-[172px] flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl p-6 text-center transition duration-300 hover:-translate-y-1.5 hover:border-[#F2C77B]/60"
              >
                {/* Delicate diagonal envelope fold accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 120"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full opacity-35 transition-opacity group-hover:opacity-65"
                >
                  <path
                    d="M0 0L160 88L320 0"
                    stroke="#F2C77B"
                    strokeWidth="1.2"
                    fill="rgba(255,79,145,0.06)"
                  />
                </svg>

                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F2C77B]/25 bg-[#1B0613]/75 transition-transform duration-300 group-hover:scale-110">
                  <ReasonMotifSvg motif={item.motif} />
                </div>

                <h3 className="relative z-10 font-display text-2xl font-bold text-[#FFF0E8]">
                  {item.label}
                </h3>

                <p className="relative z-10 text-xs text-[#FF9CBD]/85">
                  {wasOpened ? 'قرأتيها · اضغطي لإعادتها' : item.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Intimate Mood Envelope Modal */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090208]/82 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label={activeLetter.label}
          onClick={closeLetter}
        >
          <div
            className="letter-paper relative w-full max-w-xl rounded-3xl p-7 text-center sm:p-10"
            style={{ animation: 'reveal-up 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C9964D]/35"
            />
            <button
              type="button"
              onClick={closeLetter}
              aria-label="إغلاق"
              className="absolute left-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#8C184A]/25 bg-white/65 text-[#4A1230] transition hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9964D]/45 bg-[#3B0C24]">
              <ReasonMotifSvg motif={activeLetter.motif} />
            </div>

            <p className="relative z-10 text-xs font-medium text-[#A61854]">
              {activeLetter.subtitle}
            </p>
            <h3 className="relative z-10 font-display mt-1 text-3xl font-bold text-[#3B0C24]">
              {activeLetter.label}
            </h3>

            <p className="relative z-10 mt-6 font-display text-[22px] leading-[2] text-[#2E0B1D] sm:text-2xl sm:leading-[2.05]">
              {activeLetter.message}
            </p>

            <p className="relative z-10 mt-6 font-display text-lg font-bold text-[#8C184A]">
              من يوسف لدعسوقتي ♡
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
