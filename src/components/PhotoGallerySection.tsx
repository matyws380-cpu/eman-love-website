import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GalleryHorizontalEnd,
  Heart,
  LayoutGrid,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PHOTO_MEMORIES, REAL_MEDIA, type PhotoMemory } from '../data/content';
import { playSparkleNote } from '../utils/soundFx';
import { ChibiCouple } from './ChibiCouple';
import { CornerFlourish, RoseDivider } from './RomanticSvgs';

type GalleryMode = 'coverflow' | 'polaroid' | 'grid';

const POLAROID_TILTS = [-3.5, 2.8, -2, 3.6, -2.8, 2.2, -3.5, 2.6, -2.2, 3];
const LIKES_KEY = 'eman_gallery_likes_v1';

function getObjectPosClass(pos: PhotoMemory['objectPosition']) {
  if (pos === 'upper') return 'object-[50%_22%]';
  if (pos === 'top') return 'object-top';
  return 'object-center';
}

export function PhotoGallerySection() {
  const [mode, setMode] = useState<GalleryMode>('coverflow');
  const [activeIndex, setActiveIndex] = useState(0);
  const [fallbackActive, setFallbackActive] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [likedIds, setLikedIds] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(LIKES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [1, 3];
  });

  const dragStartXRef = useRef<number | null>(null);
  const total = PHOTO_MEMORIES.length;

  useEffect(() => {
    try {
      window.localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore storage errors
    }
  }, [likedIds]);

  const toggleLike = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    playSparkleNote();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const useFallback = (filename: string) => {
    setFallbackActive((prev) => (prev[filename] ? prev : { ...prev, [filename]: true }));
  };

  const getDisplaySrc = (photo: PhotoMemory) =>
    fallbackActive[photo.filename] ? photo.fallbackSrc : photo.src;

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };
  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const openLightboxAt = (idx: number) => {
    setActiveIndex(idx);
    setZoom(1);
    setLightboxOpen(true);
    playSparkleNote();
  };

  useEffect(() => {
    if (!isAutoPlaying || lightboxOpen || mode !== 'coverflow') return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, lightboxOpen, mode, total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoom(1);
      } else if (e.key === 'ArrowLeft') {
        goNext();
      } else if (e.key === 'ArrowRight') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) goPrev();
    else goNext();
  };

  const activePhoto = PHOTO_MEMORIES[activeIndex];
  const activeDisplaySrc = getDisplaySrc(activePhoto);
  const isActiveLiked = likedIds.includes(activePhoto.id);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const modes: Array<{ key: GalleryMode; label: string; Icon: typeof GalleryHorizontalEnd }> = [
    { key: 'coverflow', label: 'كاروسيل 3D', Icon: GalleryHorizontalEnd },
    { key: 'polaroid', label: 'حائط بولارويد', Icon: Sparkles },
    { key: 'grid', label: 'معرض سينمائي', Icon: LayoutGrid },
  ];

  return (
    <section
      id="gallery"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٢ · معرض الذكريات</p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            عشر لحظات في القلب
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-xl font-display text-lg text-[#FFF0E8]/90 sm:text-xl">
            «بعض اللحظات لا تُنسى.. لأنها تسكن القلب»
          </p>
          <p className="mx-auto mt-2 max-w-lg text-xs text-[#F2C77B]/80 sm:text-sm">
            صورنا الحقيقية معًا بكل تفاصيلها — اختاري طريقة العرض اللي تعجبك واضغطي على أي صورة تشوفيها بملء الشاشة.
          </p>
        </div>

        {/* Featured Golden Couple & Heart-Hands Spotlight */}
        <div className="glass-panel relative mx-auto mb-12 max-w-4xl overflow-hidden rounded-3xl border border-[#F2C77B]/35 p-4 sm:p-6">
          <CornerFlourish className="pointer-events-none absolute right-2 top-2 h-8 w-8" />
          <CornerFlourish className="pointer-events-none absolute left-2 top-2 h-8 w-8 -scale-x-100" />
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-5">
            <button
              type="button"
              onClick={() => openLightboxAt(0)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2C77B]/45 bg-[#180511] text-right shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]"
            >
              <img
                src={REAL_MEDIA.coupleTogether}
                alt="يوسف وإيمان معًا"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10050D]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 right-4 left-4 flex items-end justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#F2C77B]">أغلى صورة</span>
                  <p className="font-display text-lg font-bold text-[#FFF0E8]">
                    إحنا سوا — يوسف وإيمان
                  </p>
                </div>
                <Heart className="h-5 w-5 fill-[#FF4F91] text-[#FF4F91] drop-shadow-[0_0_10px_rgba(255,79,145,0.8)]" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => openLightboxAt(2)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2C77B]/45 bg-[#180511] text-right shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]"
            >
              <img
                src={REAL_MEDIA.heartHands}
                alt="قلب بإيدينا"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10050D]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 right-4 left-4 flex items-end justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#F2C77B]">وعد بينا</span>
                  <p className="font-display text-lg font-bold text-[#FFF0E8]">
                    إيدينا في قلب واحد للأبد
                  </p>
                </div>
                <Heart className="h-5 w-5 fill-[#F2C77B] text-[#F2C77B] drop-shadow-[0_0_10px_rgba(242,199,123,0.7)]" />
              </div>
            </button>
          </div>
        </div>

        {/* Luxury Mode Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <div
            role="tablist"
            aria-label="طريقة عرض الصور"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#F2C77B]/25 bg-[#1B0714]/82 p-1.5 backdrop-blur-md"
          >
            {modes.map(({ key, label, Icon }) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMode(key);
                    playSparkleNote();
                  }}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] text-[#14050E] shadow-[0_6px_20px_-6px_rgba(255,79,145,0.65)]'
                      : 'text-[#FFF0E8]/80 hover:bg-[#3A0E26]/60 hover:text-[#FFF0E8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4F91]/30 bg-[#2A0A1D]/70 px-3.5 py-2 text-xs text-[#FF9CBD]">
            <Heart className="h-3.5 w-3.5 fill-[#FF4F91] text-[#FF4F91]" />
            <span className="tabular-nums">{likedIds.length}</span>
            <span>مفضلة</span>
          </span>
        </div>

        {/* MODE 1: 3D Coverflow Carousel */}
        {mode === 'coverflow' && (
          <div style={{ animation: 'reveal-up 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <div
              className="perspective-1600 relative mx-auto flex h-[395px] w-full max-w-5xl touch-pan-y select-none items-center justify-center overflow-hidden sm:h-[470px]"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              {PHOTO_MEMORIES.map((photo, idx) => {
                const offset = getOffset(idx);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                if (absOffset > 2) return null;

                const translateX = offset * 175;
                const translateZ = isCenter ? 68 : absOffset === 1 ? -95 : -200;
                const rotateY = offset * -22;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.62;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.56 : 0.22;
                const src = getDisplaySrc(photo);
                const liked = likedIds.includes(photo.id);

                return (
                  <div
                    key={photo.id}
                    onClick={() => (isCenter ? openLightboxAt(idx) : setActiveIndex(idx))}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isCenter) openLightboxAt(idx);
                        else setActiveIndex(idx);
                      }
                    }}
                    aria-label={photo.caption}
                    className="group absolute aspect-[4/5] w-[256px] overflow-hidden rounded-3xl border bg-[#1B0714] transition-all duration-500 ease-out sm:w-[316px]"
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: 30 - absOffset * 10,
                      borderColor: isCenter
                        ? 'rgba(242, 199, 123, 0.82)'
                        : 'rgba(255, 156, 189, 0.22)',
                      boxShadow: isCenter
                        ? '0 32px 74px -16px rgba(0,0,0,0.88), 0 0 46px -8px rgba(255,79,145,0.48)'
                        : '0 20px 45px -16px rgba(0,0,0,0.75)',
                    }}
                  >
                    <img
                      src={src}
                      alt={photo.caption}
                      loading={isCenter ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() => useFallback(photo.filename)}
                      className={`h-full w-full object-cover ${getObjectPosClass(photo.objectPosition)}`}
                      style={
                        isCenter
                          ? { animation: 'ken-burns-soft 16s ease-in-out infinite' }
                          : undefined
                      }
                      draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#10050D]/95 via-[#10050D]/48 to-transparent p-5 pt-16 text-right">
                      <p className="font-display text-xl font-bold text-[#FFF0E8]">
                        {photo.caption}
                      </p>
                      <p className="mt-0.5 text-xs text-[#FFF0E8]/78">{photo.whisper}</p>
                    </div>
                    {isCenter && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => toggleLike(photo.id, e)}
                          aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-90 ${
                            liked
                              ? 'border-[#FF4F91]/80 bg-[#FF4F91]/25 text-[#FF4F91]'
                              : 'border-[#F2C77B]/45 bg-[#10050D]/60 text-[#FFF0E8]/85 hover:border-[#FF9CBD]'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${liked ? 'fill-[#FF4F91]' : ''}`} />
                        </button>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2C77B]/50 bg-[#10050D]/65 text-[#F2C77B] opacity-0 backdrop-blur-md transition group-hover:opacity-100"
                        >
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Caption + Controls */}
            <div className="mt-5 flex flex-col items-center gap-5">
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[#FFF0E8]">
                  {activePhoto.caption}
                </p>
                <p className="mt-1 text-sm text-[#FF9CBD]/90">{activePhoto.whisper}</p>
                <p className="mt-1 text-xs tabular-nums text-[#F2C77B]/80" dir="ltr">
                  {activePhoto.id} / {total}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="الصورة السابقة"
                  className="flex h-12 w-12 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/75 text-[#FFF0E8] transition hover:border-[#F2C77B] hover:bg-[#42102C] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleLike(activePhoto.id)}
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition active:scale-95 ${
                    isActiveLiked
                      ? 'border-[#FF4F91]/75 bg-[#FF4F91]/20 text-[#FFD4E5]'
                      : 'border-[#F2C77B]/35 bg-[#2A0A1D]/75 text-[#FFF0E8]/85 hover:border-[#FF9CBD]'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isActiveLiked ? 'fill-[#FF4F91] text-[#FF4F91]' : 'text-[#FF9CBD]'}`}
                  />
                  <span>{isActiveLiked ? 'في قلبي' : 'أعجبتني'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((p) => !p)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F2C77B]/35 bg-[#2A0A1E]/75 px-4 py-1.5 text-xs font-medium text-[#F2C77B] transition hover:border-[#F2C77B] hover:bg-[#3F102C]"
                >
                  {isAutoPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  <span>{isAutoPlaying ? 'إيقاف العرض' : 'عرض تلقائي'}</span>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="الصورة التالية"
                  className="flex h-12 w-12 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/75 text-[#FFF0E8] transition hover:border-[#F2C77B] hover:bg-[#42102C] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              </div>

              {/* Thumbnail Memory Strip */}
              <div className="mx-auto flex w-full max-w-3xl items-center justify-start gap-2 overflow-x-auto px-2 pb-2 sm:justify-center">
                {PHOTO_MEMORIES.map((p, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        playSparkleNote();
                      }}
                      aria-label={`اختر ${p.caption}`}
                      className={`relative h-14 w-12 shrink-0 overflow-hidden rounded-xl border transition-all duration-300 sm:h-16 sm:w-14 ${
                        selected
                          ? 'scale-105 border-[#F2C77B] shadow-[0_0_16px_rgba(242,199,123,0.6)]'
                          : 'border-[#F2C77B]/20 opacity-55 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={getDisplaySrc(p)}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover ${getObjectPosClass(p.objectPosition)}`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => openLightboxAt(activeIndex)}
                className="text-xs font-medium text-[#FF9CBD] underline decoration-[#FF9CBD]/40 underline-offset-4 transition hover:text-[#FFF0E8]"
              >
                فتح الصورة بملء الشاشة
              </button>
            </div>
          </div>
        )}

        {/* MODE 2: Chic Scattered Polaroid Wall */}
        {mode === 'polaroid' && (
          <div
            className="grid grid-cols-1 gap-7 px-2 py-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5"
            style={{ animation: 'reveal-up 460ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {PHOTO_MEMORIES.map((photo, idx) => {
              const tilt = POLAROID_TILTS[idx % POLAROID_TILTS.length];
              const liked = likedIds.includes(photo.id);
              return (
                <div
                  key={photo.id}
                  onClick={() => openLightboxAt(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightboxAt(idx);
                    }
                  }}
                  aria-label={`عرض ${photo.caption}`}
                  className="polaroid-card group relative mx-auto w-full max-w-[244px] cursor-pointer rounded-xl p-3 pb-5 text-center transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#F2C77B]"
                  style={{ transform: `rotate(${tilt}deg)` }}
                >
                  <button
                    type="button"
                    onClick={(e) => toggleLike(photo.id, e)}
                    aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#8C184A] shadow transition hover:scale-110"
                  >
                    <Heart className={`h-4 w-4 ${liked ? 'fill-[#FF4F91] text-[#FF4F91]' : ''}`} />
                  </button>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#1B0714]">
                    <img
                      src={getDisplaySrc(photo)}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      onError={() => useFallback(photo.filename)}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${getObjectPosClass(photo.objectPosition)}`}
                    />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-[#3D0D25]">
                    {photo.caption}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#7D405A]">{photo.whisper}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* MODE 3: Editorial Cinematic Bento Grid */}
        {mode === 'grid' && (
          <div
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4"
            style={{ animation: 'reveal-up 460ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {PHOTO_MEMORIES.map((photo, idx) => {
              const isFeatured = Boolean(photo.featured);
              const liked = likedIds.includes(photo.id);
              return (
                <div
                  key={photo.id}
                  onClick={() => openLightboxAt(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightboxAt(idx);
                    }
                  }}
                  aria-label={`عرض ${photo.caption}`}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-[#F2C77B]/28 bg-[#1B0714] text-right shadow-[0_20px_48px_-16px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-1 hover:border-[#F2C77B]/80 ${
                    isFeatured
                      ? 'col-span-2 aspect-[4/3] sm:aspect-[16/10]'
                      : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={getDisplaySrc(photo)}
                    alt={photo.caption}
                    loading="lazy"
                    decoding="async"
                    onError={() => useFallback(photo.filename)}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${getObjectPosClass(photo.objectPosition)}`}
                  />
                  <button
                    type="button"
                    onClick={(e) => toggleLike(photo.id, e)}
                    aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#10050D]/60 text-[#FFF0E8] backdrop-blur-md transition hover:scale-110"
                  >
                    <Heart className={`h-4 w-4 ${liked ? 'fill-[#FF4F91] text-[#FF4F91]' : ''}`} />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#10050D]/95 via-[#10050D]/35 to-transparent p-4 pt-12 sm:p-5">
                    <p className="font-display text-lg font-bold text-[#FFF0E8] sm:text-xl">
                      {photo.caption}
                    </p>
                    <p className="mt-0.5 hidden text-xs text-[#FFF0E8]/75 sm:block">
                      {photo.whisper}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <ChibiCouple scene="memories" compact className="mt-10" />
      </div>

      {/* Fullscreen Lightbox with Dynamic Blurred Background from Active Image */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#090208] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة بملء الشاشة"
        >
          <img
            src={activeDisplaySrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-44 blur-3xl transition-all duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0D030A]/65"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex w-full max-w-5xl items-center justify-between gap-4">
            <div className="text-right">
              <p className="font-display text-xl text-[#FFF0E8]">{activePhoto.caption}</p>
              <p className="text-xs text-[#FF9CBD]/90">{activePhoto.whisper}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleLike(activePhoto.id)}
                aria-label="إضافة للمفضلة"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2C77B]/40 bg-[#2A0A1D]/85 backdrop-blur-md transition hover:border-[#FF9CBD]"
              >
                <Heart
                  className={`h-4 w-4 ${isActiveLiked ? 'fill-[#FF4F91] text-[#FF4F91]' : 'text-[#FFF0E8]'}`}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoom(1);
                }}
                className="flex min-h-[42px] items-center gap-2 rounded-full border border-[#F2C77B]/45 bg-[#2A0A1D]/85 px-4 text-xs font-medium text-[#FFF0E8] backdrop-blur-md transition hover:bg-[#42102C]"
              >
                <X className="h-4 w-4 text-[#F2C77B]" />
                <span>العودة</span>
              </button>
            </div>
          </div>

          {/* Image viewport */}
          <div className="relative z-10 my-4 flex w-full max-w-4xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-[#F2C77B]/35 bg-[#12040D]/55 backdrop-blur-sm">
            <div
              key={activePhoto.id}
              className="flex h-full w-full items-center justify-center transition-transform duration-300"
              style={{
                transform: `scale(${zoom})`,
                animation: 'reveal-up 340ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img
                src={activeDisplaySrc}
                alt={activePhoto.caption}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="السابق"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/85 text-[#FFF0E8] hover:border-[#F2C77B]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
              aria-label="تصغير الصورة"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/85 text-[#FFF0E8] hover:border-[#F2C77B]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="إعادة الحجم الطبيعي"
              className="flex h-11 items-center gap-1.5 rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/85 px-4 text-xs tabular-nums text-[#F2C77B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{Math.round(zoom * 100)}%</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.35).toFixed(2))))}
              aria-label="تكبير الصورة"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/85 text-[#FFF0E8] hover:border-[#F2C77B]"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="التالي"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F2C77B]/35 bg-[#2A0A1D]/85 text-[#FFF0E8] hover:border-[#F2C77B]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
