import { ART_ASSETS, PROMISE_ITEMS } from '../data/content';
import { IllustratedChibi } from './ChibiCouple';
import { RoseDivider } from './RomanticSvgs';

export function PromisesSection() {
  return (
    <section
      id="promises"
      className="reveal-section relative overflow-hidden scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Dreamy enchanted rose bridge backdrop seamlessly blended */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
      >
        <img
          src={ART_ASSETS.roseBridge}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #10050D 0%, rgba(16,5,13,0.48) 30%, rgba(16,5,13,0.68) 70%, #10050D 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-wide text-[#F2C77B]/95">٠٥ · وعودي ليكي</p>
          <h2
            className="text-gold-shimmer font-display mt-2 text-3xl font-bold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            جسر الوعود اللي بينا
          </h2>
          <RoseDivider />
          <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF0E8]/82 sm:text-base">
            كلمات بسيطة من قلبي... بس كل حرف فيها مسؤولية وحب حقيقي.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)]">
          {/* 4 Promise Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {PROMISE_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 text-right transition duration-300 hover:-translate-y-1 hover:border-[#F2C77B]/55"
              >
                <div>
                  <span className="font-display text-sm text-[#F2C77B]/90">
                    وعد ٠{idx + 1}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold text-[#FFF0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FFF0E8]/82">
                    {item.text}
                  </p>
                </div>
                <div className="mt-5 h-px w-16 bg-gradient-to-l from-[#F2C77B]/75 to-transparent" />
              </div>
            ))}
          </div>

          {/* Seamless Anime Chibi Couple Embrace */}
          <IllustratedChibi
            src={ART_ASSETS.chibiEmbrace}
            alt="رسم لطيف ليوسف وإيمان يمسكان بأيدي بعضهما"
            fallbackScene="finale"
            className="max-w-[300px] sm:max-w-[340px]"
          />
        </div>
      </div>
    </section>
  );
}
