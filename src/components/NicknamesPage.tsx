import React, {useState} from 'react';
import {ArrowRight, RefreshCw} from 'lucide-react';
import {NicknameChapter, NicknameSlug, PageId} from '../types/anniversary';
import {PageNavigator} from './PageNavigator';

interface NicknamesPageProps {
  partnerName: string;
  nicknames: NicknameChapter[];
  activeSlug: NicknameSlug;
  onSelectSlug: (slug: NicknameSlug) => void;
  onNavigate: (page: PageId) => void;
}

const NicknameEmblem: React.FC<{slug: NicknameSlug}> = ({slug}) => {
  if (slug === 'biwi') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-12 w-12 text-[#E7C48B]"
        aria-hidden="true"
      >
        <path
          d="M12 44h40l-4-22-10 9-6-13-6 13-10-9-4 22Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 50h32"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (slug === 'kutti') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-12 w-12 text-rose-300"
        aria-hidden="true"
      >
        <path
          d="M32 52s-18-10.5-18-23a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12.5-18 23-18 23Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M25 27l4 4 7-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (slug === 'billi') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-12 w-12 text-rose-200"
        aria-hidden="true"
      >
        <path
          d="M16 26l4-12 9 7a16 16 0 0 1 6 0l9-7 4 12v10c0 9-7.5 16-16 16s-16-7-16-16V26Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="34" r="1.5" fill="currentColor" />
        <circle cx="38" cy="34" r="1.5" fill="currentColor" />
        <path
          d="M29 40c1.5 1.5 4.5 1.5 6 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-12 w-12 text-[#E7C48B]"
      aria-hidden="true"
    >
      <path
        d="M42 46A16 16 0 1 1 28 16a13 13 0 0 0 14 30Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M45 16v8M41 20h8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const NicknamesPage: React.FC<NicknamesPageProps> = ({
  partnerName,
  nicknames,
  activeSlug,
  onSelectSlug,
  onNavigate,
}) => {
  const [lineIndexBySlug, setLineIndexBySlug] = useState<Record<string, number>>(
    {}
  );

  const currentIdx = Math.max(
    0,
    nicknames.findIndex((n) => n.slug === activeSlug)
  );
  const current = nicknames[currentIdx] ?? nicknames[0];
  const nextNickname = nicknames[(currentIdx + 1) % nicknames.length];

  const currentLineIdx =
    (lineIndexBySlug[current.slug] ?? 0) %
    Math.max(1, current.sweetLines.length);
  const activeSweetLine =
    current.sweetLines[currentLineIdx] ?? current.tagline;

  const handleNextLine = () => {
    setLineIndexBySlug((prev) => ({
      ...prev,
      [current.slug]: ((prev[current.slug] ?? 0) + 1) % current.sweetLines.length,
    }));
  };

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rose-200/15 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
              Page 02 · {partnerName} Ke 4 Pyare Naam
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#FFF5F7] [text-wrap:balance] sm:text-5xl">
              Biwi, Kutti, Billi & Motu
            </h1>
            <p className="mt-3 text-base leading-relaxed text-rose-100/80">
              Tum ek hi ho par tumhare har andaaz ke liye dil se ek alag pyara
              naam nikalta hai. Har tab par click karke padho!
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Nickname pages"
            className="flex flex-wrap items-center gap-1 rounded border border-rose-200/20 bg-[#1B0C14] p-1"
          >
            {nicknames.map((item, idx) => {
              const isSelected = item.slug === current.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSlug(item.slug)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded px-4 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-rose-700 text-white'
                      : 'text-rose-200/75 hover:text-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}. {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border border-rose-200/15 bg-[#211019]/90 p-8 sm:p-10 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wider text-rose-200/70">
                  Naam {String(currentIdx + 1).padStart(2, '0')} ·{' '}
                  {current.subtitle}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-medium text-[#FFF5F7] sm:text-5xl">
                  {current.name}
                </h2>
              </div>
              <NicknameEmblem slug={current.slug} />
            </div>

            <p className="mt-4 font-serif text-2xl italic leading-snug text-[#E7C48B]">
              “{current.tagline}”
            </p>

            <div className="mt-6 border-t border-rose-200/15 pt-6">
              <p className="text-base leading-[1.85] text-rose-100/90">
                {current.heartfeltNote}
              </p>
            </div>

            <div className="mt-8 border border-rose-200/15 bg-[#170B12] p-5">
              <div className="text-xs font-medium text-[#E7C48B]">
                Main Tumhe “{current.name}” Kab Kehta Hoon?
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-rose-100/85">
                {current.whenICallYouThis}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="border border-rose-200/20 bg-gradient-to-br from-[#2B1220] to-[#1C0C15] p-7">
              <div className="flex items-center justify-between text-xs text-rose-200/70">
                <span>{current.name} Ke Liye Special Baat</span>
                <span className="font-mono tabular-nums text-[#E7C48B]">
                  {currentLineIdx + 1} / {current.sweetLines.length}
                </span>
              </div>

              <blockquote className="mt-5 min-h-[108px] font-serif text-2xl leading-relaxed text-[#FFF5F7]">
                “{activeSweetLine}”
              </blockquote>

              <button
                type="button"
                onClick={handleNextLine}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded bg-rose-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-600"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Ek Aur Baat Padho</span>
              </button>
            </div>

            <div className="border border-rose-200/15 bg-[#211019]/90 p-6">
              <div className="text-xs text-rose-200/70">
                Baqi Pyare Naamon Par Jao
              </div>

              <div className="mt-4 divide-y divide-rose-200/15 border-t border-rose-200/15">
                {nicknames
                  .filter((n) => n.slug !== current.slug)
                  .map((other) => (
                    <button
                      key={other.slug}
                      type="button"
                      onClick={() => onSelectSlug(other.slug)}
                      className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors hover:text-[#E7C48B]"
                    >
                      <div>
                        <span className="font-serif text-xl font-medium text-[#FFF5F7]">
                          {other.name}
                        </span>
                        <span className="ml-2 text-xs text-rose-200/65">
                          · {other.subtitle}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-rose-200/60" />
                    </button>
                  ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectSlug(nextNickname.slug)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-between border border-rose-200/20 bg-[#170B12] px-4 py-2.5 text-xs font-medium text-[#E7C48B] transition-colors hover:bg-[#2A1420]"
              >
                <span>Agla Naam Kholo: {nextNickname.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <PageNavigator currentPage="nicknames" onNavigate={onNavigate} />
    </div>
  );
};
