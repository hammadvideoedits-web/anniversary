import React, {useState} from 'react';
import {LoveLetter} from '../types/anniversary';

interface GiftLetterSectionProps {
  letter: LoveLetter;
  totalSecondsLabel: string;
}

export const GiftLetterSection: React.FC<GiftLetterSectionProps> = ({
  letter,
  totalSecondsLabel,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="letter"
      className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <div className="border border-rose-200/20 bg-[#211019]/90">
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-rose-200/15 bg-[#1B0C14]">
              {!imgError ? (
                <img
                  src="/src/assets/images/keepsake_memory_moment_1795937515542.jpg"
                  alt="Ribbon-tied love letters beside a vintage timepiece and white flowers"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 font-serif text-2xl italic text-[#E7C48B]">
                  29 November · 6:00 PM
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="text-xs text-[#E7C48B]">Dil Se Likha Hua Khat</div>
              <p className="mt-1.5 text-sm leading-relaxed text-rose-100/80">
                29 November 2025 shaam 6:00 baje se ab tak guzre hue har ek
                second ke naam.
              </p>
              <div className="mt-4 border-t border-rose-200/15 pt-3 font-mono text-xs tabular-nums text-rose-200/85">
                {totalSecondsLabel} seconds & counting
              </div>
            </div>
          </div>
        </div>

        <article className="border border-rose-200/20 bg-[#211019]/95 px-7 py-10 sm:px-12 sm:py-12 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/15 pb-4 text-xs text-rose-200/70">
            <span>29 November · 6:00 PM Anniversary</span>
            <span className="font-mono tabular-nums text-[#E7C48B]">
              {totalSecondsLabel} seconds saath
            </span>
          </div>

          <p className="mt-8 font-serif text-2xl italic text-[#E7C48B] sm:text-3xl">
            {letter.salutation}
          </p>

          <div className="mt-6 space-y-5 text-base leading-[1.9] text-rose-50/90">
            {letter.body.split('\n\n').map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#E7C48B]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 border-t border-rose-200/15 pt-6">
            <p className="font-serif text-xl italic text-rose-200/85">
              {letter.closing}
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#E7C48B]">
              {letter.signature}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};
