import { useEffect, useState } from 'react';

interface ChapterItem {
  id: string;
  label: string;
}

interface ChapterProgressProps {
  chapters: ChapterItem[];
  onNavigate: (id: string) => void;
}

export function ChapterProgress({ chapters, onNavigate }: ChapterProgressProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? 'top');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);

      const probe = scrollTop + window.innerHeight * 0.36;
      let current = chapters[0]?.id ?? 'top';
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probe) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapters]);

  return (
    <>
      {/* Delicate top hairline progress ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-right bg-gradient-to-l from-[#F2C77B] via-[#FF4F91] to-[#FF9CBD] shadow-[0_0_12px_rgba(255,79,145,0.75)] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Desktop quiet side chapter rail */}
      <nav
        aria-label="فصول الحكاية"
        className="fixed left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3.5 lg:flex"
      >
        {chapters.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(ch.id)}
              title={ch.label}
              aria-label={ch.label}
              className="group relative flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 bg-gradient-to-br from-[#F2C77B] to-[#FF4F91] shadow-[0_0_14px_rgba(255,79,145,0.85)]'
                    : 'h-1.5 w-1.5 bg-[#FFF0E8]/35 group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-[#FF9CBD]'
                }`}
              />
              <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-full border border-[#F2C77B]/25 bg-[#1B0612]/90 px-2.5 py-1 text-[11px] text-[#FFF0E8] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                {ch.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
