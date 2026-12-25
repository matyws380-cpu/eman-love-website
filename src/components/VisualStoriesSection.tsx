import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, RotateCcw, Sparkles, X } from 'lucide-react';
import { STORY_TALES, type VisualStoryTale } from '../data/content';
import { playSparkleNote } from '../utils/soundFx';
import { RoseDivider } from './RomanticSvgs';
import { CharacterSprite } from './WorldCharacters';

export function VisualStoriesSection() {
  const [activeStory, setActiveStory] = useState<VisualStoryTale | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (!activeStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStory(null);
      else if (e.key === 'ArrowLeft') {
        setSceneIdx((i) => Math.min(activeStory.scenes.length - 1, i + 1));
      } else if (e.key === 'ArrowRight') {
        setSceneIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStory]);

  const openStory = (story: VisualStoryTale) => {
    setActiveStory(story);
    setSceneIdx(0);
    playSparkleNote();
  };

  const currentScene = activeStory ? activeStory.scenes[sceneIdx] : null;
  const isLastScene = activeStory ? sceneIdx === activeStory.scenes.length - 1 : false;

  return (
    <section
      id="stories"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Unique Open-Book Intro Header */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F2C77B]/40 bg-[#2C0B20]/80 shadow-[0_0_24px_rgba(242,199,123,0.22)]">
            <BookOpen className="h-6 w-6 text-[#F2C77B]" />
          </div>
          <p className="text-xs tracking-wide text-[#F2C77B]/90">كتاب الحكايات</p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            حكايات من عالمنا
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FFF0E8]/78 sm:text-base">
            عشر قصص قصيرة مرئية بمشاهد متحركة وشخصيات بتحكي كل حكاية قدامك.
          </p>
        </div>

        {/* 10 Animated Story Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STORY_TALES.map((tale) => (
            <button
              key={tale.id}
              type="button"
              onClick={() => openStory(tale)}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-5 text-right transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2C77B]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
                    style={{ borderColor: `${tale.accent}88`, color: tale.accent }}
                  >
                    {tale.number}
                  </span>
                  <div className="flex -space-x-2 space-x-reverse">
                    {tale.scenes[0].characters.slice(0, 2).map((ch) => (
                      <CharacterSprite key={ch} character={ch} className="h-10 w-10" />
                    ))}
                  </div>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold text-[#FFF0E8] group-hover:text-[#F2C77B] transition">
                  {tale.title}
                </h3>
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#FF9CBD]">
                <Sparkles className="h-3 w-3" />
                <span>شاهدي القصة</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Animated Story Theater Modal */}
      {activeStory && currentScene && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090209]/88 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
          onClick={() => setActiveStory(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#F2C77B]/45 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
            style={{ animation: 'reveal-up 340ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {/* Animated Scene Stage */}
            <div
              key={`${activeStory.id}-${sceneIdx}`}
              className="relative flex min-h-[300px] flex-col items-center justify-between overflow-hidden p-6 transition-all duration-500 sm:min-h-[340px] sm:p-8"
              style={{ background: currentScene.backdrop }}
            >
              {/* Top Header */}
              <div className="relative z-20 flex w-full items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium" style={{ color: activeStory.accent }}>
                    قصة {activeStory.number} · مشهد {sceneIdx + 1} من {activeStory.scenes.length}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#FFF0E8] sm:text-3xl">
                    {activeStory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  aria-label="إغلاق القصة"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2C77B]/40 bg-[#1B0714]/80 text-[#FFF0E8] hover:border-[#F2C77B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Animated Actors on Stage */}
              <div className="relative z-10 my-5 flex flex-wrap items-end justify-center gap-4 sm:gap-7">
                {currentScene.characters.map((ch, idx) => (
                  <div
                    key={ch}
                    style={{
                      animation: `float-slow ${2.4 + idx * 0.35}s ease-in-out ${idx * 0.15}s infinite`,
                    }}
                  >
                    <CharacterSprite character={ch} className="h-24 w-24 sm:h-32 sm:w-28" />
                  </div>
                ))}
              </div>

              {/* Dialogue Box */}
              <div className="relative z-20 w-full rounded-2xl border border-[#F2C77B]/30 bg-[#10040D]/80 p-4 text-center backdrop-blur-md">
                <p className="text-xs font-semibold text-[#F2C77B]">{currentScene.speaker}</p>
                <p className="font-display mt-1 text-lg leading-relaxed text-[#FFF0E8] sm:text-xl">
                  {currentScene.caption}
                </p>
                {isLastScene && (
                  <p className="mt-3 border-t border-[#F2C77B]/20 pt-3 text-sm font-medium text-[#FF9CBD]">
                    {activeStory.endingMessage}
                  </p>
                )}
              </div>
            </div>

            {/* Scene Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2C77B]/20 bg-[#160612]/95 px-5 py-4">
              <button
                type="button"
                disabled={sceneIdx === 0}
                onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#F2C77B]/30 bg-[#2A0A1E]/75 px-4 text-xs font-medium text-[#FFF0E8] disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
                <span>المشهد السابق</span>
              </button>

              <div className="flex items-center gap-2">
                {activeStory.scenes.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`المشهد ${i + 1}`}
                    onClick={() => setSceneIdx(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      sceneIdx === i ? 'w-6 bg-[#F2C77B]' : 'w-2.5 bg-[#FFF0E8]/28'
                    }`}
                  />
                ))}
              </div>

              {isLastScene ? (
                <button
                  type="button"
                  onClick={() => {
                    setSceneIdx(0);
                    playSparkleNote();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#F2C77B]/65 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-4 text-xs font-semibold text-[#FFF0E8]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>إعادة المشهد</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSceneIdx((i) => Math.min(activeStory.scenes.length - 1, i + 1));
                    playSparkleNote();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#F2C77B]/60 bg-[#3A0E26] px-4 text-xs font-semibold text-[#FFF0E8]"
                >
                  <span>المشهد التالي</span>
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
