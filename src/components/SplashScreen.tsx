import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { playSplashGateChime } from '../utils/soundFx';
import { SingleChibiSvg } from './ChibiCouple';

interface SplashScreenProps {
  onComplete: () => void;
}

type SplashPhase = 'star' | 'world' | 'walk' | 'meet' | 'title' | 'gate';

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<SplashPhase>('star');
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete();
  };

  const handleEnterPortal = () => {
    if (phase === 'gate') return;
    playSplashGateChime();
    setPhase('gate');
    window.setTimeout(finish, 950);
  };

  useEffect(() => {
    playSplashGateChime();
    const timers = [
      window.setTimeout(() => setPhase('world'), 750),
      window.setTimeout(() => setPhase('walk'), 1650),
      window.setTimeout(() => setPhase('meet'), 3200),
      window.setTimeout(() => setPhase('title'), 4300),
    ];
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Luminous Canvas heart + floating golden stardust
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: width < 640 ? 55 : 95 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      r: 0.7 + (i % 3) * 0.7,
      phase: Math.random() * Math.PI * 2,
    }));

    const scaleBase = Math.min(width, height) * 0.0085;
    const totalHeart = width < 640 ? 72 : 110;
    const colors = ['#FF4F91', '#FF9CBD', '#F2C77B', '#FFF0E8'];
    const heartParticles = Array.from({ length: totalHeart }, (_, i) => {
      const t = (Math.PI * 2 * i) / totalHeart;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      return {
        x: width * 0.5 + (Math.random() - 0.5) * width * 0.8,
        y: height * 0.35 + (Math.random() - 0.5) * height * 0.6,
        tx: width * 0.5 + hx * scaleBase,
        ty: height * 0.33 + hy * scaleBase,
        r: 1.5 + (i % 3) * 0.8,
        color: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2,
      };
    });

    const petals = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * width,
      y: -Math.random() * height,
      vx: -0.5 - Math.random() * 0.7,
      vy: 1.1 + Math.random() * 1.4,
      r: 4 + (i % 3) * 2,
      rot: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? '#F2C77B' : i % 2 === 0 ? '#FF4F91' : '#FF9CBD',
    }));

    let frame = 0;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Twinkling night stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.25 + 0.65 * Math.abs(Math.sin(frame * 0.025 + s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#FFF0E8';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Form heart particles after meeting phase
      const showHeart = phase === 'meet' || phase === 'title' || phase === 'gate';
      if (showHeart) {
        const pulse = prefersReduced ? 1 : 1 + Math.sin(frame * 0.06) * 0.045;
        const cx = width * 0.5;
        const cy = height * 0.33;
        for (let i = 0; i < heartParticles.length; i++) {
          const p = heartParticles[i];
          const targetX = cx + (p.tx - cx) * pulse;
          const targetY = cy + (p.ty - cy) * pulse;
          if (prefersReduced) {
            p.x = targetX;
            p.y = targetY;
          } else {
            p.x += (targetX - p.x) * 0.08;
            p.y += (targetY - p.y) * 0.08;
          }
          ctx.globalAlpha = 0.65 + 0.35 * Math.sin(frame * 0.08 + p.phase);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      // Drifting petals
      if (!prefersReduced && phase !== 'star') {
        for (let i = 0; i < petals.length; i++) {
          const pt = petals[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.rot += 0.03;
          if (pt.y > height + 20) {
            pt.y = -20;
            pt.x = Math.random() * width * 1.1;
          }
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = 0.62;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.r, pt.r * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [phase]);

  const isWorldShown = phase !== 'star';
  const isWalking = phase === 'walk' || phase === 'meet' || phase === 'title' || phase === 'gate';
  const isMeeting = phase === 'meet' || phase === 'title' || phase === 'gate';
  const showTitle = phase === 'title';
  const isGateOpen = phase === 'gate';

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[#060208]"
      role="dialog"
      aria-label="افتتاحية عالم إيمان السينمائية"
    >
      {/* Dual 3D Light Gate Doors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-40 w-1/2 transition-transform duration-1000 ease-in-out"
        style={{
          background:
            'radial-gradient(circle at 100% 45%, rgba(242,199,123,0.18) 0%, rgba(45,10,30,0.92) 48%, #090209 100%)',
          borderRight: '2px solid rgba(242,199,123,0.65)',
          transform: isGateOpen ? 'translateX(-102%)' : 'translateX(0)',
          opacity: isGateOpen ? 1 : 0,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-40 w-1/2 transition-transform duration-1000 ease-in-out"
        style={{
          background:
            'radial-gradient(circle at 0% 45%, rgba(242,199,123,0.18) 0%, rgba(45,10,30,0.92) 48%, #090209 100%)',
          borderLeft: '2px solid rgba(242,199,123,0.65)',
          transform: isGateOpen ? 'translateX(102%)' : 'translateX(0)',
          opacity: isGateOpen ? 1 : 0,
        }}
      />

      {/* Camera Zoom Wrapper */}
      <div
        className={`relative h-full w-full transition-transform duration-1000 ease-in-out ${
          isGateOpen ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Night Sky Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: isWorldShown ? 1 : 0.15,
            background:
              'radial-gradient(ellipse at 50% 34%, #52133C 0%, #24071B 48%, #0A030B 100%)',
          }}
        />

        {/* Single Guiding Opening Star */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ${
            phase === 'star' ? 'scale-100 opacity-100' : 'scale-[6] opacity-0'
          }`}
        >
          <div className="h-4 w-4 rounded-full bg-[#FFF7EE] shadow-[0_0_40px_14px_rgba(242,199,123,0.9)]" />
        </div>

        {/* Canvas Stars + Heart Particles + Petals */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Moon & Fairytale Castle Silhouette Backdrop */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] transition-all duration-1000 ${
            isWorldShown ? 'translate-y-0 opacity-100' : 'translate-y-14 opacity-0'
          }`}
        >
          {/* Giant glowing moon */}
          <div
            className="absolute left-1/2 bottom-44 h-44 w-44 -translate-x-1/2 rounded-full sm:bottom-52 sm:h-56 sm:w-56"
            style={{
              background:
                'radial-gradient(circle at 38% 34%, #FFF8EE 0%, #F7DFC0 55%, #C99658 100%)',
              boxShadow: '0 0 90px 24px rgba(242,199,123,0.28)',
            }}
          />

          {/* Castle SVG */}
          <svg
            viewBox="0 0 1200 280"
            preserveAspectRatio="xMidYMax slice"
            className="h-[220px] w-full sm:h-[260px]"
            fill="none"
          >
            {/* Distant hills */}
            <path d="M0 200Q240 130 520 190T1200 175V280H0Z" fill="#1E0718" />
            {/* Castle silhouette */}
            <g fill="#160412" stroke="#F2C77B" strokeOpacity="0.22" strokeWidth="1.4">
              <rect x="490" y="138" width="220" height="80" />
              <rect x="520" y="96" width="44" height="122" />
              <polygon points="512,96 542,46 572,96" />
              <rect x="636" y="96" width="44" height="122" />
              <polygon points="628,96 658,46 688,96" />
              <rect x="576" y="68" width="48" height="150" />
              <polygon points="568,68 600,12 632,68" />
              {/* Glowing castle windows */}
              <circle cx="600" cy="112" r="7" fill="#F2C77B" opacity="0.72" />
              <rect x="537" y="128" width="10" height="16" rx="5" fill="#FF9CBD" opacity="0.65" />
              <rect x="653" y="128" width="10" height="16" rx="5" fill="#FF9CBD" opacity="0.65" />
            </g>
            {/* Rose garden ground */}
            <path d="M0 220Q360 192 600 220T1200 210V280H0Z" fill="#2A081E" />
            {/* Golden pathway */}
            <path d="M510 280L585 215H615L690 280Z" fill="rgba(242,199,123,0.18)" />
          </svg>
        </div>

        {/* Animated Cartoon Characters: Yousef walking with rose & Eman emerging from garden */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-14 z-20 mx-auto flex max-w-2xl items-end justify-center sm:bottom-16 ${
            isWorldShown ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transition: 'opacity 700ms ease' }}
        >
          {/* Yousef approaching from the left */}
          <div
            className="transition-all duration-[1500ms] ease-out"
            style={{
              transform: isMeeting
                ? 'translateX(14px)'
                : isWalking
                  ? 'translateX(-48px)'
                  : 'translateX(-170px)',
            }}
          >
            <SingleChibiSvg
              character="yousef"
              holdingRose={isMeeting}
              wave={!isMeeting}
              className="h-32 w-28 sm:h-40 sm:w-36"
            />
          </div>

          {/* Glowing burst heart right between them when they meet */}
          <div
            aria-hidden="true"
            className={`absolute bottom-24 left-1/2 -translate-x-1/2 transition-all duration-700 ${
              isMeeting ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF4F91]/25 blur-[1px]"
              style={{ animation: 'heart-breathe 2s ease-in-out infinite' }}
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#F2C77B]" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>

          {/* Eman approaching from the right */}
          <div
            className="transition-all duration-[1500ms] ease-out"
            style={{
              transform: isMeeting
                ? 'translateX(-14px)'
                : isWalking
                  ? 'translateX(48px)'
                  : 'translateX(170px)',
            }}
          >
            <SingleChibiSvg
              character="eman"
              celebrating={isMeeting}
              wave={!isMeeting}
              className="h-32 w-28 sm:h-40 sm:w-36"
            />
          </div>
        </div>

        {/* Center Title & Enter Button */}
        <div
          className={`relative z-30 flex h-full flex-col items-center justify-start px-5 pt-16 text-center transition-all duration-700 sm:pt-24 ${
            showTitle ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0 pointer-events-none'
          }`}
        >
          <p className="font-display text-3xl font-bold leading-snug text-gold-shimmer drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-5xl">
            إيمان.. أنتِ أجمل حكاية في عالمي
          </p>
          <p className="mt-3 max-w-md text-sm text-[#FFF0E8]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base">
            استعدي للدخول إلى عالم صنعه يوسف من أجلك
          </p>

          <button
            type="button"
            onClick={handleEnterPortal}
            className="mt-7 inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#F2C77B]/75 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-8 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_14px_38px_-8px_rgba(255,79,145,0.75)] transition hover:brightness-110 active:scale-95"
          >
            <Sparkles className="h-4 w-4 text-[#FFE6A8]" />
            <span>ادخلي إلى عالمنا</span>
          </button>
        </div>
      </div>

      {/* Skip button always accessible */}
      <button
        type="button"
        onClick={finish}
        className="fixed bottom-5 left-5 z-50 min-h-[40px] rounded-full border border-[#F2C77B]/35 bg-[#1B0714]/80 px-4 py-1.5 text-xs text-[#FFF0E8]/85 backdrop-blur-md transition hover:border-[#F2C77B] hover:text-[#F2C77B]"
      >
        تخطي المشهد
      </button>
    </div>
  );
}
