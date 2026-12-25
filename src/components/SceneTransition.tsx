export type TransitionTheme =
  | 'world-map'
  | 'garden'
  | 'film'
  | 'characters'
  | 'journey'
  | 'stories'
  | 'parties'
  | 'letter'
  | 'gallery'
  | 'surprise'
  | 'story'
  | 'reasons'
  | 'moods'
  | 'promises'
  | 'lovemeter'
  | 'finale'
  | null;

interface SceneTransitionProps {
  theme: TransitionTheme;
}

export function SceneTransition({ theme }: SceneTransitionProps) {
  if (!theme) return null;

  const meta: Record<Exclude<TransitionTheme, null>, { chapter: string; label: string }> = {
    'world-map': { chapter: 'الخريطة', label: 'استكشفي عوالم إيمان العشرة' },
    garden: { chapter: 'الحديقة', label: 'حديقة الحب والفوانيس' },
    film: { chapter: 'الفيلم', label: 'حكايتنا.. فيلم لا ينتهي' },
    characters: { chapter: 'الشخصيات', label: 'أصدقاء عالمنا السحري' },
    journey: { chapter: 'الرحلة', label: 'رحلتنا في عالم الأحلام' },
    stories: { chapter: 'الحكايات', label: 'قصص قصيرة مرئية' },
    parties: { chapter: 'الحفلات', label: 'احتفالات عالمنا' },
    story: { chapter: '٠١', label: 'من هنا بدأت الحكاية' },
    gallery: { chapter: '٠٢', label: 'صورنا اللي في القلب' },
    reasons: { chapter: '٠٣', label: 'أسباب حبي ليكي' },
    moods: { chapter: '٠٤', label: 'افتحيها لما...' },
    promises: { chapter: '٠٥', label: 'جسر الوعود' },
    letter: { chapter: '٠٦', label: 'أربع رسائل من القلب' },
    lovemeter: { chapter: '٠٧', label: 'مقياس الحب السحري' },
    surprise: { chapter: '٠٨', label: 'هدية ومفاجأة لدعسوقتي' },
    finale: { chapter: '٠٩', label: 'صفحة جديدة لينا' },
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#10050D]/80 backdrop-blur-lg"
      style={{ animation: 'reveal-up 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Sweeping silk golden light band */}
      <div
        className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-l from-transparent via-[#F2C77B] to-transparent opacity-80"
        style={{ animation: 'transition-sweep 620ms cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      />

      {/* Soft central halo */}
      <div
        className="absolute h-64 w-64 rounded-full bg-[#FF4F91]/25 blur-3xl"
        style={{ animation: 'heart-breathe 1.6s ease-in-out infinite' }}
      />

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span className="font-display text-sm tracking-[0.25em] text-[#F2C77B]/85">
          {meta[theme].chapter}
        </span>

        {theme === 'letter' || theme === 'moods' ? (
          <svg viewBox="0 0 80 60" className="h-14 w-[72px] drop-shadow-[0_0_24px_rgba(242,199,123,0.65)]" fill="none">
            <rect x="6" y="8" width="68" height="44" rx="5" fill="#FFF0E8" stroke="#F2C77B" strokeWidth="2" />
            <path d="M6 10L40 34L74 10" stroke="#C5883D" strokeWidth="2" />
            <circle cx="40" cy="31" r="6" fill="#FF4F91" stroke="#F2C77B" strokeWidth="1.2" />
          </svg>
        ) : theme === 'gallery' ? (
          <div className="relative h-14 w-24">
            <div className="absolute right-0 top-1 h-11 w-14 rotate-6 rounded-md border border-[#F2C77B]/65 bg-[#390D25]/90 shadow-lg" />
            <div className="absolute left-0 top-2 h-11 w-14 -rotate-6 rounded-md border border-[#FF9CBD]/65 bg-[#2A091B]/90 shadow-lg" />
            <div className="absolute left-1/2 top-0 h-12 w-[60px] -translate-x-1/2 rounded-md border border-[#F2C77B] bg-[#4A1230] shadow-xl" />
          </div>
        ) : theme === 'surprise' ? (
          <svg viewBox="0 0 72 72" className="h-16 w-16 drop-shadow-[0_0_26px_rgba(255,79,145,0.65)]" fill="none">
            <rect x="14" y="30" width="44" height="30" rx="4" fill="#6D123B" stroke="#F2C77B" strokeWidth="1.8" />
            <rect x="11" y="21" width="50" height="10" rx="3" fill="#8C1A4C" stroke="#F2C77B" strokeWidth="1.8" />
            <rect x="32" y="21" width="8" height="39" fill="#FF9CBD" opacity="0.85" />
            <path d="M36 21C27 11 18 14 23 21H36ZM36 21C45 11 54 14 49 21H36Z" fill="#F2C77B" />
          </svg>
        ) : (
          <svg viewBox="0 0 48 48" className="h-12 w-12 text-[#FF4F91] drop-shadow-[0_0_22px_rgba(255,79,145,0.7)]" fill="currentColor">
            <path d="M24 41l-2.3-2.1C13.4 31.4 8 26.5 8 20.5 8 15.6 11.9 11.7 16.8 11.7c2.8 0 5.4 1.3 7.2 3.3 1.8-2 4.4-3.3 7.2-3.3C36.1 11.7 40 15.6 40 20.5c0 6-5.4 10.9-13.7 18.4L24 41z" />
          </svg>
        )}

        <p className="text-gold-shimmer font-display text-3xl font-bold">{meta[theme].label}</p>
      </div>
    </div>
  );
}
