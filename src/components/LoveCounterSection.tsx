import { useEffect, useState } from 'react';
import { START_DATE, STORY_MILESTONES } from '../data/content';
import { RoseDivider } from './RomanticSvgs';

interface TimeDiff {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcDiff(nowMs: number): TimeDiff {
  const startMs = START_DATE.getTime();
  const totalSec = Math.floor(Math.abs(nowMs - startMs) / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

export function LoveCounterSection() {
  const [diff, setDiff] = useState<TimeDiff>(() => calcDiff(Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setDiff(calcDiff(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'يوم', value: String(diff.days) },
    { label: 'ساعة', value: String(diff.hours).padStart(2, '0') },
    { label: 'دقيقة', value: String(diff.minutes).padStart(2, '0') },
    { label: 'ثانية', value: String(diff.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="story"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs tracking-wide text-[#F2C77B]/90">٠١ · حكايتنا</p>
        <h2
          className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          حكايتنا التي لا تنتهي
        </h2>
        <RoseDivider />
        <p className="mt-3 text-sm text-[#FF9CBD] sm:text-base">
          بدأت يوم 24 مارس 2026... ومكملة في قلبي على طول
        </p>

        {/* Live Counter Grid */}
        <div
          className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5"
          aria-live="off"
          aria-label="العداد الزمني لحكايتنا"
        >
          {units.map((u) => (
            <div
              key={u.label}
              className="glass-panel relative overflow-hidden rounded-3xl px-4 py-6 sm:py-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#F2C77B]/65 to-transparent"
              />
              <span
                dir="ltr"
                className="block font-sans text-4xl font-bold tabular-nums text-[#FFF0E8] drop-shadow-[0_0_18px_rgba(255,79,145,0.35)] sm:text-5xl"
              >
                {u.value}
              </span>
              <span className="mt-2 block text-xs font-medium text-[#F2C77B]/90 sm:text-sm">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        {/* Cinematic Golden-Line Timeline */}
        <div className="relative mx-auto mt-16 max-w-4xl text-right">
          {/* Connecting Golden Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-5 top-0 w-px bg-gradient-to-b from-transparent via-[#F2C77B]/60 to-transparent md:right-1/2 md:translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-12">
            {STORY_MILESTONES.map((ms, idx) => {
              const isLeft = idx % 2 === 1;
              return (
                <div
                  key={ms.id}
                  className={`relative flex flex-col pr-12 md:w-1/2 md:pr-0 ${
                    isLeft
                      ? 'md:mr-auto md:pl-10 md:text-right'
                      : 'md:ml-auto md:pr-10 md:text-right'
                  }`}
                >
                  {/* Golden node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute right-3.5 top-6 h-3.5 w-3.5 rounded-full border-2 border-[#FFF0E8] bg-gradient-to-br from-[#F2C77B] to-[#FF4F91] shadow-[0_0_16px_rgba(242,199,123,0.85)] md:top-1/2 md:-translate-y-1/2 ${
                      isLeft ? 'md:-right-[7px]' : 'md:-left-[7px] md:right-auto'
                    }`}
                  />

                  <div className="glass-panel group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-[#F2C77B]/55">
                    <div className="relative h-40 w-full overflow-hidden sm:h-44">
                      <img
                        src={ms.image}
                        alt={ms.title}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          ms.objectPosition === 'upper'
                            ? 'object-[50%_22%]'
                            : ms.objectPosition === 'top'
                              ? 'object-top'
                              : 'object-center'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#180612] via-[#180612]/25 to-transparent" />
                      <span className="absolute bottom-3 right-4 text-xs font-medium text-[#F2C77B]">
                        {ms.tag}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="font-display text-2xl font-bold text-[#FFF0E8]">
                        {ms.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#FFF0E8]/80">
                        {ms.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
