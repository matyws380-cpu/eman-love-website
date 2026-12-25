import { useEffect, useRef, useState } from 'react';
import { Film, Maximize2, Minimize2, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { playSparkleNote } from '../utils/soundFx';
import { SingleChibiSvg } from './ChibiCouple';
import { RoseDivider } from './RomanticSvgs';
import {
  GlowingButterflySvg,
  MagicKeyBirdSvg,
  MessengerBunnySvg,
} from './WorldCharacters';

interface FilmScene {
  id: number;
  title: string;
  subtitle: string;
  bg: string;
  durationSec: number;
}

const FILM_SCENES: FilmScene[] = [
  {
    id: 0,
    title: '١. مدينة الأحلام',
    subtitle: 'في مدينة خيالية مليئة بالأنوار، كان يوسف يمشي وحيدًا ينتظر نجمة تغيّر حياته.',
    bg: 'linear-gradient(180deg, #1B0928 0%, #4E1642 62%, #1C0617 100%)',
    durationSec: 6,
  },
  {
    id: 1,
    title: '٢. الرسالة الطائرة',
    subtitle: 'وفي لحظة هادئة، وصله الأرنب الصغير برسالة مضيئة مكتوب عليها اسم «إيمان».',
    bg: 'linear-gradient(180deg, #140E33 0%, #3E1A58 62%, #17061C 100%)',
    durationSec: 6,
  },
  {
    id: 2,
    title: '٣. رحلة البحث',
    subtitle: 'عبر حديقة الورود وطرق النجوم، قاده الطائر حامل المفتاح والفراشة المضيئة.',
    bg: 'linear-gradient(180deg, #270B2A 0%, #7C1E55 62%, #1A0617 100%)',
    durationSec: 6,
  },
  {
    id: 3,
    title: '٤. شاطئ القمر',
    subtitle: 'عند الموج الفضي وتحت القمر الكبير، لاحت أخيرًا ابتسامة دعسوقتي من بعيد.',
    bg: 'linear-gradient(180deg, #0D1C3A 0%, #274A7A 60%, #101428 100%)',
    durationSec: 6,
  },
  {
    id: 4,
    title: '٥. اللقاء تحت النجوم',
    subtitle: 'تلاقت الخطوات، وقدّم يوسف وردته لإيمان... وبدأت حكاية 24/03/2026.',
    bg: 'linear-gradient(180deg, #320D2D 0%, #8C235D 58%, #1C0616 100%)',
    durationSec: 6,
  },
  {
    id: 5,
    title: '٦. وعد لا ينتهي',
    subtitle: 'وتفتّحت السماء بالورود والقلوب الذهبية: «معاكي كل لحظة بتبقى فيلم مالوش نهاية».',
    bg: 'linear-gradient(180deg, #2B0D24 0%, #A6346B 56%, #140411 100%)',
    durationSec: 6,
  },
];

const TOTAL_SEC = FILM_SCENES.reduce((acc, s) => acc + s.durationSec, 0);

export function RomanticFilmSection() {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const filmContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = filmContainerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback safely if fullscreen API blocked in iframe
    }
  };

  const handleSkipScene = () => {
    const nextIdx = Math.min(FILM_SCENES.length - 1, Math.floor(elapsed / 6) + 1);
    setElapsed(nextIdx * 6);
    playSparkleNote();
  };

  const activeSceneIdx = Math.min(
    FILM_SCENES.length - 1,
    Math.floor(elapsed / 6)
  );
  const activeScene = FILM_SCENES[activeSceneIdx];
  const progressPct = Math.min(100, (elapsed / TOTAL_SEC) * 100);
  const isFinished = elapsed >= TOTAL_SEC;

  useEffect(() => {
    if (!isPlaying) return;
    if (elapsed >= TOTAL_SEC) {
      setIsPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        const next = Number((prev + 0.1).toFixed(2));
        if (Math.floor(next / 6) !== Math.floor(prev / 6) && next < TOTAL_SEC) {
          playSparkleNote();
        }
        return next >= TOTAL_SEC ? TOTAL_SEC : next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [isPlaying, elapsed]);

  const handleTogglePlay = () => {
    if (isFinished) {
      setElapsed(0);
      setIsPlaying(true);
      playSparkleNote();
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleReplay = () => {
    setElapsed(0);
    setIsPlaying(true);
    playSparkleNote();
  };

  const jumpToScene = (idx: number) => {
    setElapsed(idx * 6);
    setIsPlaying(true);
    playSparkleNote();
  };

  return (
    <section
      id="film"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#F2C77B]/90">
            <Film className="h-3.5 w-3.5" />
            <span>سينما عالمنا</span>
          </p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            حكايتنا.. فيلم لا ينتهي
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF0E8]/78 sm:text-base">
            فيلم كرتوني قصير من ٦ مشاهد متحركة يحكي إزاي بدأت حكاية يوسف وإيمان.
          </p>
        </div>

        {/* Animated Film Stage */}
        <div
          ref={filmContainerRef}
          className="glass-panel overflow-hidden rounded-[2rem] border border-[#F2C77B]/40 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]"
        >
          <div
            className="relative aspect-[16/10] w-full overflow-hidden transition-all duration-700 sm:aspect-[16/9]"
            style={{ background: activeScene.bg }}
          >
            {/* Letterbox Cinema Bars */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 z-30 h-5 bg-[#090209]/90 sm:h-7" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-5 bg-[#090209]/90 sm:h-7" />

            {/* Moving Camera Starfield */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                animation: isPlaying ? 'aurora-drift 10s ease-in-out infinite' : undefined,
              }}
            >
              {Array.from({ length: 26 }, (_, i) => (
                <span
                  key={i}
                  className="absolute rounded-full bg-[#FFF0E8]"
                  style={{
                    width: i % 3 === 0 ? 3 : 2,
                    height: i % 3 === 0 ? 3 : 2,
                    left: `${(i * 37) % 98}%`,
                    top: `${(i * 23) % 62}%`,
                    opacity: 0.35 + (i % 4) * 0.16,
                  }}
                />
              ))}
            </div>

            {/* Scene-Specific Animated Scenery & Characters */}
            <div
              key={activeScene.id}
              className="relative z-10 flex h-full w-full items-end justify-center pb-14 sm:pb-20"
              style={{ animation: 'reveal-up 550ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              {/* Luminous Moon on Beach / Ending scenes */}
              {(activeSceneIdx === 3 || activeSceneIdx === 4 || activeSceneIdx === 5) && (
                <div
                  aria-hidden="true"
                  className="absolute top-12 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full sm:h-40 sm:w-40"
                  style={{
                    background:
                      'radial-gradient(circle at 38% 34%, #FFF8EE 0%, #F7DFC0 55%, #C99658 100%)',
                    boxShadow: '0 0 80px 18px rgba(242,199,123,0.32)',
                  }}
                />
              )}

              {/* Ground waves or rose path */}
              <svg
                viewBox="0 0 1000 140"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full sm:h-36"
                aria-hidden="true"
              >
                <path
                  d={
                    activeSceneIdx === 3
                      ? 'M0 60Q125 32 250 60T500 60T750 60T1000 60V140H0Z'
                      : 'M0 78Q280 28 500 72T1000 58V140H0Z'
                  }
                  fill={activeSceneIdx === 3 ? '#1A3E68' : '#26081D'}
                />
                <path
                  d="M0 98Q260 66 520 96T1000 84V140H0Z"
                  fill={activeSceneIdx === 3 ? '#0F2544' : '#180513'}
                />
              </svg>

              {/* Animated Actors per Scene */}
              <div className="relative z-20 flex items-end justify-center gap-3 sm:gap-8">
                {activeSceneIdx === 0 && (
                  <>
                    <div style={{ animation: 'float-slow 2.8s ease-in-out infinite' }}>
                      <SingleChibiSvg character="yousef" wave className="h-28 w-24 sm:h-40 sm:w-32" />
                    </div>
                  </>
                )}

                {activeSceneIdx === 1 && (
                  <>
                    <div style={{ animation: 'float-slow 2.4s ease-in-out infinite' }}>
                      <SingleChibiSvg character="yousef" holdingLetter className="h-28 w-24 sm:h-40 sm:w-32" />
                    </div>
                    <div style={{ animation: 'float-tiny 2s ease-in-out infinite' }}>
                      <MessengerBunnySvg className="h-20 w-20 sm:h-28 sm:w-28" />
                    </div>
                  </>
                )}

                {activeSceneIdx === 2 && (
                  <>
                    <div className="mb-10" style={{ animation: 'float-slow 2.2s ease-in-out infinite' }}>
                      <MagicKeyBirdSvg className="h-20 w-20 sm:h-24 sm:w-24" />
                    </div>
                    <div style={{ animation: 'float-slow 2.5s ease-in-out infinite' }}>
                      <SingleChibiSvg character="yousef" holdingRose className="h-28 w-24 sm:h-40 sm:w-32" />
                    </div>
                    <div className="mb-8" style={{ animation: 'float-tiny 1.9s ease-in-out infinite' }}>
                      <GlowingButterflySvg className="h-16 w-16 sm:h-22 sm:w-22" />
                    </div>
                  </>
                )}

                {activeSceneIdx === 3 && (
                  <>
                    <SingleChibiSvg character="yousef" wave className="h-28 w-24 sm:h-36 sm:w-32" />
                    <div className="w-6 sm:w-14" />
                    <div style={{ animation: 'float-slow 3s ease-in-out infinite' }}>
                      <SingleChibiSvg character="eman" wave className="h-28 w-24 sm:h-36 sm:w-32" />
                    </div>
                  </>
                )}

                {(activeSceneIdx === 4 || activeSceneIdx === 5) && (
                  <>
                    <div style={{ animation: 'float-tiny 2.4s ease-in-out infinite' }}>
                      <GlowingButterflySvg className="h-14 w-14 sm:h-20 sm:w-20" />
                    </div>
                    <SingleChibiSvg
                      character="yousef"
                      holdingRose={activeSceneIdx === 4}
                      celebrating={activeSceneIdx === 5}
                      className="h-28 w-24 sm:h-40 sm:w-32"
                    />
                    <SingleChibiSvg
                      character="eman"
                      celebrating
                      className="h-28 w-24 sm:h-40 sm:w-32"
                    />
                    <div style={{ animation: 'float-tiny 2.4s ease-in-out 0.4s infinite' }}>
                      <MessengerBunnySvg className="h-16 w-16 sm:h-24 sm:w-24" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Scene Title Badge */}
            <div className="absolute right-4 top-8 z-20 rounded-full border border-[#F2C77B]/45 bg-[#12040D]/78 px-3.5 py-1 text-[11px] font-medium text-[#F2C77B] backdrop-blur-md sm:top-10">
              {activeScene.title}
            </div>

            {/* Subtitle Bar */}
            <div className="absolute inset-x-4 bottom-8 z-20 mx-auto max-w-2xl rounded-2xl border border-[#F2C77B]/25 bg-[#10040D]/80 px-4 py-2.5 text-center backdrop-blur-md sm:bottom-11 sm:px-6">
              <p className="font-display text-base leading-relaxed text-[#FFF0E8] sm:text-xl">
                {activeScene.subtitle}
              </p>
            </div>
          </div>

          {/* Progress Bar & Film Controls */}
          <div className="border-t border-[#F2C77B]/20 bg-[#140510]/92 px-4 py-4 sm:px-6">
            <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-[#FFF0E8]/12">
              <div
                className="h-full rounded-full bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F2C77B]/60 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-5 py-2 text-xs font-semibold text-[#FFF0E8] transition hover:brightness-110 active:scale-95"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isFinished ? 'إعادة الفيلم' : isPlaying ? 'إيقاف مؤقت' : 'تشغيل الفيلم'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSkipScene}
                  aria-label="تخطي للمشهد التالي"
                  title="تخطي للمشهد التالي"
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1E]/75 text-[#F2C77B] transition hover:border-[#F2C77B]"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="إعادة التشغيل من البداية"
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1E]/75 text-[#F2C77B] transition hover:border-[#F2C77B]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
                  title={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1E]/75 text-[#F2C77B] transition hover:border-[#F2C77B]"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              </div>

              <span className="text-xs tabular-nums text-[#F2C77B]/85" dir="ltr">
                00:{String(Math.floor(elapsed)).padStart(2, '0')} / 00:{TOTAL_SEC}
              </span>
            </div>

            {/* Scene Chapter Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {FILM_SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                    activeSceneIdx === idx
                      ? 'border-[#F2C77B] bg-[#3E102C] text-[#FFF0E8]'
                      : 'border-[#F2C77B]/18 bg-[#1E0816]/65 text-[#FFF0E8]/70 hover:text-[#FFF0E8]'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
