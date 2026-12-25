import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Flower2, Lock } from 'lucide-react';
import { ART_ASSETS, AUDIO_SRC, HERO_WELCOME_TEXT, REAL_MEDIA } from './data/content';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { FloatingPetals, LadybugEmblem, RosePetalStorm, RoseSvg } from './components/RomanticSvgs';
import { playGiftBurstChime } from './utils/soundFx';
import { IllustratedChibi } from './components/ChibiCouple';
import { LockScreen } from './components/LockScreen';
import { SplashScreen } from './components/SplashScreen';
import { MusicPlayer } from './components/MusicPlayer';
import { SceneTransition, type TransitionTheme } from './components/SceneTransition';
import { ChapterProgress } from './components/ChapterProgress';
import { LoveCounterSection } from './components/LoveCounterSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { ReasonsSection } from './components/ReasonsSection';
import { MoodLettersSection } from './components/MoodLettersSection';
import { PromisesSection } from './components/PromisesSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { LoveMeterSection } from './components/LoveMeterSection';
import { SurpriseGiftSection } from './components/SurpriseGiftSection';
import { FinaleSection } from './components/FinaleSection';
import { WorldMapSection } from './components/WorldMapSection';
import { RomanticFilmSection } from './components/RomanticFilmSection';
import { CharacterCastSection } from './components/WorldCharacters';
import { DreamJourneySection } from './components/DreamJourneySection';
import { VisualStoriesSection } from './components/VisualStoriesSection';
import { WorldPartiesSection } from './components/WorldPartiesSection';
import { LoveGardenSection } from './components/LoveGardenSection';
import { LoveCertificateSection } from './components/LoveCertificateSection';
import { useWorldProgress } from './hooks/useWorldProgress';

const NAV_LINKS: Array<{ id: string; label: string; theme: Exclude<TransitionTheme, null> }> = [
  { id: 'world-map', label: 'الخريطة', theme: 'world-map' },
  { id: 'garden', label: 'الحديقة', theme: 'garden' },
  { id: 'film', label: 'الفيلم', theme: 'film' },
  { id: 'journey', label: 'الرحلة', theme: 'journey' },
  { id: 'stories', label: 'الحكايات', theme: 'stories' },
  { id: 'parties', label: 'الحفلات', theme: 'parties' },
  { id: 'gallery', label: 'الصور', theme: 'gallery' },
  { id: 'letter', label: 'الرسائل', theme: 'letter' },
];

const CHAPTER_RAIL = [
  { id: 'top', label: 'البداية' },
  { id: 'world-map', label: 'الخريطة' },
  { id: 'garden', label: 'الحديقة' },
  { id: 'film', label: 'الفيلم' },
  { id: 'characters', label: 'الشخصيات' },
  { id: 'journey', label: 'الرحلة' },
  { id: 'stories', label: 'الحكايات' },
  { id: 'parties', label: 'الحفلات' },
  { id: 'story', label: '٠١ · الحكاية' },
  { id: 'gallery', label: '٠٢ · الصور' },
  { id: 'reasons', label: '٠٣ · أسبابي' },
  { id: 'moods', label: '٠٤ · افتحيها لما' },
  { id: 'promises', label: '٠٥ · الوعود' },
  { id: 'letter', label: '٠٦ · الرسائل' },
  { id: 'lovemeter', label: '٠٧ · مقياس الحب' },
  { id: 'surprise', label: '٠٨ · الهدية' },
  { id: 'certificate', label: 'شهادة الحب' },
  { id: 'finale', label: '٠٩ · الخاتمة' },
];

export function App() {
  const [appStage, setAppStage] = useState<'lock' | 'splash' | 'world'>('lock');
  const isUnlocked = appStage === 'world';
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [petalStormKey, setPetalStormKey] = useState(0);
  const [transitionTheme, setTransitionTheme] = useState<TransitionTheme>(null);
  const [scrollY, setScrollY] = useState(0);

  const {
    progress: worldProgress,
    markRealmDiscovered,
    markGardenRoseFound,
    markSecretLadybugFound,
    markMoodLetterRead,
  } = useWorldProgress();

  // Persistent music player state (starts strictly AFTER unlock per PART 18)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem('eman_music_vol');
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return 0.65;
  });
  const [musicError, setMusicError] = useState(false);

  // Subtle hero scroll parallax
  useEffect(() => {
    if (!isUnlocked) return;
    const onScroll = () => {
      if (window.scrollY < 960) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isUnlocked]);

  // Initialize volume without auto-playing on page load (PART 18)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musicVolume;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = musicVolume;
    try {
      window.localStorage.setItem('eman_music_vol', String(musicVolume));
    } catch {
      // ignore storage errors
    }
  }, [musicVolume]);

  const startMusicOnUnlock = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.volume = musicVolume;
    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
        setMusicError(false);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  }, [musicVolume]);

  const handleRetryMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setMusicError(false);
    audio.load();
    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
        setMusicError(false);
      })
      .catch(() => {
        setIsMusicPlaying(false);
        setMusicError(true);
      });
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
          setMusicError(false);
        })
        .catch(() => {
          setIsMusicPlaying(false);
          setMusicError(true);
        });
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  }, []);

  // Scroll reveal observer for main world sections
  useEffect(() => {
    if (!isUnlocked) return;
    const sections = document.querySelectorAll('.reveal-section');
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isUnlocked]);

  const navigateWithTransition = useCallback(
    (sectionId: string, theme: Exclude<TransitionTheme, null>) => {
      setTransitionTheme(theme);
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
      window.setTimeout(() => {
        setTransitionTheme(null);
      }, 640);
    },
    []
  );

  const handleRailNavigate = useCallback(
    (id: string, realmId?: string) => {
      if (realmId) {
        markRealmDiscovered(realmId);
      }
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const themeMap: Record<string, Exclude<TransitionTheme, null>> = {
        'world-map': 'world-map',
        garden: 'garden',
        film: 'film',
        characters: 'characters',
        journey: 'journey',
        stories: 'stories',
        parties: 'parties',
        story: 'story',
        gallery: 'gallery',
        reasons: 'reasons',
        moods: 'moods',
        promises: 'promises',
        letter: 'letter',
        lovemeter: 'lovemeter',
        surprise: 'surprise',
        certificate: 'finale',
        finale: 'finale',
      };
      navigateWithTransition(id, themeMap[id] ?? 'story');
    },
    [markRealmDiscovered, navigateWithTransition]
  );

  const triggerBurst = useCallback(() => {
    setBurstTrigger((c) => c + 1);
  }, []);

  const triggerRoseStorm = useCallback(() => {
    setPetalStormKey((k) => k + 1);
    setBurstTrigger((c) => c + 1);
    playGiftBurstChime();
  }, []);

  const handleRestart = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollY(0);
    setAppStage('lock');
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#10050D] text-[#FFF0E8]">
      {/* Persistent single audio instance so playback never restarts across sections */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onError={() => {
          setMusicError(true);
          setIsMusicPlaying(false);
        }}
      />

      {/* Twinkling stars, shooting stars, interactive touch trails & heart fireworks */}
      <AtmosphereCanvas intensity={isUnlocked ? 'world' : 'lock'} burstTrigger={burstTrigger} />

      {/* Subtle falling rose petals & ambient aurora velvet glow in unlocked world */}
      {isUnlocked && (
        <>
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            <div
              className="absolute -right-24 top-[14%] h-[420px] w-[420px] rounded-full blur-[120px] sm:h-[560px] sm:w-[560px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,79,145,0.22) 0%, rgba(140,24,74,0.08) 55%, transparent 75%)',
                animation: 'aurora-drift 18s ease-in-out infinite',
              }}
            />
            <div
              className="absolute -left-24 top-[48%] h-[380px] w-[380px] rounded-full blur-[120px] sm:h-[520px] sm:w-[520px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(242,199,123,0.16) 0%, rgba(255,156,189,0.07) 52%, transparent 75%)',
                animation: 'aurora-drift 22s ease-in-out infinite reverse',
              }}
            />
            <div
              className="absolute bottom-[8%] right-[22%] h-[340px] w-[340px] rounded-full blur-[110px] sm:h-[460px] sm:w-[460px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(168,42,118,0.18) 0%, rgba(57,13,37,0.08) 55%, transparent 75%)',
                animation: 'aurora-drift 26s ease-in-out infinite',
              }}
            />
          </div>
          <FloatingPetals />
          <RosePetalStorm triggerKey={petalStormKey} />
        </>
      )}

      {/* Cinematic silk transition overlay */}
      <SceneTransition theme={transitionTheme} />

      {/* Stage 1: Secret Heart Passcode Lock Screen */}
      {appStage === 'lock' && (
        <LockScreen
          onUnlock={() => {
            startMusicOnUnlock();
            setAppStage('splash');
          }}
          onUnlockBurst={triggerBurst}
          isMusicPlaying={isMusicPlaying}
          onFirstUserGesture={() => {}}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {/* Stage 2: One-time Cinematic Splash Screen Gate Reveal */}
      {appStage === 'splash' && (
        <SplashScreen onComplete={() => setAppStage('world')} />
      )}

      {/* Stage 3: The Romantic World */}
      {isUnlocked && (
        <div className="relative z-10 min-h-[100dvh] w-full">
          {/* Top hairline scroll progress + desktop side chapter dots */}
          <ChapterProgress chapters={CHAPTER_RAIL} onNavigate={handleRailNavigate} />

          {/* Clean 3-Zone Top Navigation Bar */}
          <header className="sticky top-0 z-30 border-b border-[#F2C77B]/15 bg-[#10050D]/72 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
              {/* Zone 1: Brand Wordmark */}
              <a
                href="#top"
                className="font-display text-2xl font-bold text-[#FFF0E8] whitespace-nowrap shrink-0 transition hover:text-[#F2C77B]"
              >
                إيمان
              </a>

              {/* Zone 2: Clean single-line navigation links */}
              <nav
                aria-label="أقسام الموقع"
                className="hidden items-center gap-6 text-sm text-[#FFF0E8]/85 md:flex"
              >
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateWithTransition(item.id, item.theme)}
                    className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition hover:border-[#F2C77B] hover:text-[#F2C77B]"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Zone 3: Single primary control */}
              <button
                type="button"
                onClick={handleRestart}
                className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#F2C77B]/35 bg-[#2B0A1D]/75 px-4 py-1.5 text-xs font-medium text-[#F2C77B] whitespace-nowrap shrink-0 transition hover:border-[#F2C77B] hover:bg-[#42102C]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>قفل العالم</span>
              </button>
            </div>
          </header>

          {/* Compact mobile jump strip */}
          <nav
            aria-label="التنقل السريع"
            className="flex items-center justify-center gap-3 overflow-x-auto border-b border-[#F2C77B]/10 bg-[#180612]/65 px-4 py-2.5 text-xs text-[#FFF0E8]/85 md:hidden"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateWithTransition(item.id, item.theme)}
                className="min-h-[36px] whitespace-nowrap shrink-0 px-1.5 transition hover:text-[#F2C77B]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Main Content — 9-Chapter Cinematic Love Journey */}
          <main id="top">
            {/* Hero — Full-bleed Makoto Shinkai Moonlit Balcony */}
            <section className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
              {/* Full-bleed illustrated anime backdrop with smooth scroll parallax */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  transform: `translateY(${Math.min(90, scrollY * 0.16)}px) scale(1.04)`,
                }}
              >
                <img
                  src={ART_ASSETS.heroMoonlit}
                  alt=""
                  className="h-full w-full object-cover object-center opacity-78"
                />
                {/* Measured luxury plum scrim ensuring effortless text legibility */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 44%, rgba(16,5,13,0.42) 0%, rgba(16,5,13,0.72) 60%, #10050D 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,5,13,0.55) 0%, rgba(16,5,13,0.22) 38%, rgba(16,5,13,0.66) 76%, #10050D 100%)',
                  }}
                />
              </div>

              {/* Subtle framing roses */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 right-3 hidden opacity-80 lg:block lg:right-14"
              >
                <RoseSvg className="h-24 w-24 -rotate-12" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 left-3 hidden opacity-80 lg:block lg:left-14"
              >
                <RoseSvg className="h-24 w-24 rotate-12 scale-x-[-1]" />
              </div>

              <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
                <div
                  className="mb-3 flex items-center gap-2 text-sm font-medium text-[#FF9CBD]"
                  style={{ animation: 'reveal-up 700ms cubic-bezier(0.16, 1, 0.3, 1) both' }}
                >
                  <LadybugEmblem className="h-6 w-6" />
                  <span>دعسوقتي</span>
                </div>

                <h1
                  className="text-gold-shimmer font-display text-6xl font-bold leading-tight drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-7xl md:text-8xl"
                  style={{
                    textWrap: 'balance',
                    animation: 'reveal-up 820ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both',
                  }}
                >
                  إيمان
                </h1>

                <p
                  className="font-script mt-1 text-3xl text-[#F2C77B] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-4xl"
                  dir="ltr"
                  style={{ animation: 'reveal-up 820ms cubic-bezier(0.16, 1, 0.3, 1) 220ms both' }}
                >
                  Yousef &amp; Eman
                </p>

                <p
                  className="mt-6 max-w-2xl font-display text-xl leading-[1.85] text-[#FFF0E8] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] sm:text-2xl md:text-[28px]"
                  style={{ animation: 'reveal-up 880ms cubic-bezier(0.16, 1, 0.3, 1) 340ms both' }}
                >
                  {HERO_WELCOME_TEXT}
                </p>

                {/* Primary CTAs */}
                <div
                  className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
                  style={{ animation: 'reveal-up 920ms cubic-bezier(0.16, 1, 0.3, 1) 460ms both' }}
                >
                  <button
                    type="button"
                    onClick={() => navigateWithTransition('surprise', 'surprise')}
                    className="min-h-[48px] rounded-full border border-[#F2C77B]/65 bg-gradient-to-r from-[#FF4F91] to-[#8C184A] px-7 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_12px_30px_-8px_rgba(255,79,145,0.7)] transition hover:brightness-110 active:scale-95"
                  >
                    افتحي هديتك
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateWithTransition('lovemeter', 'lovemeter')}
                    className="min-h-[48px] rounded-full border border-[#F2C77B]/45 bg-[#2A0A1E]/80 px-7 py-3 text-sm font-medium text-[#FFF0E8] backdrop-blur-md transition hover:border-[#F2C77B] hover:bg-[#3F102B] active:scale-95"
                  >
                    مقياس الحب السحري
                  </button>
                </div>

                {/* Luminous real photo medallion showcasing Eman & Yousef together */}
                <div
                  className="mt-8 flex items-center justify-center gap-4 sm:gap-6"
                  style={{ animation: 'reveal-up 980ms cubic-bezier(0.16, 1, 0.3, 1) 580ms both' }}
                >
                  <div className="relative flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#FF4F91]/35 via-[#F2C77B]/20 to-transparent blur-2xl"
                    />
                    <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-[#F2C77B]/85 bg-[#1B0714] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.88),0_0_38px_-6px_rgba(255,79,145,0.5)] sm:h-44 sm:w-44">
                      <img
                        src={REAL_MEDIA.coupleTogether}
                        alt="يوسف وإيمان معًا"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-3 h-16 w-16 overflow-hidden rounded-full border-2 border-[#F2C77B] bg-[#1B0714] shadow-xl sm:h-20 sm:w-20">
                      <img
                        src={REAL_MEDIA.emanBacklit}
                        alt="إيمان"
                        className="h-full w-full object-cover object-[50%_22%]"
                      />
                    </div>
                    <div className="absolute -bottom-2 -left-3 h-14 w-14 overflow-hidden rounded-full border-2 border-[#FF9CBD]/90 bg-[#1B0714] shadow-xl sm:h-16 sm:w-16">
                      <img
                        src={REAL_MEDIA.heartHands}
                        alt="قلب بإيدينا"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <IllustratedChibi
                      src={ART_ASSETS.chibiEmbrace}
                      alt="رسم أنمي لطيف ليوسف وإيمان"
                      fallbackScene="roses"
                      className="w-40 md:w-44"
                    />
                  </div>
                </div>

                {/* Quiet scroll cue */}
                <button
                  type="button"
                  onClick={() => navigateWithTransition('story', 'story')}
                  aria-label="انزلي لبداية الحكاية"
                  className="mt-5 flex flex-col items-center gap-1 text-[11px] text-[#F2C77B]/85 transition hover:text-[#FFF0E8]"
                  style={{ animation: 'float-slow 3.2s ease-in-out infinite' }}
                >
                  <span>انزلي لبداية الحكاية</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </section>

            {/* Interactive World Map of 10 Realms */}
            <WorldMapSection
              discoveredRealms={worldProgress.discoveredRealms}
              onNavigateRealm={handleRailNavigate}
            />

            {/* Interactive Moonlit Love Garden & Secret Ladybug Easter Egg */}
            <LoveGardenSection
              foundRoses={worldProgress.foundGardenRoses}
              secretFound={worldProgress.foundSecretLadybug}
              onFindRose={markGardenRoseFound}
              onFindSecret={markSecretLadybugFound}
              onSecretBurst={triggerRoseStorm}
            />

            {/* Animated 6-Scene Cartoon Short Film */}
            <RomanticFilmSection />

            {/* Interactive Supporting Characters Cast */}
            <CharacterCastSection />

            {/* 6-Stage Interactive Dream Journey */}
            <DreamJourneySection onCelebrationBurst={triggerRoseStorm} />

            {/* 10 Animated Visual Mini-Stories */}
            <VisualStoriesSection />

            {/* 4 Interactive Animated World Parties */}
            <WorldPartiesSection onPartyBurst={triggerRoseStorm} />

            {/* 01 · Counter & Story Timeline */}
            <LoveCounterSection />

            {/* 02 · 3-Mode Gallery (1.jpg .. 10.jpg) */}
            <PhotoGallerySection />

            {/* 03 · 3D Flip Cards: Reasons I Love You */}
            <ReasonsSection onAllOpened={triggerBurst} />

            {/* 04 · Interactive Mood Letters: افتحيها لما... */}
            <MoodLettersSection
              onOpenBurst={triggerBurst}
              readIds={worldProgress.readMoodLetters}
              onRead={markMoodLetterRead}
            />

            {/* 05 · Enchanted Rose Bridge Promises */}
            <PromisesSection />

            {/* 06 · 3D Wax-Sealed 4 Real Love Letters */}
            <LoveLetterSection />

            {/* 07 · Interactive Infinity Love Meter */}
            <LoveMeterSection onMaxBurst={triggerBurst} />

            {/* 08 · Interactive Gift Box, Vouchers & Enchanted Sky Lanterns */}
            <SurpriseGiftSection onGiftBurst={triggerBurst} />

            {/* Official Golden Downloadable Love Certificate */}
            <LoveCertificateSection onCelebrate={triggerRoseStorm} />

            {/* 09 · Cinematic Starry Constellation Finale */}
            <FinaleSection
              onRestart={handleRestart}
              onBackToWorld={() => handleRailNavigate('world-map')}
              onOpenBonusSurprise={triggerRoseStorm}
            />
          </main>

          {/* Floating Rose Petal Storm Magic Button (bottom-right opposite MusicPlayer) */}
          <button
            type="button"
            onClick={triggerRoseStorm}
            aria-label="أطلقي مطر ورود"
            title="أطلقي مطر ورود وقلوب"
            className="fixed bottom-4 right-4 z-30 flex min-h-[44px] items-center gap-2 rounded-full border border-[#F2C77B]/40 bg-[#1B0714]/82 px-3.5 py-2 text-xs font-medium text-[#FFF0E8] shadow-[0_12px_32px_-8px_rgba(255,79,145,0.45)] backdrop-blur-xl transition hover:border-[#F2C77B] hover:bg-[#3A0E26]/90 active:scale-95 sm:bottom-5 sm:right-5 sm:px-4"
          >
            <Flower2 className="h-4 w-4 text-[#FF9CBD]" />
            <span className="hidden sm:inline">مطر ورود</span>
          </button>

          {/* Persistent Background Music Controller */}
          <MusicPlayer
            isPlaying={isMusicPlaying}
            volume={musicVolume}
            hasError={musicError}
            onToggle={handleToggleMusic}
            onVolumeChange={setMusicVolume}
            onRetry={handleRetryMusic}
          />
        </div>
      )}
    </div>
  );
}

export default App;
