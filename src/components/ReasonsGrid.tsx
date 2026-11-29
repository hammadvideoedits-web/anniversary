import React, {useState} from 'react';
import {LoveReason} from '../types/anniversary';

interface ReasonsGridProps {
  reasons: LoveReason[];
  partnerName: string;
}

export const ReasonsGrid: React.FC<ReasonsGridProps> = ({
  reasons,
  partnerName,
}) => {
  const [openedIds, setOpenedIds] = useState<string[]>(() =>
    reasons.length > 0 ? [reasons[0].id] : []
  );

  const allOpen =
    reasons.length > 0 && reasons.every((r) => openedIds.includes(r.id));

  const toggleCard = (id: string) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenedIds([]);
    } else {
      setOpenedIds(reasons.map((r) => r.id));
    }
  };

  return (
    <section
      id="reasons"
      className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
            {partnerName} Ki Tareef
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#FFF5F7] sm:text-4xl">
            Tumhari Woh Baatein Jo Dil Jeet Leti Hain
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
            Har card par click karke dekho—yeh sab woh baatein hain jo mujhe
            tumhare bare me sabse zyada pasand hain.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="cursor-pointer whitespace-nowrap shrink-0 rounded border border-rose-200/25 bg-[#211019] px-4 py-2 text-xs font-medium text-[#FFF5F7] transition-colors hover:border-[#E7C48B]/50 hover:bg-[#2A1420]"
        >
          {allOpen ? 'Sab Band Karo' : 'Sab Notes Kholo'}
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, idx) => {
          const isOpen = openedIds.includes(reason.id);
          return (
            <button
              key={reason.id}
              type="button"
              onClick={() => toggleCard(reason.id)}
              aria-expanded={isOpen}
              className={`group flex min-h-[188px] cursor-pointer flex-col justify-between border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
                isOpen
                  ? 'border-[#E7C48B]/45 bg-[#26121D]'
                  : 'border-rose-200/15 bg-[#1B0C14] hover:border-rose-200/35 hover:bg-[#23101B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-rose-200/65">
                  <span className="font-mono tabular-nums">
                    Note {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={
                      isOpen
                        ? 'text-[#E7C48B]'
                        : 'text-rose-200/55 group-hover:text-[#FFF5F7]'
                    }
                  >
                    {isOpen ? 'Khula Hua' : 'Tap Karke Padho'}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium text-[#FFF5F7]">
                  {reason.title}
                </h3>
              </div>

              {isOpen ? (
                <p className="mt-4 border-t border-rose-200/15 pt-3.5 text-sm leading-relaxed text-rose-100/85">
                  {reason.note}
                </p>
              ) : (
                <p className="mt-6 text-xs italic text-rose-200/50">
                  Is pyari si tareef ko padhne ke liye click karo
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
