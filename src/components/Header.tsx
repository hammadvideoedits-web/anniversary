import React from 'react';
import {PageId} from '../types/anniversary';

interface HeaderProps {
  partnerName: string;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_PAGES: {id: Exclude<PageId, 'customize'>; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'nicknames', label: '4 Names'},
  {id: 'story', label: 'Kahani'},
  {id: 'letter', label: 'Letter'},
];

export const Header: React.FC<HeaderProps> = ({
  partnerName,
  currentPage,
  onNavigate,
}) => {
  const isCustomizing = currentPage === 'customize';

  return (
    <header className="sticky top-0 z-40 border-b border-rose-200/15 bg-[#14090F]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer font-serif text-2xl font-semibold tracking-tight text-[#FFF5F7] whitespace-nowrap shrink-0"
        >
          For {partnerName}
        </button>

        <nav
          aria-label="Primary page navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-rose-100/75"
        >
          {NAV_PAGES.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                  active
                    ? 'font-semibold text-[#FFF5F7] underline decoration-[#E7C48B] decoration-2 underline-offset-4'
                    : 'hover:text-[#FFF5F7] hover:underline hover:underline-offset-4'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          {isCustomizing ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="whitespace-nowrap shrink-0 cursor-pointer rounded-md bg-rose-700 px-4 py-2 text-xs font-medium tracking-wide text-white transition-colors duration-150 hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
            >
              Gift Dekho
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                onNavigate(currentPage === 'letter' ? 'nicknames' : 'letter')
              }
              className="whitespace-nowrap shrink-0 cursor-pointer rounded-md bg-rose-700 px-4 py-2 text-xs font-medium tracking-wide text-white transition-colors duration-150 hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
            >
              {currentPage === 'letter' ? '4 Pyare Naam' : 'Dil Ki Baat'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
