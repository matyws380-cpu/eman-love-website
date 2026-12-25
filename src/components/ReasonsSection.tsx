import { useState } from 'react';
import { REASONS_CARDS } from '../data/content';
import { playSparkleNote, playUnlockChime } from '../utils/soundFx';
import { ReasonMotifSvg, RoseDivider } from './RomanticSvgs';

interface ReasonsSectionProps {
  onAllOpened?: () => void;
}

export function ReasonsSection({ onAllOpened }: ReasonsSectionProps) {
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});
  const [seenIds, setSeenIds] = useState<Record<number, boolean>>({});
  const [celebrated, setCelebrated] = useState(false);

  const openedCount = Object.keys(seenIds).length;
  const total = REASONS_CARDS.length;
  const allSeen = openedCount === total;

  const toggleCard = (id: number) => {
    const nextFlipped = !flippedIds[id];
    setFlippedIds((prev) => ({ ...prev, [id]: nextFlipped }));

    if (nextFlipped) {
      const nextSeen = { ...seenIds, [id]: true };
      const count = Object.keys(nextSeen).length;
      setSeenIds(nextSeen);
      if (count === total && !celebrated) {
        setCelebrated(true);
        playUnlockChime();
        onAllOpened?.();
      } else {
        playSparkleNote();
      }
    }
  };

  return (
    <section
      id="reasons"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٣ · تفاصيل صغيرة</p>
          <h2
            className="font-display mt-2 text-3xl font-bold text-[#FFF0E8] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            أسباب حبي ليكي
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF0E8]/75 sm:text-base">
            اضغطي على أي بطاقة علشان تتقلب وتقرأي اللي جواها.
          </p>

          {/* Quiet editorial progress indicator */}
          <div className="mx-auto mt-5 flex max-w-xs flex-col items-center gap-2">
            <span className="text-xs tabular-nums text-[#FF9CBD]/90">
              {allSeen
                ? 'قرأتي كل الأسباب... ولسه في قلبي أكتر بكتير ♡'
                : `فتحتي ${openedCount} من ${total}`}
            </span>
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#FFF0E8]/12">
              <div
                className="h-full rounded-full bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] transition-all duration-500 ease-out"
                style={{ width: `${(openedCount / total) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {REASONS_CARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const isSeen = Boolean(seenIds[card.id]);
            return (
              <div key={card.id} className="perspective-1200 h-[214px] w-full sm:h-[228px]">
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${card.title} — اضغطي لقلب البطاقة`}
                  className="preserve-3d relative h-full w-full rounded-3xl text-center transition-transform duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#F2C77B]"
                  style={{
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front Face */}
                  <div
                    className={`backface-hidden glass-panel absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-3xl p-6 transition hover:-translate-y-1 hover:border-[#F2C77B]/55 ${
                      isSeen ? 'border-[#F2C77B]/38' : ''
                    }`}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F2C77B]/20 bg-[#1B0714]/70">
                      <ReasonMotifSvg motif={card.motif} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#FFF0E8]">
                      {card.title}
                    </h3>
                    <span className="text-[11px] text-[#FF9CBD]/75">
                      {isSeen ? 'اتفتحت · اضغطي تاني' : 'اضغطي للفتح'}
                    </span>
                  </div>

                  {/* Back Face */}
                  <div
                    className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-[#F2C77B]/55 p-6 text-center shadow-[0_24px_50px_-18px_rgba(255,79,145,0.45)]"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(102, 20, 58, 0.96) 0%, rgba(42, 10, 29, 0.98) 100%)',
                    }}
                  >
                    <p className="font-display text-lg font-bold text-[#F2C77B]">
                      {card.title}
                    </p>
                    <p className="text-sm leading-relaxed text-[#FFF0E8]/94">
                      {card.message}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
