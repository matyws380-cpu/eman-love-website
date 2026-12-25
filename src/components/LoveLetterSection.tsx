import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, X } from 'lucide-react';
import { ART_ASSETS, LOVE_LETTERS } from '../data/content';
import { playSealBreakChime, playSparkleNote } from '../utils/soundFx';
import { IllustratedChibi } from './ChibiCouple';
import { CornerFlourish, RoseDivider } from './RomanticSvgs';

type EnvelopeStage = 'closed' | 'breaking' | 'opening' | 'reading';

function GoldFountainPenSvg({ glowing }: { glowing: boolean }) {
  return (
    <svg
      viewBox="0 0 92 92"
      className="h-14 w-14 drop-shadow-[0_10px_18px_rgba(46,11,29,0.45)] sm:h-16 sm:w-16"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="penBarrel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0C4" />
          <stop offset="32%" stopColor="#F2C77B" />
          <stop offset="68%" stopColor="#C87E36" />
          <stop offset="100%" stopColor="#7C224A" />
        </linearGradient>
        <linearGradient id="penNib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F2C77B" />
          <stop offset="100%" stopColor="#B87A30" />
        </linearGradient>
        <radialGradient id="inkSpark" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="1" />
          <stop offset="45%" stopColor="#FF4F91" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FF4F91" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Nib tip glow bloom anchored near (8, 84) */}
      <circle
        cx="8"
        cy="84"
        r={glowing ? '14' : '6'}
        fill="url(#inkSpark)"
        className="transition-all duration-200"
      />

      {/* Fountain pen rotated body pointing to bottom-left tip (8, 84) */}
      <g transform="translate(8 84) rotate(-45)">
        {/* Metallic Nib */}
        <path
          d="M0 0L24 -8L30 0L24 8L0 0Z"
          fill="url(#penNib)"
          stroke="#7C4E19"
          strokeWidth="1"
        />
        <line x1="0" y1="0" x2="20" y2="0" stroke="#5E1D39" strokeWidth="1.2" />
        <circle cx="19" cy="0" r="1.8" fill="#5E1D39" />

        {/* Collar */}
        <rect x="27" y="-7.5" width="7" height="15" rx="2" fill="#8C184A" stroke="#F2C77B" strokeWidth="1" />

        {/* Luxury Barrel */}
        <path
          d="M34 -6.5L88 -4.5C94 -4.5 96 -2 96 0C96 2 94 4.5 88 4.5L34 6.5V-6.5Z"
          fill="url(#penBarrel)"
          stroke="#7C4E19"
          strokeWidth="0.9"
        />
        {/* Specular highlight line */}
        <line x1="38" y1="-3" x2="86" y2="-2" stroke="#FFF8E2" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        {/* End jewel */}
        <circle cx="94" cy="0" r="2.8" fill="#FF4F91" stroke="#FFF0E8" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

export function LoveLetterSection() {
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const [activeLetterIdx, setActiveLetterIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [sentenceGlow, setSentenceGlow] = useState(false);
  const [penPos, setPenPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const timerRef = useRef<number | null>(null);
  const stageTimersRef = useRef<number[]>([]);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);

  const activeLetter = LOVE_LETTERS[activeLetterIdx];
  const fullText = useMemo(() => activeLetter.paragraphs.join('\n\n'), [activeLetter]);
  const isFinished = charCount >= fullText.length;

  const handleSelectLetter = (idx: number) => {
    if (idx === activeLetterIdx) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setActiveLetterIdx(idx);
    setCharCount(0);
    setIsPaused(false);
    playSparkleNote();
  };

  const clearStageTimers = () => {
    stageTimersRef.current.forEach((id) => window.clearTimeout(id));
    stageTimersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearStageTimers();
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Measure EXACT caret position inside the paper so the 3D Gold Fountain Pen tracks every line accurately
  const syncPenToCaret = useCallback(() => {
    const paper = paperRef.current;
    const caret = caretRef.current;
    if (!paper || !caret || stage !== 'reading' || isFinished) {
      setPenPos((p) => (p.visible ? { ...p, visible: false } : p));
      return;
    }
    const pRect = paper.getBoundingClientRect();
    const cRect = caret.getBoundingClientRect();
    setPenPos({
      x: cRect.left - pRect.left,
      y: cRect.top - pRect.top + cRect.height * 0.55,
      visible: true,
    });
  }, [stage, isFinished]);

  useLayoutEffect(() => {
    syncPenToCaret();
  }, [charCount, stage, isFinished, syncPenToCaret]);

  useEffect(() => {
    window.addEventListener('resize', syncPenToCaret);
    return () => window.removeEventListener('resize', syncPenToCaret);
  }, [syncPenToCaret]);

  // Typewriter loop with sentence-end golden ink bloom
  useEffect(() => {
    if (stage !== 'reading' || isPaused || isFinished) return;

    const currentChar = fullText[charCount] ?? '';
    let delay = 38;
    const isBreak =
      currentChar === '\n' ||
      currentChar === '.' ||
      currentChar === '،' ||
      currentChar === '؛';

    if (currentChar === '\n') delay = 230;
    else if (currentChar === '.' || currentChar === '،' || currentChar === '؛') delay = 140;

    if (isBreak) {
      setSentenceGlow(true);
      window.setTimeout(() => setSentenceGlow(false), 260);
    }

    timerRef.current = window.setTimeout(() => {
      setCharCount((c) => Math.min(c + 1, fullText.length));
    }, delay);

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [stage, isPaused, isFinished, charCount, fullText]);

  useEffect(() => {
    if (isFinished && stage === 'reading') {
      playSparkleNote();
    }
  }, [isFinished, stage]);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    clearStageTimers();
    playSealBreakChime();
    setCharCount(0);
    setIsPaused(false);
    setStage('breaking');

    stageTimersRef.current.push(
      window.setTimeout(() => setStage('opening'), 420),
      window.setTimeout(() => setStage('reading'), 1220)
    );
  };

  const handleCompleteNow = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setCharCount(fullText.length);
    setIsPaused(false);
  };

  const handleReplay = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setCharCount(0);
    setIsPaused(false);
  };

  const handleCloseEnvelope = () => {
    clearStageTimers();
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStage('closed');
    setCharCount(0);
    setIsPaused(false);
  };

  const revealedParagraphs = useMemo(() => {
    const slice = fullText.slice(0, charCount);
    return slice.split('\n\n');
  }, [fullText, charCount]);

  return (
    <section
      id="letter"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٦ · الرسالة</p>
          <h2
            className="font-display mt-2 text-3xl font-bold text-[#FFF0E8] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            رسالة من القلب لدعسوقتي
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF0E8]/75 sm:text-base">
            أربع رسائل حقيقية مختومة — اضغطي على الظرف علشان ينفتح وتتشوفي القلم الذهبي بيكتبها قدامك.
          </p>
        </div>

        {/* Closed / Opening 3D Envelope */}
        {stage !== 'reading' && (
          <div className="flex flex-col items-center gap-6">
            <div className="perspective-1600 relative flex h-[280px] w-full max-w-[390px] items-center justify-center sm:h-[310px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 h-10 w-[82%] rounded-full bg-black/65 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#FF4F91]/18 blur-3xl"
              />

              <button
                type="button"
                onClick={handleOpenEnvelope}
                disabled={stage !== 'closed'}
                aria-label="فتح ظرف الرسالة"
                className={`preserve-3d group relative h-[210px] w-full max-w-[330px] rounded-xl transition-transform duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#F2C77B] sm:h-[232px] sm:max-w-[372px] ${
                  stage === 'closed'
                    ? 'hover:-translate-y-2'
                    : stage === 'opening'
                      ? '-translate-y-1 scale-[0.98]'
                      : ''
                }`}
              >
                <div
                  className="absolute inset-0 rounded-xl border border-[#F2C77B]/40 shadow-[0_26px_55px_-14px_rgba(0,0,0,0.82)]"
                  style={{
                    background:
                      'linear-gradient(150deg, #541435 0%, #310A1E 60%, #1F0614 100%)',
                  }}
                />

                <div
                  className="letter-paper absolute inset-x-4 top-3 bottom-3 rounded-lg p-4 text-right transition-transform duration-700 ease-out"
                  style={{
                    transform:
                      stage === 'opening'
                        ? 'translateY(-64%) scale(0.98)'
                        : 'translateY(0%)',
                    zIndex: stage === 'opening' ? 20 : 5,
                  }}
                >
                  <div className="h-full w-full rounded border border-[#C9964D]/35 p-3">
                    <p className="font-display text-lg text-[#4A1230]">
                      حبيبتي إيمان...
                    </p>
                    <div className="mt-3 space-y-2">
                      <span className="block h-1.5 w-full rounded bg-[#C9964D]/25" />
                      <span className="block h-1.5 w-5/6 rounded bg-[#C9964D]/20" />
                      <span className="block h-1.5 w-4/6 rounded bg-[#C9964D]/18" />
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-xl"
                >
                  <svg viewBox="0 0 360 220" preserveAspectRatio="none" className="h-full w-full">
                    <polygon points="0,0 180,118 0,220" fill="#46102C" opacity="0.96" />
                    <polygon points="360,0 180,118 360,220" fill="#3C0D25" opacity="0.96" />
                    <polygon points="0,220 180,112 360,220" fill="#4F1332" />
                    <path
                      d="M0 220L180 112L360 220"
                      stroke="#F2C77B"
                      strokeWidth="1.2"
                      strokeOpacity="0.45"
                      fill="none"
                    />
                  </svg>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%] origin-top transition-transform duration-700 ease-out"
                  style={{
                    transform:
                      stage === 'opening' ? 'rotateX(170deg)' : 'rotateX(0deg)',
                    backfaceVisibility: 'visible',
                  }}
                >
                  <svg viewBox="0 0 360 128" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
                    <defs>
                      <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#651940" />
                        <stop offset="100%" stopColor="#3E0E26" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 360,0 180,124" fill="url(#flapGrad)" />
                    <path
                      d="M0 0L180 124L360 0"
                      stroke="#F2C77B"
                      strokeWidth="1.6"
                      strokeOpacity="0.62"
                      fill="none"
                    />
                  </svg>
                </div>

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-1/2 top-[53%] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                    stage === 'breaking'
                      ? 'scale-125 rotate-12 opacity-0 blur-[2px]'
                      : stage === 'opening'
                        ? 'scale-75 opacity-0'
                        : 'group-hover:scale-110'
                  }`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F2C77B]/80 bg-gradient-to-br from-[#B62259] via-[#7E123B] to-[#4A0922] shadow-[0_6px_22px_rgba(0,0,0,0.6),0_0_24px_rgba(242,199,123,0.35)]">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#F2C77B]" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage !== 'closed'}
              className="rounded-full border border-[#F2C77B]/50 bg-gradient-to-r from-[#FF4F91] to-[#8C184A] px-7 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_10px_28px_-8px_rgba(255,79,145,0.65)] transition hover:brightness-110 active:scale-95 disabled:opacity-60"
            >
              افتحي الرسالة
            </button>

            <IllustratedChibi
              src={ART_ASSETS.chibiLetter}
              alt="يوسف وإيمان بجانب ظرف الرسالة"
              fallbackScene="letter"
              className="mt-2 w-60 sm:w-72"
            />
          </div>
        )}

        {/* Expanded Reading Paper with Tracking 3D Gold Fountain Pen */}
        {stage === 'reading' && (
          <div
            className="mx-auto max-w-3xl"
            style={{ animation: 'reveal-up 580ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <div
              ref={paperRef}
              className="letter-paper relative overflow-hidden rounded-2xl p-6 sm:p-10 md:p-12"
            >
              {/* Decorative golden inner hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9964D]/35 sm:inset-4"
              />
              <CornerFlourish className="pointer-events-none absolute right-2 top-2 h-8 w-8 opacity-75 sm:right-3 sm:top-3" />
              <CornerFlourish className="pointer-events-none absolute left-2 top-2 h-8 w-8 -scale-x-100 opacity-75 sm:left-3 sm:top-3" />
              <CornerFlourish className="pointer-events-none absolute bottom-2 right-2 h-8 w-8 -scale-y-100 opacity-75 sm:bottom-3 sm:right-3" />
              <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 h-8 w-8 -scale-x-100 -scale-y-100 opacity-75 sm:bottom-3 sm:left-3" />

              {/* Subtle rose petal shower when letter completes */}
              {isFinished && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  {[
                    { left: '12%', delay: '0s', dur: '7s', size: 12 },
                    { left: '34%', delay: '1.2s', dur: '8s', size: 10 },
                    { left: '62%', delay: '0.5s', dur: '7.5s', size: 11 },
                    { left: '84%', delay: '2s', dur: '9s', size: 13 },
                  ].map((pt, idx) => (
                    <svg
                      key={idx}
                      viewBox="0 0 24 24"
                      className="absolute top-0 opacity-60"
                      style={{
                        left: pt.left,
                        width: pt.size,
                        height: pt.size,
                        animation: `petal-drift ${pt.dur} linear ${pt.delay} infinite`,
                      }}
                    >
                      <path
                        d="M12 2C7 5.5 4.5 11.5 7 17C9.2 21.6 15.5 22 18 17C20.5 12 17 5.5 12 2Z"
                        fill="#D93E78"
                        fillOpacity="0.45"
                      />
                    </svg>
                  ))}
                </div>
              )}

              {/* Tracking 3D Gold Fountain Pen floating exactly at active caret tip */}
              {penPos.visible && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-30 transition-transform duration-100 ease-out"
                  style={{
                    transform: `translate3d(${penPos.x - 4}px, ${penPos.y - 52}px, 0) rotate(${
                      isPaused ? 6 : sentenceGlow ? -6 : -1
                    }deg)`,
                  }}
                >
                  <GoldFountainPenSvg glowing={sentenceGlow} />
                </div>
              )}

              {/* Top controls */}
              <div className="relative z-20 mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#C9964D]/25 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  {!isFinished && (
                    <>
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#8C184A]/25 bg-[#8C184A]/10 px-4 py-1.5 text-xs font-semibold text-[#4A1230] transition hover:bg-[#8C184A]/18"
                      >
                        {isPaused ? (
                          <Play className="h-3.5 w-3.5" />
                        ) : (
                          <Pause className="h-3.5 w-3.5" />
                        )}
                        <span className="whitespace-nowrap">
                          {isPaused ? 'استكمال الكتابة' : 'إيقاف مؤقت'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCompleteNow}
                        className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C9964D]/45 bg-[#F2C77B]/25 px-4 py-1.5 text-xs font-semibold text-[#4A1230] transition hover:bg-[#F2C77B]/40"
                      >
                        <FastForward className="h-3.5 w-3.5" />
                        <span className="whitespace-nowrap">عرض الرسالة كاملة</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#8C184A]/20 bg-white/60 px-4 py-1.5 text-xs font-semibold text-[#4A1230] transition hover:bg-white/90"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="whitespace-nowrap">إعادة المشهد</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCloseEnvelope}
                  aria-label="إغلاق الرسالة"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[#8C184A]/20 bg-white/55 text-[#4A1230] transition hover:bg-white/90"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 4 Real Love Letter Switcher Tabs */}
              <div className="relative z-20 mb-5 flex flex-wrap items-center justify-center gap-2 border-b border-[#C9964D]/25 pb-4">
                {LOVE_LETTERS.map((doc, idx) => {
                  const selected = idx === activeLetterIdx;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => handleSelectLetter(idx)}
                      className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? 'border-[#8C184A] bg-[#8C184A] text-[#FFF8F2] shadow-md'
                          : 'border-[#8C184A]/25 bg-white/60 text-[#4A1230] hover:bg-white/95'
                      }`}
                    >
                      {doc.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Letter Heading */}
              <div className="relative z-10 mb-5 text-center">
                <p className="text-[11px] font-medium text-[#8C184A]/80">{activeLetter.dateLabel}</p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#6E123B] sm:text-3xl">
                  {activeLetter.title}
                </h3>
              </div>

              {/* Letter content (RTL, generous readable sizing on mobile) */}
              <div
                className="relative z-10 min-h-[260px] space-y-5 pb-4 text-right font-display text-[19px] leading-[2.08] text-[#2E0B1D] sm:text-[22px] sm:leading-[2.15]"
                dir="rtl"
              >
                {revealedParagraphs.map((para, idx) => {
                  const isLastVisible = idx === revealedParagraphs.length - 1;
                  return (
                    <p key={idx} className="whitespace-pre-wrap break-words">
                      <span
                        className={
                          idx === 0
                            ? 'font-bold text-[#7C1443]'
                            : ''
                        }
                      >
                        {para}
                      </span>
                      {isLastVisible && !isFinished && (
                        <span
                          ref={caretRef}
                          aria-hidden="true"
                          className="mr-0.5 inline-block h-5 w-[2px] align-middle bg-[#A61854] shadow-[0_0_8px_rgba(255,79,145,0.9)]"
                          style={{ animation: 'caret-blink 0.85s steps(1) infinite' }}
                        />
                      )}
                    </p>
                  );
                })}
              </div>

              {/* Golden Signature Reveal */}
              <div
                className={`relative z-10 mt-10 border-t border-[#C9964D]/30 pt-6 text-center transition-all duration-700 ${
                  isFinished
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-3 opacity-0 pointer-events-none'
                }`}
              >
                <p className="font-display text-2xl font-bold text-[#8C184A] sm:text-3xl">
                  {activeLetter.signature}
                </p>
                <p className="font-script mt-1 text-2xl text-[#B9823A]" dir="ltr">
                  With all my love, Yousef
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <IllustratedChibi
                src={ART_ASSETS.chibiLetter}
                alt="يوسف وإيمان بجانب ظرف الرسالة"
                fallbackScene="letter"
                className="w-56 sm:w-[272px]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
