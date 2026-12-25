import { useState } from 'react';
import { Check, Gift, RotateCcw, Send } from 'lucide-react';
import { ART_ASSETS, SURPRISE_TEXT } from '../data/content';
import { playGiftBurstChime, playSparkleNote } from '../utils/soundFx';
import { IllustratedChibi } from './ChibiCouple';
import { RoseDivider } from './RomanticSvgs';

interface SurpriseGiftSectionProps {
  onGiftBurst?: () => void;
}

const BURST_ITEMS = Array.from({ length: 18 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 18;
  const dist = 94 + (i % 3) * 40;
  return {
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 44,
    color: ['#FF4F91', '#F2C77B', '#FF9CBD', '#FFF0E8'][i % 4],
    size: i % 2 === 0 ? 12 : 9,
  };
});

const GIFT_VOUCHERS = [
  {
    id: 1,
    title: 'خروجة على ذوقك',
    desc: 'إنتي اللي تختاري المكان واليوم، وأنا عليّا كل التفاصيل عشان تكوني مبسوطة وبس.',
    tag: 'هدية رقم ١',
  },
  {
    id: 2,
    title: 'أكلتك ومشروبك المفضلين',
    desc: 'طلب مفتوح لأي حاجة نفسك فيها، من غير أي نقاش وبطريقة تفرح قلبك.',
    tag: 'هدية رقم ٢',
  },
  {
    id: 3,
    title: 'سهرة رايقة وحكايات طويلة',
    desc: 'وقت مخصوص ليكي وبس، نضحك ونحكي ونصنع ذكريات تفضل معانا على طول.',
    tag: 'هدية رقم ٣',
  },
];

interface ReleasedLantern {
  id: number;
  wish: string;
  leftPct: number;
}

type GiftKey = 'bouquet' | 'vouchers' | 'lanterns';

const GIFT_TABS: Array<{ key: GiftKey; title: string; sub: string }> = [
  { key: 'bouquet', title: 'المفاجأة الأولى', sub: 'صندوق الورد والرسالة' },
  { key: 'vouchers', title: 'المفاجأة الثانية', sub: 'كروت هدايا مفتوحة' },
  { key: 'lanterns', title: 'المفاجأة الثالثة', sub: 'ليلة الفوانيس والأمنيات' },
];

export function SurpriseGiftSection({ onGiftBurst }: SurpriseGiftSectionProps) {
  const [openedBoxes, setOpenedBoxes] = useState<Record<GiftKey, boolean>>({
    bouquet: false,
    vouchers: false,
    lanterns: false,
  });
  const [activeTab, setActiveTab] = useState<GiftKey>('bouquet');
  const [claimedVouchers, setClaimedVouchers] = useState<Record<number, boolean>>({});
  const [wishText, setWishText] = useState('');
  const [lanterns, setLanterns] = useState<ReleasedLantern[]>([]);

  const isCurrentOpen = openedBoxes[activeTab];

  const handleOpenBox = (key: GiftKey) => {
    setOpenedBoxes((prev) => ({ ...prev, [key]: true }));
    playGiftBurstChime();
    onGiftBurst?.();
  };

  const toggleClaimVoucher = (id: number) => {
    playSparkleNote();
    setClaimedVouchers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReleaseLantern = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    const id = Date.now();
    const leftPct = 22 + Math.floor(Math.random() * 56);
    setLanterns((prev) => [
      ...prev.slice(-4),
      {
        id,
        wish: trimmed || 'أمنية حلوة في قلب دعسوقتي',
        leftPct,
      },
    ]);
    setWishText('');
    playSparkleNote();
    onGiftBurst?.();
  };

  return (
    <section
      id="surprise"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs tracking-wide text-[#F2C77B]/90">٠٨ · المفاجآت والهدايا</p>
        <h2
          className="font-display mt-2 text-3xl font-bold text-[#FFF0E8] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          ثلاث مفاجآت مخفية ليكي
        </h2>
        <RoseDivider />
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF0E8]/78 sm:text-base">
          كل هدية ليها صندوقها ومشهدها الخاص... افتحيهم واحدة واحدة واستمتعي بيهم.
        </p>

        {/* Independent Multi-Gift Selector Tabs */}
        <div
          role="tablist"
          aria-label="اختاري المفاجأة"
          className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {GIFT_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            const opened = openedBoxes[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.key);
                  playSparkleNote();
                }}
                className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-3 text-center transition duration-200 ${
                  isActive
                    ? 'border-[#F2C77B]/75 bg-gradient-to-br from-[#6B153D]/90 to-[#330A20]/95 text-[#FFF0E8] shadow-[0_10px_28px_-8px_rgba(255,79,145,0.45)]'
                    : 'border-[#F2C77B]/20 bg-[#1B0714]/70 text-[#FFF0E8]/75 hover:border-[#FF9CBD]/50 hover:text-[#FFF0E8]'
                }`}
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#F2C77B]">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{tab.title}</span>
                  {opened && <Check className="h-3.5 w-3.5 text-[#FF9CBD]" />}
                </span>
                <span className="mt-1 text-xs opacity-85">{tab.sub}</span>
              </button>
            );
          })}
        </div>

        {/* Gift Stage */}
        <div className="mt-10 flex flex-col items-center gap-8">
          {!isCurrentOpen ? (
            <>
              <div className="perspective-1200 relative flex h-64 w-64 items-end justify-center sm:h-72 sm:w-72">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#FF4F91]/20 opacity-85"
                  style={{ filter: 'blur(38px)' }}
                />

                <button
                  type="button"
                  onClick={() => handleOpenBox(activeTab)}
                  aria-label="افتحي صندوق المفاجأة"
                  className="preserve-3d group relative flex flex-col items-center rounded-2xl transition-transform duration-500 hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-[#F2C77B]"
                >
                  {/* Lid */}
                  <div
                    className="relative z-20 flex h-16 w-48 items-center justify-center rounded-xl border border-[#F2C77B]/65 shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5 sm:h-18 sm:w-56"
                    style={{
                      background:
                        activeTab === 'bouquet'
                          ? 'linear-gradient(155deg, #981F54 0%, #5E1034 65%, #3D0A22 100%)'
                          : activeTab === 'vouchers'
                            ? 'linear-gradient(155deg, #7A2352 0%, #441232 65%, #27081C 100%)'
                            : 'linear-gradient(155deg, #8A4F1E 0%, #4E2712 65%, #2C1209 100%)',
                    }}
                  >
                    <div className="h-full w-8 bg-gradient-to-b from-[#FFF0C4] via-[#F2C77B] to-[#C68A3E] shadow-inner" />
                    <div
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2"
                      style={{ animation: 'gift-bow-sway 3.2s ease-in-out infinite' }}
                    >
                      <svg viewBox="0 0 90 46" className="h-11 w-[88px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" fill="none">
                        <path d="M45 36C28 10 6 12 16 32C22 42 36 40 45 36Z" fill="#F2C77B" stroke="#FFF0E8" strokeWidth="1.2" />
                        <path d="M45 36C62 10 84 12 74 32C68 42 54 40 45 36Z" fill="#F2C77B" stroke="#FFF0E8" strokeWidth="1.2" />
                        <circle cx="45" cy="34" r="7.5" fill="#FF4F91" stroke="#F2C77B" strokeWidth="1.4" />
                      </svg>
                    </div>
                  </div>

                  {/* Base */}
                  <div
                    className="relative z-10 -mt-1 flex h-[136px] w-44 flex-col items-center justify-center rounded-b-2xl border border-[#F2C77B]/45 shadow-[0_28px_55px_-14px_rgba(0,0,0,0.85)] sm:h-[152px] sm:w-[200px]"
                    style={{
                      background:
                        activeTab === 'bouquet'
                          ? 'linear-gradient(165deg, #6F153E 0%, #3E0B24 62%, #240615 100%)'
                          : activeTab === 'vouchers'
                            ? 'linear-gradient(165deg, #57183B 0%, #2D0C21 62%, #190512 100%)'
                            : 'linear-gradient(165deg, #6B3C16 0%, #381C0D 62%, #1E0D06 100%)',
                    }}
                  >
                    <div className="pointer-events-none absolute inset-y-0 w-8 bg-gradient-to-b from-[#FFF0C4] via-[#F2C77B] to-[#C68A3E] opacity-90" />
                    <div className="pointer-events-none absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#C68A3E] via-[#F2C77B] to-[#C68A3E] opacity-85" />
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#F2C77B] bg-[#3E0B24] shadow-[0_0_20px_rgba(242,199,123,0.45)]">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#F2C77B]" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleOpenBox(activeTab)}
                className="rounded-full border border-[#F2C77B]/60 bg-gradient-to-r from-[#FF4F91] to-[#8C184A] px-8 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_10px_28px_-8px_rgba(255,79,145,0.65)] transition hover:brightness-110 active:scale-95"
              >
                افتحي {GIFT_TABS.find((t) => t.key === activeTab)?.title}
              </button>
            </>
          ) : (
            <div
              key={activeTab}
              className="relative w-full space-y-6"
              style={{ animation: 'reveal-up 580ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              {/* Soft floating burst sparks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2"
              >
                {BURST_ITEMS.slice(0, 10).map((item, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="absolute left-0 top-0"
                    style={{
                      width: item.size,
                      height: item.size,
                      transform: `translate(${item.tx}px, ${item.ty * 0.4}px)`,
                      opacity: 0.72,
                      animation: `float-tiny ${2.6 + (i % 3) * 0.5}s ease-in-out ${i * 0.1}s infinite`,
                    }}
                    fill={item.color}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                ))}
              </div>

              {/* Scene 1: Rose Bouquet & Secret Message */}
              {activeTab === 'bouquet' && (
                <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-6 text-center sm:p-10">
                  <IllustratedChibi
                    src={ART_ASSETS.chibiGift}
                    alt="يوسف وإيمان يحتفلان بصندوق الهدايا المليء بالورود والفراشات الذهبية"
                    fallbackScene="surprise"
                    className="max-w-[320px] sm:max-w-[390px]"
                  />
                  <p className="mt-4 font-display text-2xl leading-[1.85] text-[#FFF0E8] sm:text-3xl sm:leading-[1.9]">
                    {SURPRISE_TEXT}
                  </p>
                </div>
              )}

              {/* Scene 2: Redeemable Luxury Gift Vouchers */}
              {activeTab === 'vouchers' && (
                <div className="mx-auto max-w-5xl">
                  <h3 className="font-display text-2xl font-bold text-[#F2C77B] sm:text-3xl">
                    كروت هدايا مفتوحة لدعسوقتي
                  </h3>
                  <p className="mt-1.5 text-sm text-[#FFF0E8]/72">
                    اضغطي على أي كارت علشان تحجزيه ليكي.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-5">
                    {GIFT_VOUCHERS.map((voucher) => {
                      const claimed = Boolean(claimedVouchers[voucher.id]);
                      return (
                        <button
                          key={voucher.id}
                          type="button"
                          onClick={() => toggleClaimVoucher(voucher.id)}
                          aria-pressed={claimed}
                          className={`glass-panel group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-right transition duration-300 hover:-translate-y-1.5 ${
                            claimed
                              ? 'border-[#F2C77B]/70 shadow-[0_20px_48px_-14px_rgba(242,199,123,0.3)]'
                              : 'hover:border-[#FF9CBD]/55'
                          }`}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-4 bottom-[54px] border-t border-dashed border-[#F2C77B]/28"
                          />

                          <div>
                            <span className="text-xs text-[#F2C77B]/85">{voucher.tag}</span>
                            <h4 className="font-display mt-2 text-2xl font-bold text-[#FFF0E8]">
                              {voucher.title}
                            </h4>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#FFF0E8]/80">
                              {voucher.desc}
                            </p>
                          </div>

                          <div className="mt-8 flex items-center justify-between pt-2">
                            <span className="text-xs font-medium text-[#FF9CBD]">
                              {claimed ? 'محجوز لدعسوقتي' : 'اضغطي للحجز'}
                            </span>
                            <span
                              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                                claimed
                                  ? 'border-[#F2C77B] bg-gradient-to-br from-[#F2C77B] to-[#FF4F91] text-[#10050D]'
                                  : 'border-[#F2C77B]/35 text-transparent group-hover:border-[#FF9CBD]'
                              }`}
                            >
                              <Check className="h-4 w-4 stroke-[2.5]" />
                            </span>
                          </div>

                          {claimed && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-4 top-4 rounded border border-[#F2C77B]/75 bg-[#3B0C24]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#F2C77B]"
                              style={{ animation: 'stamp-pop 380ms cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
                            >
                              تم الحجز ♡
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Scene 3: Enchanted Sky Wishing Lanterns Panorama */}
              {activeTab === 'lanterns' && (
                <div className="relative mx-auto flex min-h-[380px] max-w-4xl flex-col items-center justify-end overflow-hidden rounded-3xl border border-[#F2C77B]/35 shadow-[0_28px_68px_-16px_rgba(0,0,0,0.8)] sm:min-h-[420px]">
                  <img
                    src={ART_ASSETS.skyLanterns}
                    alt="ليلة فوانيس مضيئة تحت سماء النجوم"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(16,5,13,0.28) 0%, rgba(16,5,13,0.48) 52%, rgba(16,5,13,0.92) 100%)',
                    }}
                  />

                  {lanterns.map((ln) => (
                    <div
                      key={ln.id}
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-20 z-20 -translate-x-1/2"
                      style={{
                        left: `${ln.leftPct}%`,
                        animation: 'lantern-ascend 4.6s ease-out forwards',
                      }}
                    >
                      <svg viewBox="0 0 60 80" className="mx-auto h-20 w-[60px] drop-shadow-[0_0_24px_rgba(242,199,123,0.95)]" fill="none">
                        <defs>
                          <radialGradient id={`lanternGlow-${ln.id}`} cx="50%" cy="55%" r="55%">
                            <stop offset="0%" stopColor="#FFF7DE" />
                            <stop offset="55%" stopColor="#F2C77B" />
                            <stop offset="100%" stopColor="#D6622B" />
                          </radialGradient>
                        </defs>
                        <path d="M16 18C16 10 44 10 44 18L49 46C49 54 11 54 11 46L16 18Z" fill={`url(#lanternGlow-${ln.id})`} stroke="#FFF0E8" strokeWidth="1.2" />
                        <ellipse cx="30" cy="48" rx="10" ry="3.5" fill="#FFF7DE" opacity="0.85" />
                        <path d="M30 52V68" stroke="#F2C77B" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.7" />
                      </svg>
                      <span className="mt-1 block max-w-[140px] truncate rounded-full bg-[#180510]/80 px-2.5 py-0.5 text-[10px] text-[#F2C77B]">
                        {ln.wish}
                      </span>
                    </div>
                  ))}

                  <div className="relative z-10 flex flex-col items-center justify-end p-6 text-center sm:p-10">
                    <h3 className="font-display text-3xl font-bold text-[#FFF0E8] sm:text-4xl">
                      ليلة الفوانيس والأمنيات
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-[#FFF0E8]/85">
                      اكتبي أي أمنية حلوة في قلبك واطلقيها مع باقي الفوانيس في السماء.
                    </p>

                    <form
                      onSubmit={handleReleaseLantern}
                      className="mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
                    >
                      <input
                        type="text"
                        value={wishText}
                        onChange={(e) => setWishText(e.target.value)}
                        placeholder="اكتبي أمنيتك هنا..."
                        maxLength={120}
                        className="min-h-[48px] flex-1 rounded-full border border-[#F2C77B]/45 bg-[#12040D]/80 px-5 text-sm text-[#FFF0E8] backdrop-blur-md placeholder:text-[#FFF0E8]/50 focus:border-[#F2C77B] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F2C77B]/65 bg-gradient-to-l from-[#F2C77B] to-[#FF4F91] px-6 text-sm font-semibold text-[#180510] shadow-[0_8px_24px_-6px_rgba(242,199,123,0.65)] transition hover:brightness-110 active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <Send className="h-4 w-4" />
                        <span>اطلقي الفانوس</span>
                      </button>
                    </form>

                    {lanterns.length > 0 && (
                      <p className="mt-3 text-xs text-[#F2C77B]">
                        عدد الأمنيات اللي طارت للسماء: {lanterns.length}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  setOpenedBoxes((prev) => ({ ...prev, [activeTab]: false }))
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F2C77B]/35 bg-[#240818]/70 px-5 py-2 text-xs font-medium text-[#F2C77B] transition hover:bg-[#3A0E26]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>إغلاق هذه المفاجأة وإعادة فتحها</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
