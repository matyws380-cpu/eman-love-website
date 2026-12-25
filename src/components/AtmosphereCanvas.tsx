import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
  isHeart: boolean;
}

interface AtmosphereCanvasProps {
  intensity?: 'lock' | 'world';
  burstTrigger?: number;
}

function drawMiniHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 12, size / 12);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.bezierCurveTo(0, -1, -6, -1, -6, 3);
  ctx.bezierCurveTo(-6, 7, 0, 10, 0, 11.5);
  ctx.bezierCurveTo(0, 10, 6, 7, 6, 3);
  ctx.bezierCurveTo(6, -1, 0, -1, 0, 3);
  ctx.fill();
  ctx.restore();
}

export function AtmosphereCanvas({
  intensity = 'world',
  burstTrigger = 0,
}: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstParticlesRef = useRef<BurstParticle[]>([]);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.44;
    const colors = ['#FF4F91', '#FF9CBD', '#F2C77B', '#FFF0E8'];
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.24;
      const speed = 2 + Math.random() * 4.8;
      burstParticlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        r: 2.2 + Math.random() * 3.4,
        life: 0,
        maxLife: 54 + Math.random() * 32,
        color: colors[i % colors.length],
        isHeart: i % 4 === 0,
      });
    }
  }, [burstTrigger]);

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
    let lastTrailTime = 0;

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

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastTrailTime < 46) return;
      lastTrailTime = now;
      if (burstParticlesRef.current.length > 130) return;
      const colors = ['#F2C77B', '#FF9CBD', '#FF4F91'];
      burstParticlesRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.6 - Math.random() * 1.1,
        r: 2 + Math.random() * 3.5,
        life: 0,
        maxLife: 34 + Math.random() * 18,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHeart: Math.random() < 0.34,
      });
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      if (burstParticlesRef.current.length > 140) return;
      const colors = ['#FF4F91', '#F2C77B', '#FF9CBD', '#FFF0E8'];
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.35;
        const speed = 1 + Math.random() * 2.4;
        burstParticlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          r: 2.2 + Math.random() * 2.8,
          life: 0,
          maxLife: 36 + Math.random() * 18,
          color: colors[i % colors.length],
          isHeart: i % 3 === 0,
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const starCount = width < 640 ? 52 : intensity === 'lock' ? 84 : 104;
    const dustCount = width < 640 ? 16 : intensity === 'lock' ? 28 : 26;

    const starColors = ['#FFF0E8', '#F2C77B', '#FF9CBD', '#FFFFFF'];
    const dustColors = ['#FF4F91', '#FF9CBD', '#F2C77B'];

    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.55,
      alpha: 0.3 + Math.random() * 0.65,
      twinkleSpeed: 0.008 + Math.random() * 0.022,
      phase: Math.random() * Math.PI * 2,
      color: starColors[i % starColors.length],
    }));

    const dust: DustParticle[] = Array.from({ length: dustCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.18 - Math.random() * 0.36,
      r: 1.1 + Math.random() * 2.1,
      alpha: 0.2 + Math.random() * 0.45,
      color: dustColors[i % dustColors.length],
    }));

    const shootingStars: ShootingStar[] = [];
    let t = 0;
    let nextShootAt = 160;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      t += 1;

      // Twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const flicker = prefersReduced
          ? 0.85
          : 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.alpha * flicker;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        // Gentle drifting dust
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.x += d.vx + Math.sin(t * 0.01 + i) * 0.08;
          d.y += d.vy;
          if (d.y < -12) {
            d.y = height + 12;
            d.x = Math.random() * width;
          }
          if (d.x < -12) d.x = width + 12;
          if (d.x > width + 12) d.x = -12;

          ctx.globalAlpha = d.alpha * (0.65 + 0.35 * Math.sin(t * 0.025 + i));
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Occasional shooting stars across the night sky
        if (t >= nextShootAt) {
          nextShootAt = t + 210 + Math.floor(Math.random() * 240);
          shootingStars.push({
            x: width * (0.35 + Math.random() * 0.6),
            y: height * (0.04 + Math.random() * 0.25),
            vx: -7.5 - Math.random() * 3.5,
            vy: 3.1 + Math.random() * 1.8,
            length: 90 + Math.random() * 55,
            life: 0,
            maxLife: 48,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const sh = shootingStars[i];
          sh.x += sh.vx;
          sh.y += sh.vy;
          sh.life += 1;
          const p = sh.life / sh.maxLife;
          if (p >= 1) {
            shootingStars.splice(i, 1);
            continue;
          }
          const alpha = p < 0.2 ? p * 5 : (1 - p) * 1.2;
          const mag = Math.hypot(sh.vx, sh.vy);
          const tailX = sh.x - (sh.vx / mag) * sh.length;
          const tailY = sh.y - (sh.vy / mag) * sh.length;
          const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 240, 232, ${Math.min(1, alpha * 0.9)})`);
          grad.addColorStop(0.4, `rgba(242, 199, 123, ${alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(255, 79, 145, 0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sh.x, sh.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }

      // Burst & interactive pointer trail particles (sparks & mini-hearts)
      const bursts = burstParticlesRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.96;
        b.vy = b.vy * 0.96 + 0.03;
        b.life += 1;
        const progress = b.life / b.maxLife;
        if (progress >= 1) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (1 - progress) * 0.9;
        if (b.isHeart) {
          drawMiniHeart(ctx, b.x, b.y, b.r * 2.1 * (1 - progress * 0.3), b.color);
        } else {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * (1 - progress * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
