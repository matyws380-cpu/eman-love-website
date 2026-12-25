import { Pause, Play, RotateCw, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  volume: number;
  hasError: boolean;
  onToggle: () => void;
  onVolumeChange: (val: number) => void;
  onRetry?: () => void;
}

export function MusicPlayer({
  isPlaying,
  volume,
  hasError,
  onToggle,
  onVolumeChange,
  onRetry,
}: MusicPlayerProps) {
  return (
    <div
      className="fixed bottom-4 left-4 z-30 flex items-center gap-2.5 rounded-full border border-[#F2C77B]/30 bg-[#1B0713]/88 px-3 py-1.5 shadow-[0_14px_36px_-8px_rgba(0,0,0,0.75),0_0_24px_-10px_rgba(255,79,145,0.5)] backdrop-blur-xl transition-all sm:bottom-5 sm:left-5 sm:gap-3 sm:px-3.5 sm:py-2"
      role="region"
      aria-label="التحكم في الموسيقى"
    >
      <button
        type="button"
        onClick={hasError && onRetry ? onRetry : onToggle}
        aria-label={hasError ? 'إعادة محاولة تشغيل الموسيقى' : isPlaying ? 'إيقاف الموسيقى مؤقتًا' : 'تشغيل الموسيقى'}
        className="relative flex h-9 w-9 min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[#F2C77B]/45 bg-gradient-to-br from-[#FF4F91]/90 to-[#7E1645] text-[#FFF0E8] transition hover:brightness-110 active:scale-95"
      >
        {isPlaying && !hasError && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-[#FF9CBD]/45"
            style={{ animation: 'heart-breathe 2.2s ease-in-out infinite' }}
          />
        )}
        {hasError ? (
          <RotateCw className="h-4 w-4" />
        ) : isPlaying ? (
          <Pause className="h-4 w-4 fill-current" />
        ) : (
          <Play className="h-4 w-4 fill-current translate-x-[-1px]" />
        )}
      </button>

      {/* Equalizer bars */}
      <div className="flex h-5 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className="w-[3px] origin-bottom rounded-full bg-gradient-to-t from-[#FF4F91] to-[#F2C77B] transition-opacity"
            style={{
              height: `${12 + (bar % 2) * 6}px`,
              opacity: isPlaying ? 0.95 : 0.3,
              animation: isPlaying
                ? `eq-bar ${0.7 + bar * 0.16}s ease-in-out ${bar * 0.12}s infinite`
                : 'none',
              transform: isPlaying ? undefined : 'scaleY(0.32)',
            }}
          />
        ))}
      </div>

      <div className="hidden flex-col leading-tight sm:flex">
        <span className="text-[11px] font-medium text-[#FFF0E8]/92 whitespace-nowrap">
          {hasError ? 'إعادة تشغيل الأغنية' : isPlaying ? 'أول مرة في حياتي' : 'أغنيتنا الخاصة'}
        </span>
        <span className="text-[10px] text-[#F2C77B]/78 whitespace-nowrap">
          {hasError ? 'اضغطي للمحاولة مجددًا' : isPlaying ? 'تعمل الآن ليوسف وإيمان' : 'اضغطي للتشغيل'}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.65)}
          aria-label={volume > 0 ? 'كتم الصوت' : 'إعادة الصوت'}
          className="flex h-7 w-7 items-center justify-center text-[#F2C77B]/90 hover:text-[#FFF0E8]"
        >
          {volume > 0 ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#FF9CBD]" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="مستوى الصوت"
          className="romance-slider w-16 sm:w-20"
        />
      </div>
    </div>
  );
}
