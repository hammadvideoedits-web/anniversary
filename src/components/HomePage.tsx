import React, {useState} from 'react';
import {ArrowRight, Sparkles} from 'lucide-react';
import {
  AnniversaryPlanData,
  NicknameSlug,
  PageId,
} from '../types/anniversary';
import {ElapsedBreakdown} from '../utils/timeCounter';
import {GiftHero} from './GiftHero';
import {PageNavigator} from './PageNavigator';

interface HomePageProps {
  plan: AnniversaryPlanData;
  elapsed: ElapsedBreakdown;
  onNavigate: (page: PageId, nickname?: NicknameSlug) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  plan,
  elapsed,
  onNavigate,
}) => {
  const [complimentIdx, setComplimentIdx] = useState(0);

  const activeCompliment =
    plan.compliments[complimentIdx % Math.max(1, plan.compliments.length)] ??
    '';

  const handleNextCompliment = () => {
    setComplimentIdx((prev) => (prev + 1) % plan.compliments.length);
  };

  return (
    <div>
      <GiftHero settings={plan.settings} elapsed={elapsed} />

      {/* Interactive Tareef Box — Fun & Romantic */}
      <section className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12">
        <div className="border border-rose-200/20 bg-gradient-to-br from-[#27111D] to-[#1A0B13] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-medium tracking-wider text-[#E7C48B]">
              {plan.settings.partnerName} Ke Liye Ek Pyari Si Baat
            </div>
            <button
              type="button"
              onClick={handleNextCompliment}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded bg-rose-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-rose-600"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ek Aur Tareef Padho</span>
            </button>
          </div>

          <p className="mt-4 font-serif text-2xl italic leading-relaxed text-[#FFF5F7] sm:text-3xl">
            “{activeCompliment}”
          </p>
        </div>
      </section>

      {/* Four Names, Four Linked Pages */}
      <section className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
              Char Pyare Naam · Ek Hi Ladki
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#FFF5F7] sm:text-4xl">
              {plan.settings.partnerName} Ke Charon Roop — Click Karke Dekho
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
              Har naam ke peeche ek alag kahani aur pyar hai. Jis naam par dil
              kare uspar click karo!
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('nicknames', 'biwi')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-[#E7C48B] hover:underline"
          >
            <span>Sab Pages Dekho</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plan.nicknames.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onNavigate('nicknames', item.slug)}
              className="group flex cursor-pointer flex-col justify-between border border-rose-200/15 bg-[#211019]/85 p-6 text-left transition-colors duration-150 hover:border-[#E7C48B]/50 hover:bg-[#2A1420] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-rose-200/65">
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[#E7C48B] transition-transform duration-150 group-hover:translate-x-0.5">
                    Kholo →
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-medium text-[#FFF5F7]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-rose-300">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-rose-100/75">
                  {item.tagline}
                </p>
              </div>

              <div className="mt-6 border-t border-rose-200/15 pt-3 text-xs text-rose-200/60">
                {item.name} wala page padho
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Direct Links to Kahani & Long Love Letter */}
      <section className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="flex cursor-pointer flex-col justify-between border border-rose-200/15 bg-[#211019]/85 p-7 text-left transition-colors hover:border-rose-200/35 hover:bg-[#2A1420]"
          >
            <div>
              <span className="font-mono text-xs text-[#E7C48B]">Page 03</span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#FFF5F7]">
                Hamari Kahani & Secret Envelopes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
                29 November 2025 se aaj tak ka safar, tumhari pyari tareefein,
                aur 4 envelopes jo tum alag alag moods me khol sakti ho.
              </p>
            </div>
            <span className="mt-5 text-xs font-medium text-[#E7C48B]">
              Kahani Wale Page Par Jao →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('letter')}
            className="flex cursor-pointer flex-col justify-between border border-rose-200/20 bg-gradient-to-br from-[#2B1220] to-[#1D0C15] p-7 text-left transition-colors hover:border-[#E7C48B]/50"
          >
            <div>
              <span className="font-mono text-xs text-[#E7C48B]">Page 04</span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#FFF5F7]">
                {plan.settings.partnerName} Ke Liye Lamba Sa Letter
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
                Mere dil ki saari baatein, tumhari tareef, aur yeh batana ke
                tumse mil kar mujhe kitni khushi hui hai.
              </p>
            </div>
            <span className="mt-5 text-xs font-medium text-[#E7C48B]">
              Poora Letter Padho →
            </span>
          </button>
        </div>
      </section>

      <PageNavigator currentPage="home" onNavigate={(p) => onNavigate(p)} />
    </div>
  );
};
