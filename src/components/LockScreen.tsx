import { useCallback, useEffect, useState } from 'react';
import { Delete, Volume2, VolumeX } from 'lucide-react';
import { ART_ASSETS, PASSCODE } from '../data/content';
import { playGentleError, playSoftKeyTap, playUnlockChime } from '../utils/soundFx';
import { IllustratedChibi } from './ChibiCouple';

interface LockScreenProps {
  onUnlock: () => void;
  onUnlockBurst: () => void;
  isMusicPlaying: boolean;
  onFirstUserGesture: () => void;
  onToggleMusic: () => void;
}

const KEY_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

export function LockScreen({
  onUnlock,
  onUnlockBurst,
  isMusicPlaying,
  onFirstUserGesture,
  onToggleMusic,
}: LockScreenProps) {
  const [digits, setDigits] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const handleConfirm = useCallback(
    (candidate?: string) => {
      if (isOpening) return;
      const value = candidate ?? digits;
      if (value.length === 0) {
        setErrorMsg('اكتبي الرمز الأول يا دعسوقتي');
        setIsShaking(true);
        window.setTimeout(() => setIsShaking(false), 500);
        return;
      }

      if (value === PASSCODE) {
        setErrorMsg('');
        setIsOpening(true);
        playUnlockChime();
        onUnlockBurst();
        window.setTimeout(() => {
          setIsLeaving(true);
        }, 760);
        window.setTimeout(() => {
          onUnlock();
        }, 1280);
      } else {
        playGentleError();
        setErrorMsg('الرمز مش صح يا دعسوقتي، جربي تاني بهدوء');
        setIsShaking(true);
        window.setTimeout(() => {
          setIsShaking(false);
          setDigits('');
        }, 480);
      }
    },
    [digits, isOpening, onUnlock, onUnlockBurst]
  );

  const handleDigit = useCallback(
    (d: string) => {
      if (isOpening) return;
      playSoftKeyTap();
      setErrorMsg('');
      setDigits((prev) => {
        if (prev.length >= PASSCODE.length) return prev;
        const next = prev + d;
        return next;
      });
    },
    [isOpening]
  );

  const handleBackspace = useCallback(() => {
    if (isOpening) return;
    setErrorMsg('');
    setDigits((prev) => prev.slice(0, -1));
  }, [isOpening]);

  const handleClear = useCallback(() => {
    if (isOpening) return;
    setErrorMsg('');
    setDigits('');
  }, [isOpening]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isOpening) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleClear, handleConfirm, handleDigit, isOpening]);

  return (
    <section
      aria-label="شاشة القلب السري"
      className={`fixed inset-0 z-40 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-y-auto px-4 py-6 transition-all duration-700 sm:px-6 ${
        isLeaving ? 'scale-105 opacity-0 blur-md pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, rgba(154, 24, 82, 0.48) 0%, rgba(57, 13, 37, 0.7) 40%, rgba(16, 5, 13, 0.98) 80%)',
      }}
    >
      {/* Ambient drifting aurora velvet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,79,145,0.28) 0%, rgba(242,199,123,0.12) 45%, transparent 72%)',
          animation: 'aurora-drift 14s ease-in-out infinite',
        }}
      />

      {/* Discreet music toggle in corner */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
        className="fixed left-4 top-4 z-50 flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#F2C77B]/30 bg-[#240919]/70 px-3.5 text-xs text-[#FFF0E8] backdrop-blur-md transition hover:border-[#F2C77B]/60 hover:bg-[#390D25]/85"
      >
        {isMusicPlaying ? (
          <Volume2 className="h-4 w-4 text-[#F2C77B]" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#FF9CBD]" />
        )}
        <span className="hidden whitespace-nowrap sm:inline">
          {isMusicPlaying ? 'الموسيقى تعمل' : 'شغّلي الموسيقى'}
        </span>
      </button>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-4 md:grid md:grid-cols-[1fr_minmax(300px,360px)] md:items-center md:gap-10">
        {/* Visual Side: 3D Secret Heart + Greeting + Chibi Couple */}
        <div className="flex flex-col items-center text-center">
          {/* 3D Sculpted Heart */}
          <div className="perspective-1200 relative mb-2 flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">
            {/* Golden SVG Digit Progress Ring (fills cleanly as Eman enters digits) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <defs>
                <linearGradient id="ringFillGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FF4F91" />
                  <stop offset="55%" stopColor="#FF9CBD" />
                  <stop offset="100%" stopColor="#F2C77B" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="120"
                r="112"
                stroke="rgba(242,199,123,0.16)"
                strokeWidth="2.5"
                fill="none"
              />
              <circle
                cx="120"
                cy="120"
                r="112"
                stroke="url(#ringFillGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={2 * Math.PI * 112}
                strokeDashoffset={
                  2 * Math.PI * 112 * (1 - (isOpening ? 1 : digits.length / PASSCODE.length))
                }
                className="transition-all duration-300 ease-out"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(255,79,145,0.75))',
                }}
              />
            </svg>

            {/* Golden celestial orbit rings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] opacity-55"
              style={{ animation: 'orbit-slow 30s linear infinite' }}
            >
              <circle cx="120" cy="120" r="102" stroke="rgba(242,199,123,0.34)" strokeWidth="1" strokeDasharray="4 8" fill="none" />
              <circle cx="120" cy="18" r="3" fill="#F2C77B" />
              <circle cx="216" cy="154" r="2.2" fill="#FF9CBD" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="pointer-events-none absolute inset-4 h-[calc(100%-32px)] w-[calc(100%-32px)] opacity-45"
              style={{ animation: 'orbit-reverse 22s linear infinite' }}
            >
              <circle cx="120" cy="120" r="92" stroke="rgba(255,156,189,0.28)" strokeWidth="1" strokeDasharray="2 10" fill="none" />
              <circle cx="28" cy="120" r="2.6" fill="#FF4F91" />
            </svg>

            {/* Unlock expanding shockwave rings */}
            {isOpening && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#F2C77B]"
                  style={{ animation: 'shockwave-ring 900ms cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#FF4F91]"
                  style={{ animation: 'shockwave-ring 1100ms cubic-bezier(0.16, 1, 0.3, 1) 140ms forwards' }}
                />
              </>
            )}

            {/* Rotating light aura */}
            <div
              className="animate-aura-spin pointer-events-none absolute inset-2 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(255,79,145,0.45), rgba(242,199,123,0.22), rgba(255,156,189,0.1), rgba(255,79,145,0.45))',
                filter: 'blur(26px)',
              }}
            />

            {/* Inner unlock flash */}
            <div
              className={`pointer-events-none absolute h-28 w-28 rounded-full transition-all duration-700 ${
                isOpening ? 'scale-[2.8] opacity-95' : 'scale-50 opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle, #FFF0E8 0%, #F2C77B 35%, #FF4F91 65%, transparent 100%)',
                filter: 'blur(12px)',
              }}
            />

            {/* Heart container splitting in 3D when unlocked */}
            <div
              className={`preserve-3d relative h-36 w-36 sm:h-40 sm:w-40 ${
                isOpening ? '' : 'animate-heart-breathe'
              }`}
            >
              {/* Left Heart Half */}
              <div
                className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
                style={{
                  clipPath: 'inset(0 50% 0 0)',
                  transformOrigin: 'center center',
                  transform: isOpening
                    ? 'translateX(-46px) rotateY(-58deg) rotateZ(-10deg) scale(1.06)'
                    : 'translateX(0) rotateY(0deg)',
                }}
              >
                <HeartSvg3D idSuffix="left" />
              </div>

              {/* Right Heart Half */}
              <div
                className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
                style={{
                  clipPath: 'inset(0 0 0 50%)',
                  transformOrigin: 'center center',
                  transform: isOpening
                    ? 'translateX(46px) rotateY(58deg) rotateZ(10deg) scale(1.06)'
                    : 'translateX(0) rotateY(0deg)',
                }}
              >
                <HeartSvg3D idSuffix="right" />
              </div>

              {/* Keyhole emblem */}
              <div
                className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  isOpening ? 'scale-150 opacity-0' : 'opacity-100'
                }`}
              >
                <svg viewBox="0 0 36 44" className="h-9 w-8 drop-shadow-[0_2px_10px_rgba(242,199,123,0.75)]" fill="none">
                  <circle cx="18" cy="16" r="6.5" fill="#180510" stroke="#F2C77B" strokeWidth="1.8" />
                  <path d="M14.6 21.5L12.5 34H23.5L21.4 21.5" fill="#180510" stroke="#F2C77B" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <h1
            className="text-gold-shimmer font-display text-3xl font-bold leading-snug sm:text-4xl md:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            أهلًا بدعسوقتي الجميلة
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#FFF0E8]/82 sm:text-base">
            فيه عالم صغير معمول مخصوص ليكي...
          </p>

          {/* Seamless anime chibi couple artwork */}
          <div className="mt-3">
            <IllustratedChibi
              src={ART_ASSETS.chibiEmbrace}
              alt="يوسف وإيمان"
              fallbackScene="lock"
              className="w-44 sm:w-56 md:w-64"
            />
          </div>
        </div>

        {/* Keypad Side */}
        <div
          className={`glass-panel mx-auto w-full max-w-[332px] rounded-3xl p-5 sm:p-6 ${
            isShaking ? 'animate-passcode-shake' : ''
          }`}
        >
          <p className="mb-4 text-center text-xs tracking-wide text-[#FF9CBD]/90">
            أدخلي الرمز السري لفتح القلب
          </p>

          {/* Masked dots indicator (never displays actual digits) */}
          <div
            className="mb-3 flex items-center justify-center gap-2.5"
            dir="ltr"
            aria-label={`تم إدخال ${digits.length} من ${PASSCODE.length} أرقام`}
          >
            {Array.from({ length: PASSCODE.length }).map((_, idx) => {
              const filled = idx < digits.length;
              return (
                <span
                  key={idx}
                  className={`h-3.5 w-3.5 rounded-full border transition-all duration-200 ${
                    filled
                      ? 'scale-110 border-[#F2C77B] bg-gradient-to-br from-[#FF4F91] to-[#F2C77B] shadow-[0_0_12px_rgba(255,79,145,0.75)]'
                      : 'border-[#F2C77B]/35 bg-[#10050D]/55'
                  }`}
                />
              );
            })}
          </div>

          {/* Gentle status/error feedback */}
          <div className="mb-4 flex min-h-[22px] items-center justify-center text-center">
            {isOpening ? (
              <span className="text-xs font-medium text-[#F2C77B]">
                أهلًا بيكي يا أجمل حد في حياتي...
              </span>
            ) : errorMsg ? (
              <span role="alert" className="text-xs font-medium text-[#FF9CBD]">
                {errorMsg}
              </span>
            ) : (
              <span className="text-[11px] text-[#FFF0E8]/45">
                ثمانية أرقام بتجمعنا
              </span>
            )}
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2.5" dir="ltr">
            {KEY_ROWS.flat().map((num) => (
              <button
                key={num}
                type="button"
                disabled={isOpening}
                onClick={() => handleDigit(num)}
                className="flex h-[52px] min-h-[48px] items-center justify-center rounded-2xl border border-[#F2C77B]/18 bg-[#280A1C]/72 font-sans text-xl font-medium tabular-nums text-[#FFF0E8] transition duration-150 hover:border-[#F2C77B]/50 hover:bg-[#42102B]/85 active:scale-95 disabled:opacity-50"
              >
                {num}
              </button>
            ))}

            {/* Clear / Backspace */}
            <button
              type="button"
              disabled={isOpening}
              onClick={handleBackspace}
              onDoubleClick={handleClear}
              aria-label="مسح رقم"
              className="flex h-[52px] min-h-[48px] items-center justify-center gap-1 rounded-2xl border border-[#FF9CBD]/20 bg-[#200816]/70 text-xs font-medium text-[#FF9CBD] transition duration-150 hover:border-[#FF9CBD]/45 hover:bg-[#380E25]/80 active:scale-95 disabled:opacity-50"
            >
              <Delete className="h-4 w-4" />
              <span className="whitespace-nowrap">مسح</span>
            </button>

            {/* 0 */}
            <button
              type="button"
              disabled={isOpening}
              onClick={() => handleDigit('0')}
              className="flex h-[52px] min-h-[48px] items-center justify-center rounded-2xl border border-[#F2C77B]/18 bg-[#280A1C]/72 font-sans text-xl font-medium tabular-nums text-[#FFF0E8] transition duration-150 hover:border-[#F2C77B]/50 hover:bg-[#42102B]/85 active:scale-95 disabled:opacity-50"
            >
              0
            </button>

            {/* Confirm */}
            <button
              type="button"
              disabled={isOpening}
              onClick={() => handleConfirm()}
              className="flex h-[52px] min-h-[48px] items-center justify-center rounded-2xl border border-[#F2C77B]/55 bg-gradient-to-br from-[#FF4F91] to-[#8F194C] text-sm font-semibold text-[#FFF0E8] shadow-[0_6px_20px_-4px_rgba(255,79,145,0.65)] transition duration-150 hover:brightness-110 active:scale-95 disabled:opacity-50"
            >
              <span className="whitespace-nowrap">تأكيد</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeartSvg3D({ idSuffix }: { idSuffix: string }) {
  return (
    <svg viewBox="0 0 180 166" className="h-full w-full drop-shadow-[0_14px_30px_rgba(255,79,145,0.45)]" fill="none">
      <defs>
        <radialGradient id={`hMain-${idSuffix}`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFC1D8" />
          <stop offset="28%" stopColor="#FF4F91" />
          <stop offset="68%" stopColor="#A61854" />
          <stop offset="100%" stopColor="#420922" />
        </radialGradient>
        <linearGradient id={`hRim-${idSuffix}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0E8" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#F2C77B" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FF4F91" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M90 156C84 150 18 104 18 54C18 28 38 10 62 10C75 10 85 17 90 28C95 17 105 10 118 10C142 10 162 28 162 54C162 104 96 150 90 156Z"
        fill={`url(#hMain-${idSuffix})`}
        stroke={`url(#hRim-${idSuffix})`}
        strokeWidth="2.4"
      />
      {/* Specular gloss curve */}
      <path
        d="M42 46C42 32 54 24 66 26C56 30 49 38 48 52C45 52 42 49 42 46Z"
        fill="#FFF0E8"
        opacity="0.42"
      />
      <ellipse cx="122" cy="36" rx="12" ry="6" transform="rotate(28 122 36)" fill="#FFF0E8" opacity="0.22" />
    </svg>
  );
}
