import React, {useState} from 'react';
import {SurpriseSettings} from '../types/anniversary';
import {ElapsedBreakdown} from '../utils/timeCounter';
import {EverySecondCounter} from './EverySecondCounter';

interface GiftHeroProps {
  settings: SurpriseSettings;
  elapsed: ElapsedBreakdown;
}

export const GiftHero: React.FC<GiftHeroProps> = ({settings, elapsed}) => {
  const [imageError, setImageError] = useState(false);

  const originDate = new Date(settings.metDateIso);
  const originDateText = originDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const originTimeText = originDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <section id="counter" className="mx-auto max-w-[1200px] px-6 pt-10 pb-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
              Sirf {settings.partnerName} Ke Liye · 1st Anniversary Gift
            </p>
            <h1 className="mt-3 max-w-2xl font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#FFF5F7] [text-wrap:balance] sm:text-5xl">
              {settings.celebrationTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-rose-100/80">
              {settings.heroSubtitle}
            </p>
          </div>

          <EverySecondCounter
            elapsed={elapsed}
            originLabel={`${originDateText} · ${originTimeText}`}
          />
        </div>

        {/* Right Column: Candlelight Photography */}
        <div className="lg:col-span-5">
          <div className="relative h-80 overflow-hidden border border-rose-200/20 bg-[#1B0C14] lg:h-full lg:min-h-[520px]">
            {!imageError ? (
              <img
                src="/src/assets/images/hero_candlelight_table_1795937515358.jpg"
                alt="Romantic candlelight table for Zaria's first anniversary"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B101D] via-[#1B0B13] to-[#12070D] p-8 text-center text-rose-100">
                <span className="font-serif text-3xl italic text-[#E7C48B]">
                  29 November · 6:00 PM
                </span>
                <span className="mt-2 text-xs tracking-wider text-rose-200/75">
                  Tumhara & Mera Ek Saal
                </span>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14090F]/90 via-[#14090F]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <div className="flex items-center gap-2 text-xs text-rose-200/85">
                <span>Pehli Mulakat</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#E7C48B]">
                  {originDateText} · {originTimeText}
                </span>
              </div>
              <p className="mt-1.5 font-serif text-2xl font-medium leading-snug text-[#FFF5F7]">
                Biwi · Kutti · Billi · Motu
              </p>
              <p className="mt-1 text-xs leading-relaxed text-rose-100/75">
                {settings.partnerName}, tumse mil kar zindagi badal gayi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
