import { useState } from 'react';
import { ChevronLeft, ChevronRight, DoorOpen, Gift, Map, Sparkles } from 'lucide-react';
import { playGiftBurstChime, playSparkleNote } from '../utils/soundFx';
import { SingleChibiSvg } from './ChibiCouple';
import { RoseDivider, RoseSvg } from './RomanticSvgs';
import {
  CastleGuardSvg,
  GlowingButterflySvg,
  LittleWitchSvg,
  MessengerBunnySvg,
} from './WorldCharacters';

interface DreamJourneySectionProps {
  onCelebrationBurst: () => void;
}

const STAGES = [
  { id: 0, label: 'مدينة الحب' },
  { id: 1, label: 'حديقة الورود' },
  { id: 2, label: 'غابة الأمنيات' },
  { id: 3, label: 'شاطئ القمر' },
  { id: 4, label: 'قلعة الأحلام' },
  { id: 5, label: 'صندوق النهاية' },
];

const ROSE_CHOICES = [
  { id: 'pink', title: 'وردة البهجة', color: '#FF4F91', msg: 'ضحكتك هي أحلى حاجة في يومي ومستعد أعمل أي حاجة علشان أشوفها.' },
  { id: 'gold', title: 'وردة الأمان', color: '#F2C77B', msg: 'معايا مش هتشيلي هم لوحدك أبدًا... دايمًا في ضهرك وسندك.' },
  { id: 'lavender', title: 'وردة الحنين', color: '#C996FF', msg: 'حتى وإحنا بعيد، إنتِ أول فكرة بتيجي في بالي وآخر دعوة في يومي.' },
  { id: 'blush', title: 'وردة الوعد', color: '#FF9CBD', msg: 'وعدي إن 24/03/2026 يفضل أجمل بداية في عمري كله يا دعسوقتي.' },
];

const WISH_CHOICES = [
  { id: 'laugh', title: 'تفضل ضحكتنا سوا', effect: 'قلوب ذهبية بتطير فوق الغابة!', color: '#FF4F91' },
  { id: 'dreams', title: 'تحققي كل أحلامك', effect: 'نجوم مضيئة بتنوّر طريق طموحك!', color: '#F2C77B' },
  { id: 'peace', title: 'راحة بال وهدوء دايم', effect: 'نسيم دافئ وفوانيس سلام حواليكي!', color: '#8CD2FF' },
  { id: 'forever', title: 'نكبر سوا على طول', effect: 'أمنية اتربطت في قلب السماء للأبد!', color: '#C996FF' },
];

const CASTLE_DOORS = [
  { id: 1, title: 'باب الذكرى الأولى', msg: 'يوم ما اتكلمنا يوم 24/03/2026 كان بداية كل حاجة حلوة في حياتي.' },
  { id: 2, title: 'باب الضحكة', msg: 'بعشق هزارك وطريقتك لما تزعلي وتصالحيني بعدها زي الأطفال.' },
  { id: 3, title: 'باب الفخر', msg: 'فخور بيكي وبقوتك وطيبتك وبكل خطوة بتاخديها في طريق أحلامك.' },
  { id: 4, title: 'باب الأبد', msg: 'البيت اللي بحلم بيه دايمًا إنتِ فيه، ونفس الروح بنفس الحب.' },
];

export function DreamJourneySection({ onCelebrationBurst }: DreamJourneySectionProps) {
  const [stage, setStage] = useState(0);
  const [pickedRose, setPickedRose] = useState<string | null>(null);
  const [pickedWish, setPickedWish] = useState<string | null>(null);
  const [openedDoor, setOpenedDoor] = useState<number | null>(null);
  const [chestOpened, setChestOpened] = useState(false);

  const selectedRose = ROSE_CHOICES.find((r) => r.id === pickedRose);
  const selectedWish = WISH_CHOICES.find((w) => w.id === pickedWish);
  const selectedDoor = CASTLE_DOORS.find((d) => d.id === openedDoor);

  const goStage = (idx: number) => {
    setStage(Math.max(0, Math.min(STAGES.length - 1, idx)));
    playSparkleNote();
  };

  return (
    <section
      id="journey"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs tracking-wide text-[#F2C77B]/90">
            <Map className="h-3.5 w-3.5" />
            <span>مغامرة تفاعلية</span>
          </p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            رحلتنا في عالم الأحلام
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF0E8]/78 sm:text-base">
            ست محطات متتالية... اختاري براحتك في كل محطة وافتحي المفاجآت حتى توصلي لصندوق النهاية.
          </p>
        </div>

        {/* Stage Selector Pills */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {STAGES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goStage(idx)}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                stage === idx
                  ? 'border-[#F2C77B] bg-gradient-to-l from-[#FF4F91] to-[#8C184A] text-[#FFF0E8] shadow-[0_8px_22px_-8px_rgba(255,79,145,0.7)]'
                  : 'border-[#F2C77B]/25 bg-[#1B0714]/75 text-[#FFF0E8]/78 hover:border-[#F2C77B]/60'
              }`}
            >
              {idx + 1}. {s.label}
            </button>
          ))}
        </div>

        {/* Active Stage Card */}
        <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <div key={stage} style={{ animation: 'reveal-up 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
            {/* Stage 1: Love City */}
            {stage === 0 && (
              <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex items-end justify-center gap-4">
                  <SingleChibiSvg character="eman" wave className="h-28 w-24 sm:h-36 sm:w-28" />
                  <GlowingButterflySvg className="mb-10 h-16 w-16" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[#FFF0E8]">
                  أهلًا بيكي في مدينة الحب
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FFF0E8]/85 sm:text-base">
                  الشوارع هنا منورة باسم إيمان، والفراشة المضيئة ماشية جنبك في كل خطوة. من هنا بدأت كل حكاياتنا الجميلة يوم 24/03/2026، ومستعدين نكمل الرحلة سوا؟
                </p>
              </div>
            )}

            {/* Stage 2: Rose Garden */}
            {stage === 1 && (
              <div className="flex flex-col items-center text-center">
                <h3 className="font-display text-3xl font-bold text-[#FFF0E8]">
                  حديقة الورود... اختاري وردتك
                </h3>
                <p className="mt-2 text-sm text-[#FFF0E8]/78">
                  كل وردة مخبية جواها رسالة مختلفة من يوسف.
                </p>
                <div className="mt-7 grid w-full grid-cols-2 gap-3.5 sm:grid-cols-4">
                  {ROSE_CHOICES.map((rose) => {
                    const active = pickedRose === rose.id;
                    return (
                      <button
                        key={rose.id}
                        type="button"
                        onClick={() => {
                          setPickedRose(rose.id);
                          playSparkleNote();
                        }}
                        className={`flex flex-col items-center rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 ${
                          active
                            ? 'bg-[#360E26]/90 scale-105'
                            : 'border-[#F2C77B]/20 bg-[#1B0714]/65 hover:border-[#F2C77B]/55'
                        }`}
                        style={{ borderColor: active ? rose.color : undefined }}
                      >
                        <RoseSvg className="h-14 w-14" />
                        <span className="mt-2 font-display text-lg font-bold text-[#FFF0E8]">
                          {rose.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {selectedRose && (
                  <div
                    key={selectedRose.id}
                    className="mt-6 max-w-xl rounded-2xl border border-[#F2C77B]/40 bg-[#2C0A1E]/85 p-5"
                    style={{ animation: 'reveal-up 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <p className="font-display text-xl leading-relaxed text-[#FFF0E8]">
                      «{selectedRose.msg}»
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Stage 3: Wish Forest */}
            {stage === 2 && (
              <div className="flex flex-col items-center text-center">
                <LittleWitchSvg className="mb-3 h-24 w-24" />
                <h3 className="font-display text-3xl font-bold text-[#FFF0E8]">
                  غابة الأمنيات المضيئة
                </h3>
                <p className="mt-2 text-sm text-[#FFF0E8]/78">
                  اختاري أمنية علشان ليلى الساحرة ترسلها للسماء!
                </p>
                <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                  {WISH_CHOICES.map((w) => {
                    const active = pickedWish === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => {
                          setPickedWish(w.id);
                          onCelebrationBurst();
                          playSparkleNote();
                        }}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-right transition hover:-translate-y-0.5 ${
                          active
                            ? 'bg-[#38102B]/90'
                            : 'border-[#F2C77B]/20 bg-[#1B0714]/65 hover:border-[#F2C77B]/55'
                        }`}
                        style={{ borderColor: active ? w.color : undefined }}
                      >
                        <span className="font-display text-xl font-bold text-[#FFF0E8]">
                          {w.title}
                        </span>
                        <Sparkles className="h-5 w-5 shrink-0" style={{ color: w.color }} />
                      </button>
                    );
                  })}
                </div>
                {selectedWish && (
                  <p
                    key={selectedWish.id}
                    className="mt-6 rounded-full border border-[#F2C77B]/45 bg-[#2A0B20]/90 px-6 py-2.5 text-sm font-medium text-[#FFE6A8]"
                    style={{ animation: 'reveal-up 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    {selectedWish.effect}
                  </p>
                )}
              </div>
            )}

            {/* Stage 4: Moon Beach */}
            {stage === 3 && (
              <div className="flex flex-col items-center text-center">
                <div className="relative flex w-full max-w-2xl flex-col items-center justify-end overflow-hidden rounded-3xl border border-[#8CD2FF]/35 bg-gradient-to-b from-[#0E1E3B] via-[#263C6B] to-[#11152A] p-8 pb-4">
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full"
                    style={{
                      background: 'radial-gradient(circle at 38% 35%, #FFF8EE 0%, #F7DFC0 60%, #C99658 100%)',
                      boxShadow: '0 0 60px 12px rgba(242,199,123,0.32)',
                    }}
                  />
                  <div className="relative z-10 mt-16 flex items-end justify-center gap-6">
                    <SingleChibiSvg character="yousef" wave className="h-28 w-24 sm:h-36 sm:w-28" />
                    <SingleChibiSvg character="eman" wave className="h-28 w-24 sm:h-36 sm:w-28" />
                  </div>
                </div>
                <h3 className="font-display mt-6 text-3xl font-bold text-[#FFF0E8]">
                  شاطئ القمر والسكينة
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#FFF0E8]/82 sm:text-base">
                  لو الدنيا كلها دوشة، يكفي لحظة هادية جنبك تحت القمر ده علشان كل حاجة تهدى في قلبي.
                </p>
              </div>
            )}

            {/* Stage 5: Dream Castle Doors */}
            {stage === 4 && (
              <div className="flex flex-col items-center text-center">
                <CastleGuardSvg className="mb-3 h-24 w-24" />
                <h3 className="font-display text-3xl font-bold text-[#FFF0E8]">
                  قلعة الأحلام... ٤ أبواب سرية
                </h3>
                <p className="mt-2 text-sm text-[#FFF0E8]/78">
                  افتحي أي باب وشوفي إيه مستنيكي وراه!
                </p>
                <div className="mt-6 grid w-full grid-cols-2 gap-3.5 sm:grid-cols-4">
                  {CASTLE_DOORS.map((door) => {
                    const isOpen = openedDoor === door.id;
                    return (
                      <button
                        key={door.id}
                        type="button"
                        onClick={() => {
                          setOpenedDoor(door.id);
                          playSparkleNote();
                        }}
                        className={`flex flex-col items-center rounded-2xl border p-5 transition-all hover:-translate-y-1 ${
                          isOpen
                            ? 'border-[#F2C77B] bg-[#3E132C]/90'
                            : 'border-[#F2C77B]/25 bg-[#1B0714]/70 hover:border-[#F2C77B]/60'
                        }`}
                      >
                        <DoorOpen className={`h-8 w-8 ${isOpen ? 'text-[#FFE6A8]' : 'text-[#FF9CBD]'}`} />
                        <span className="mt-2 font-display text-lg font-bold text-[#FFF0E8]">
                          {door.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {selectedDoor && (
                  <div
                    key={selectedDoor.id}
                    className="mt-6 max-w-xl rounded-2xl border border-[#F2C77B]/45 bg-[#2A0B1F]/90 p-5"
                    style={{ animation: 'reveal-up 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <p className="font-display text-xl leading-relaxed text-[#FFF0E8]">
                      {selectedDoor.msg}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Stage 6: Golden Ending Chest */}
            {stage === 5 && (
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex items-end justify-center gap-3">
                  <MessengerBunnySvg className="h-20 w-20" />
                  <button
                    type="button"
                    onClick={() => {
                      setChestOpened(true);
                      playGiftBurstChime();
                      onCelebrationBurst();
                    }}
                    className="flex h-28 w-28 items-center justify-center rounded-3xl border-2 border-[#F2C77B] bg-gradient-to-br from-[#F2C77B]/35 to-[#8C184A]/80 shadow-[0_18px_45px_-8px_rgba(242,199,123,0.55)] transition hover:scale-105 active:scale-95"
                  >
                    <Gift className="h-14 w-14 text-[#FFE6A8]" />
                  </button>
                  <GlowingButterflySvg className="mb-6 h-16 w-16" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[#FFF0E8]">
                  صندوق النهاية الذهبي
                </h3>
                {!chestOpened ? (
                  <button
                    type="button"
                    onClick={() => {
                      setChestOpened(true);
                      playGiftBurstChime();
                      onCelebrationBurst();
                    }}
                    className="mt-5 rounded-full border border-[#F2C77B]/70 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-8 py-3 text-sm font-semibold text-[#FFF0E8] transition hover:brightness-110 active:scale-95"
                  >
                    افتحي الصندوق الذهبي
                  </button>
                ) : (
                  <div
                    className="mt-5 max-w-xl rounded-2xl border border-[#F2C77B]/55 bg-[#2F0B20]/90 p-6"
                    style={{ animation: 'reveal-up 380ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <p className="font-display text-2xl leading-relaxed text-[#FFF0E8]">
                      «الكنز الحقيقي في كل العالم ده مش ذهب ولا قصور... الكنز إنك موجودة في حياتي يا إيمان، دعسوقتي، وإن كل يوم جاي هيكون أحلى من اللي قبله.»
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#F2C77B]">— يوسف</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stage Prev/Next Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-[#F2C77B]/18 pt-5">
            <button
              type="button"
              disabled={stage === 0}
              onClick={() => goStage(stage - 1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#F2C77B]/30 bg-[#220817]/75 px-4 text-xs font-medium text-[#FFF0E8] transition hover:border-[#F2C77B] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
              <span>المحطة السابقة</span>
            </button>
            <span className="text-xs tabular-nums text-[#F2C77B]/85">
              {stage + 1} / {STAGES.length}
            </span>
            <button
              type="button"
              disabled={stage === STAGES.length - 1}
              onClick={() => goStage(stage + 1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#F2C77B]/30 bg-[#220817]/75 px-4 text-xs font-medium text-[#FFF0E8] transition hover:border-[#F2C77B] disabled:opacity-35"
            >
              <span>المحطة التالية</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
