import React from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {PageId} from '../types/anniversary';

interface PageMeta {
  id: PageId;
  number: string;
  label: string;
  teaser: string;
}

const ORDERED_PAGES: PageMeta[] = [
  {
    id: 'home',
    number: '01',
    label: 'Home & Live Seconds',
    teaser: '29 Nov 2025 shaam 6 baje se har second ka hisaab',
  },
  {
    id: 'nicknames',
    number: '02',
    label: 'Biwi · Kutti · Billi · Motu',
    teaser: 'Tumhare charon pyare naamon ke alag pages',
  },
  {
    id: 'story',
    number: '03',
    label: 'Hamari Kahani & Envelopes',
    teaser: 'Ek saal ki yaadein, tareef aur secret messages',
  },
  {
    id: 'letter',
    number: '04',
    label: 'Dil Ki Baat (Long Letter)',
    teaser: 'Zaria ke liye ek lamba aur dil se likha hua khat',
  },
];

interface PageNavigatorProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const PageNavigator: React.FC<PageNavigatorProps> = ({
  currentPage,
  onNavigate,
}) => {
  const index = ORDERED_PAGES.findIndex((p) => p.id === currentPage);
  if (index === -1) return null;

  const prevPage = index > 0 ? ORDERED_PAGES[index - 1] : null;
  const nextPage =
    index < ORDERED_PAGES.length - 1 ? ORDERED_PAGES[index + 1] : ORDERED_PAGES[0];

  return (
    <nav
      aria-label="Page navigation"
      className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-rose-200/65">
        <span>
          Page {ORDERED_PAGES[index].number} of 04 · {ORDERED_PAGES[index].label}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          {ORDERED_PAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onNavigate(p.id)}
              className={`cursor-pointer whitespace-nowrap text-xs transition-colors ${
                p.id === currentPage
                  ? 'font-semibold text-[#E7C48B] underline underline-offset-4'
                  : 'text-rose-200/65 hover:text-[#FFF5F7]'
              }`}
            >
              {p.number}. {p.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {prevPage ? (
          <button
            type="button"
            onClick={() => onNavigate(prevPage.id)}
            className="flex cursor-pointer items-center justify-between border border-rose-200/15 bg-[#211019]/80 p-5 text-left transition-colors hover:border-rose-200/35 hover:bg-[#2A1420]"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs text-rose-200/70">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Pichla Page · {prevPage.number}</span>
              </span>
              <div className="mt-1 font-serif text-xl font-medium text-[#FFF5F7]">
                {prevPage.label}
              </div>
              <p className="mt-0.5 text-xs text-rose-200/65">
                {prevPage.teaser}
              </p>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        <button
          type="button"
          onClick={() => onNavigate(nextPage.id)}
          className="flex cursor-pointer items-center justify-between border border-rose-200/20 bg-[#211019]/80 p-5 text-left transition-colors hover:border-[#E7C48B]/50 hover:bg-[#2A1420]"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#E7C48B]">
              <span>
                {index === ORDERED_PAGES.length - 1
                  ? 'Wapas Page 01 Par'
                  : `Agla Page · ${nextPage.number}`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <div className="mt-1 font-serif text-xl font-medium text-[#FFF5F7]">
              {nextPage.label}
            </div>
            <p className="mt-0.5 text-xs text-rose-200/65">
              {nextPage.teaser}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#E7C48B]" />
        </button>
      </div>
    </nav>
  );
};
