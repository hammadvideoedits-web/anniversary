import React from 'react';
import {MemoryMilestone} from '../types/anniversary';

interface StoryTimelineProps {
  memories: MemoryMilestone[];
}

export const StoryTimeline: React.FC<StoryTimelineProps> = ({memories}) => {
  return (
    <section
      id="story"
      className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
          29 Nov 2025 · 6:00 PM Se Aaj Tak
        </p>
        <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#FFF5F7] sm:text-4xl">
          Hamare Ek Saal Ki Kahani
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
          Woh chaar pal jinse yeh ek saal meri zindagi ka sabse khushnuma saal
          bana.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {memories.map((memory, idx) => (
          <article
            key={memory.id}
            className="border border-rose-200/15 bg-[#211019]/85 p-6 sm:p-7"
          >
            <div className="flex items-center gap-2 text-xs text-rose-200/70">
              <span className="font-mono font-medium tabular-nums text-[#E7C48B]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{memory.dateLabel}</span>
            </div>

            <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#FFF5F7]">
              {memory.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-rose-100/80">
              {memory.caption}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
