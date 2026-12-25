import { useState } from 'react';
import { Check, Compass, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { WORLD_REALMS, type CharacterKey, type WorldRealm } from '../data/content';
import { playSparkleNote } from '../utils/soundFx';
import { RoseDivider } from './RomanticSvgs';
import { CharacterSprite } from './WorldCharacters';

interface WorldMapSectionProps {
  discoveredRealms?: string[];
  onNavigateRealm: (targetId: string, realmId?: string) => void;
}

function guideToKey(guide: string): CharacterKey {
  if (guide.includes('أرنب')) return 'bunny';
  if (guide.includes('فراشة')) return 'butterfly';
  if (guide.includes('طائر')) return 'bird';
  if (guide.includes('حارس')) return 'guard';
  if (guide.includes('ساحرة')) return 'witch';
  return 'dancer';
}

export function WorldMapSection({
  discoveredRealms = [],
  onNavigateRealm,
}: WorldMapSectionProps) {
  const [selected, setSelected] = useState<WorldRealm>(WORLD_REALMS[0]);
  const [mapZoom, setMapZoom] = useState(1);

  const handleSelect = (realm: WorldRealm) => {
    setSelected(realm);
    playSparkleNote();
  };

  const pathPoints = WORLD_REALMS.map((r) => `${r.x * 10},${r.y * 4.4}`).join(' ');

  return (
    <section
      id="world-map"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#F2C77B]/90">
            <Compass className="h-3.5 w-3.5" />
            <span>خريطة العالم السحري</span>
          </p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            استكشفي عوالم إيمان العشرة
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FFF0E8]/78 sm:text-base">
            اضغطي على أي منطقة من مناطق عالمنا على الخريطة وشوفي حكايتها، وبعدين ادخليها فورًا.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#F2C77B]/30 bg-[#1F0817]/75 px-4 py-1 text-xs font-medium text-[#F2C77B]">
            <span>العوالم المكتشفة: {discoveredRealms.length} / {WORLD_REALMS.length}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          {/* Interactive Celestial Map Canvas */}
          <div className="glass-panel relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] p-3 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-90"
              style={{
                background:
                  'radial-gradient(ellipse at 32% 28%, rgba(255,79,145,0.22) 0%, transparent 55%), radial-gradient(ellipse at 72% 72%, rgba(242,199,123,0.16) 0%, transparent 55%), linear-gradient(155deg, #1E0718 0%, #0E0410 100%)',
              }}
            />

            {/* Zoom Controls */}
            <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full border border-[#F2C77B]/30 bg-[#12040D]/80 p-1 backdrop-blur-md">
              <button
                type="button"
                aria-label="تكبير الخريطة"
                onClick={() => setMapZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#F2C77B] transition hover:bg-[#3A0E26]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="إعادة حجم الخريطة"
                onClick={() => setMapZoom(1)}
                className="flex h-8 items-center justify-center rounded-full px-1.5 text-[10px] tabular-nums text-[#FFF0E8] hover:bg-[#3A0E26]"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="تصغير الخريطة"
                onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#F2C77B] transition hover:bg-[#3A0E26]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Zoomable Map Layer */}
            <div
              className="relative h-full w-full transition-transform duration-300 ease-out"
              style={{ transform: `scale(${mapZoom})` }}
            >
              {/* Winding Starlight Route SVG */}
              <svg
                viewBox="0 0 1000 440"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polyline
                  points={pathPoints}
                  fill="none"
                  stroke="rgba(242,199,123,0.34)"
                  strokeWidth="2.5"
                  strokeDasharray="8 10"
                />
                {Array.from({ length: 24 }, (_, i) => (
                  <circle
                    key={i}
                    cx={(i * 97) % 980}
                    cy={(i * 53) % 420}
                    r={i % 3 === 0 ? 2 : 1.2}
                    fill={i % 2 === 0 ? '#FFF0E8' : '#F2C77B'}
                    opacity="0.45"
                  />
                ))}
              </svg>

              {/* Realm Nodes */}
              {WORLD_REALMS.map((realm) => {
                const isSelected = selected.id === realm.id;
                const isDiscovered = discoveredRealms.includes(realm.id);
                return (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => handleSelect(realm)}
                    style={{ left: `${realm.x}%`, top: `${realm.y}%` }}
                    aria-label={`${realm.name} — ${realm.subtitle}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:ring-2 focus-visible:ring-[#F2C77B]"
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all duration-300 sm:h-11 sm:w-11 sm:text-xs ${
                        isSelected
                          ? 'scale-125 text-[#14050E]'
                          : 'bg-[#1D0716]/90 text-[#FFF0E8] hover:scale-110'
                      }`}
                      style={{
                        backgroundColor: isSelected ? realm.accent : undefined,
                        borderColor: realm.accent,
                        boxShadow: isSelected
                          ? `0 0 28px 6px ${realm.accent}88`
                          : `0 0 12px ${realm.accent}44`,
                      }}
                    >
                      {isDiscovered && !isSelected ? (
                        <Check className="h-4 w-4 text-[#F2C77B]" />
                      ) : (
                        realm.number
                      )}
                    </span>
                    <span
                      className={`mt-1 hidden rounded-full px-2 py-0.5 text-[10px] font-medium whitespace-nowrap backdrop-blur-sm sm:block ${
                        isSelected
                          ? 'bg-[#2A091C]/95 text-[#FFF0E8]'
                          : 'bg-[#14050E]/75 text-[#FFF0E8]/78 group-hover:text-[#FFF0E8]'
                      }`}
                    >
                      {realm.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Realm Preview Card */}
          <div className="glass-panel flex flex-col justify-between rounded-[2rem] p-6 sm:p-7 lg:col-span-4">
            <div key={selected.id} style={{ animation: 'reveal-up 340ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
              <div className="flex items-center justify-between gap-3">
                <span
                  className="rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{ borderColor: `${selected.accent}88`, color: selected.accent }}
                >
                  {discoveredRealms.includes(selected.id) ? `✓ منطقة ${selected.number}` : `منطقة ${selected.number}`}
                </span>
                <CharacterSprite character={guideToKey(selected.guide)} className="h-16 w-16" />
              </div>

              <h3 className="font-display mt-3 text-3xl font-bold text-[#FFF0E8]">
                {selected.name}
              </h3>
              <p className="mt-1 text-xs font-medium" style={{ color: selected.accent }}>
                {selected.subtitle} · دليلك: {selected.guide}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#FFF0E8]/85">
                {selected.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateRealm(selected.targetId, selected.id)}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#F2C77B]/65 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-6 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_12px_28px_-10px_rgba(255,79,145,0.68)] transition hover:brightness-110 active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-[#FFE6A8]" />
              <span>ادخلي {selected.name}</span>
            </button>
          </div>
        </div>

        {/* Compact Mobile-friendly Horizontal Realm Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {WORLD_REALMS.map((realm) => {
            const active = selected.id === realm.id;
            return (
              <button
                key={realm.id}
                type="button"
                onClick={() => handleSelect(realm)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-[#F2C77B] bg-[#3A0E26] text-[#FFF0E8]'
                    : 'border-[#F2C77B]/20 bg-[#1B0714]/65 text-[#FFF0E8]/75 hover:border-[#F2C77B]/55'
                }`}
              >
                {realm.number} · {realm.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
