import { useState } from 'react';
import { Award, CheckCircle2, Download, Heart, Sparkles } from 'lucide-react';
import { REAL_MEDIA } from '../data/content';
import { playGiftBurstChime, playSealBreakChime } from '../utils/soundFx';
import { CornerFlourish, LadybugEmblem, RoseDivider } from './RomanticSvgs';

interface LoveCertificateSectionProps {
  onCelebrate?: () => void;
}

export function LoveCertificateSection({ onCelebrate }: LoveCertificateSectionProps) {
  const [sealed, setSealed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const handleStamp = () => {
    setSealed(true);
    playSealBreakChime();
    onCelebrate?.();
  };

  const handleDownloadCertificate = async () => {
    setDownloading(true);
    setDownloadNote(null);
    playGiftBurstChime();

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 980;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Deep velvet plum backdrop
      const bg = ctx.createRadialGradient(700, 440, 80, 700, 490, 920);
      bg.addColorStop(0, '#3D0F29');
      bg.addColorStop(0.55, '#1D0715');
      bg.addColorStop(1, '#0F030B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1400, 980);

      // Subtle golden sparkles
      for (let i = 0; i < 42; i += 1) {
        const x = (i * 211) % 1360 + 20;
        const y = (i * 137) % 940 + 20;
        const r = (i % 3) + 1;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(242,199,123,0.45)' : 'rgba(255,156,189,0.4)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer & inner golden borders
      ctx.strokeStyle = 'rgba(242, 199, 123, 0.85)';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, 1316, 896);

      ctx.strokeStyle = 'rgba(255, 156, 189, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(64, 64, 1272, 852);

      // Corner ornaments
      const drawCorner = (cx: number, cy: number, sx: number, sy: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sx, sy);
        ctx.strokeStyle = '#F2C77B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 62);
        ctx.lineTo(0, 16);
        ctx.quadraticCurveTo(0, 0, 16, 0);
        ctx.lineTo(62, 0);
        ctx.stroke();
        ctx.fillStyle = '#FF4F91';
        ctx.beginPath();
        ctx.arc(14, 14, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawCorner(76, 76, 1, 1);
      drawCorner(1324, 76, -1, 1);
      drawCorner(76, 904, 1, -1);
      drawCorner(1324, 904, -1, -1);

      // Load couple photo if possible
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject();
          img.src = REAL_MEDIA.coupleTogether;
        });

        ctx.save();
        ctx.beginPath();
        ctx.arc(700, 268, 108, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        const scale = Math.max(216 / img.width, 216 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, 700 - w / 2, 268 - h / 2, w, h);
        ctx.restore();

        ctx.strokeStyle = '#F2C77B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(700, 268, 112, 0, Math.PI * 2);
        ctx.stroke();
      } catch {
        // draw golden heart fallback if photo can't load onto canvas
        ctx.fillStyle = '#FF4F91';
        ctx.font = 'bold 90px serif';
        ctx.textAlign = 'center';
        ctx.fillText('♥', 700, 290);
      }

      // Header text
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F2C77B';
      ctx.font = '600 26px "Amiri", "Tajawal", serif';
      ctx.fillText('وثيقة حب رسمية وأبدية', 700, 126);

      // Main title
      const titleGrad = ctx.createLinearGradient(420, 410, 980, 460);
      titleGrad.addColorStop(0, '#FFE4A3');
      titleGrad.addColorStop(0.5, '#FFF6ED');
      titleGrad.addColorStop(1, '#FF8FB8');
      ctx.fillStyle = titleGrad;
      ctx.font = 'bold 58px "Amiri", serif';
      ctx.fillText('شهادة حب لدعسوقتي إيمان', 700, 468);

      // Body text
      ctx.fillStyle = '#FFF0E8';
      ctx.font = '400 30px "Amiri", "Tajawal", serif';
      ctx.fillText('يُقرّ يوسف بكل حب وصدق وامتنان أن', 700, 540);
      ctx.fillStyle = '#FF9CBD';
      ctx.font = 'bold 40px "Amiri", serif';
      ctx.fillText('إيمان (دعسوقتي)', 700, 602);
      ctx.fillStyle = '#FFF0E8';
      ctx.font = '400 27px "Amiri", "Tajawal", serif';
      ctx.fillText('هي أغلى إنسانة في حياته، وأجمل نعمة في عمره، وشريكة حكايته منذ', 700, 662);

      // Date badge
      ctx.fillStyle = '#F2C77B';
      ctx.font = 'bold 34px sans-serif';
      ctx.direction = 'ltr';
      ctx.fillText('24 / 03 / 2026', 700, 722);

      // Signatures
      ctx.direction = 'rtl';
      ctx.fillStyle = '#F2C77B';
      ctx.font = '600 24px "Amiri", serif';
      ctx.fillText('توقيع يوسف', 1020, 818);
      ctx.fillText('إلى قلب إيمان', 380, 818);

      ctx.strokeStyle = 'rgba(242,199,123,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(910, 845);
      ctx.lineTo(1130, 845);
      ctx.moveTo(270, 845);
      ctx.lineTo(490, 845);
      ctx.stroke();

      ctx.fillStyle = '#FFF0E8';
      ctx.font = 'bold 28px "Amiri", serif';
      ctx.fillText('يوسف ♡', 1020, 882);
      ctx.fillText('دعسوقتي للأبد', 380, 882);

      // Center wax seal
      ctx.fillStyle = '#991848';
      ctx.beginPath();
      ctx.arc(700, 838, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F2C77B';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 36px serif';
      ctx.fillText('♥', 700, 851);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'love-certificate-yousef-eman.png';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadNote('تم حفظ شهادة الحب في جهازك بنجاح');
    } catch {
      setDownloadNote('تعذر تحميل الصورة الآن — يمكنك أخذ لقطة شاشة للشهادة');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="certificate"
      className="reveal-section relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/90">وثيقة حب أبدية</p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            شهادة حب رسمية لدعسوقتي
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF0E8]/78 sm:text-base">
            وثيقة ذهبية باسمك تقدري تختميها وتحفظيها عندك ذكرى تفضل معاكي على طول.
          </p>
        </div>

        <div className="glass-panel relative overflow-hidden rounded-[32px] border-2 border-[#F2C77B]/50 p-6 text-center shadow-[0_32px_80px_-20px_rgba(0,0,0,0.88),0_0_55px_-16px_rgba(242,199,123,0.35)] sm:p-10 md:p-12">
          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#FF9CBD]/30 sm:inset-5"
          />

          {/* Ornamental golden corners */}
          <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-10 w-10 sm:right-5 sm:top-5 sm:h-12 sm:w-12" />
          <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-10 w-10 -scale-x-100 sm:left-5 sm:top-5 sm:h-12 sm:w-12" />
          <CornerFlourish className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 -scale-y-100 sm:bottom-5 sm:right-5 sm:h-12 sm:w-12" />
          <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -scale-x-100 -scale-y-100 sm:bottom-5 sm:left-5 sm:h-12 sm:w-12" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#F2C77B]">
              <Award className="h-4 w-4" />
              <span>وثيقة معتمدة من قلب يوسف</span>
              <Award className="h-4 w-4" />
            </div>

            {/* Dual Real Photo Emblem */}
            <div className="relative mb-6 flex items-center justify-center">
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#F2C77B] bg-[#180511] shadow-[0_0_32px_rgba(255,79,145,0.45)] sm:h-36 sm:w-36">
                <img
                  src={REAL_MEDIA.coupleTogether}
                  alt="يوسف وإيمان"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-2 -left-2 h-14 w-14 overflow-hidden rounded-full border-2 border-[#F2C77B]/85 bg-[#180511] shadow-lg sm:h-16 sm:w-16">
                <img
                  src={REAL_MEDIA.heartHands}
                  alt="قلب بإيدينا"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2C77B]/70 bg-[#2B0A1D] shadow-md">
                <LadybugEmblem className="h-5 w-5" />
              </div>
            </div>

            <h3 className="text-gold-shimmer font-display text-3xl font-bold sm:text-4xl">
              شهادة حب أبدية
            </h3>

            <p className="mt-4 max-w-xl font-display text-lg leading-[2] text-[#FFF0E8]/92 sm:text-xl">
              يُقرّ <span className="font-bold text-[#F2C77B]">يوسف</span> بكل حب وصدق وامتنان أن{' '}
              <span className="font-bold text-[#FF9CBD]">إيمان (دعسوقتي)</span> هي أغلى إنسانة في
              حياته، وأجمل نعمة في عمره، ومصدر سعادته وأمانه منذ يوم
            </p>

            <p
              dir="ltr"
              className="mt-3 rounded-full border border-[#F2C77B]/45 bg-[#2A0A1D]/80 px-6 py-1.5 font-sans text-lg font-bold tracking-widest text-[#F2C77B] tabular-nums sm:text-xl"
            >
              24 / 03 / 2026
            </p>

            {/* Wax Seal & Signatures */}
            <div className="mt-8 grid w-full max-w-xl grid-cols-3 items-center gap-3 border-t border-[#F2C77B]/25 pt-6">
              <div className="text-center">
                <p className="text-[11px] text-[#F2C77B]/75">باسم</p>
                <p className="font-display mt-1 text-lg font-bold text-[#FFF0E8] sm:text-xl">
                  يوسف
                </p>
              </div>

              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={handleStamp}
                  aria-label="ختم الشهادة بالشمع الذهبي"
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F2C77B]/85 bg-gradient-to-br from-[#B82058] via-[#7A1138] to-[#4A0922] shadow-[0_8px_24px_rgba(0,0,0,0.6),0_0_24px_rgba(242,199,123,0.35)] transition hover:scale-105 active:scale-95 ${
                    sealed ? 'ring-4 ring-[#F2C77B]/35' : ''
                  }`}
                >
                  <Heart className="h-7 w-7 fill-[#FFE4A3] text-[#FFE4A3]" />
                </button>
                <span className="mt-1.5 text-[10px] font-medium text-[#F2C77B]">
                  {sealed ? 'تم التوثيق للأبد' : 'اضغطي للختم'}
                </span>
              </div>

              <div className="text-center">
                <p className="text-[11px] text-[#F2C77B]/75">إلى قلب</p>
                <p className="font-display mt-1 text-lg font-bold text-[#FF9CBD] sm:text-xl">
                  دعسوقتي
                </p>
              </div>
            </div>

            {sealed && (
              <div
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F2C77B]/50 bg-[#F2C77B]/15 px-5 py-2 text-xs font-semibold text-[#FFE4A3]"
                style={{ animation: 'stamp-pop 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>تم توثيق العهد بين يوسف وإيمان إلى الأبد</span>
                <Sparkles className="h-3.5 w-3.5" />
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                disabled={downloading}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F2C77B]/70 bg-gradient-to-l from-[#FF4F91] to-[#8C184A] px-7 py-3 text-sm font-semibold text-[#FFF0E8] shadow-[0_12px_28px_-8px_rgba(255,79,145,0.65)] transition hover:brightness-110 active:scale-95 disabled:opacity-65"
              >
                <Download className="h-4 w-4 text-[#FFE4A3]" />
                <span>{downloading ? 'جاري تجهيز الشهادة...' : 'احفظي الشهادة صورة'}</span>
              </button>
            </div>

            {downloadNote && (
              <p className="mt-3 text-xs text-[#F2C77B]/90">{downloadNote}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
