import React from 'react';
import {LoveLetter, PageId} from '../types/anniversary';
import {GiftLetterSection} from './GiftLetterSection';
import {PageNavigator} from './PageNavigator';

interface LetterPageProps {
  partnerName: string;
  letter: LoveLetter;
  totalSecondsLabel: string;
  onNavigate: (page: PageId) => void;
}

export const LetterPage: React.FC<LetterPageProps> = ({
  partnerName,
  letter,
  totalSecondsLabel,
  onNavigate,
}) => {
  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-4">
        <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
          Page 04 · Sirf {partnerName} Ke Liye
        </p>
        <h1 className="mt-2 max-w-2xl font-serif text-4xl font-medium tracking-tight text-[#FFF5F7] [text-wrap:balance] sm:text-5xl">
          Dil Ki Har Baat — Tumhare Naam
        </h1>
      </section>

      <GiftLetterSection
        letter={letter}
        totalSecondsLabel={totalSecondsLabel}
      />

      <PageNavigator currentPage="letter" onNavigate={onNavigate} />
    </div>
  );
};
