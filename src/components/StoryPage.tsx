import React, {useState} from 'react';
import {Mail, MailOpen} from 'lucide-react';
import {
  LoveReason,
  MemoryMilestone,
  OpenWhenEnvelope,
  PageId,
} from '../types/anniversary';
import {PageNavigator} from './PageNavigator';
import {ReasonsGrid} from './ReasonsGrid';
import {StoryTimeline} from './StoryTimeline';

interface StoryPageProps {
  partnerName: string;
  memories: MemoryMilestone[];
  openWhen: OpenWhenEnvelope[];
  reasons: LoveReason[];
  onNavigate: (page: PageId) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({
  partnerName,
  memories,
  openWhen,
  reasons,
  onNavigate,
}) => {
  const [unsealedIds, setUnsealedIds] = useState<string[]>([]);

  const toggleEnvelope = (id: string) => {
    setUnsealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-4">
        <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
          Page 03 · {partnerName} & Mera Ek Saal
        </p>
        <h1 className="mt-2 max-w-2xl font-serif text-4xl font-medium tracking-tight text-[#FFF5F7] [text-wrap:balance] sm:text-5xl">
          Jab Se Hum Mile — Hamari Kahani
        </h1>
      </section>

      <StoryTimeline memories={memories} />

      {/* Interactive Open-When Envelopes */}
      <section className="mx-auto max-w-[1200px] border-t border-rose-200/15 px-6 py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
            Alag Alag Moods Ke Liye
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-[#FFF5F7] sm:text-4xl">
            4 Secret Envelopes — Jab Dil Kare Tab Kholna
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-rose-100/75">
            Jis mood me ho, us envelope par click karo aur dekho maine tumhare
            liye kya likha hai.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {openWhen.map((env, idx) => {
            const isOpen = unsealedIds.includes(env.id);
            return (
              <button
                key={env.id}
                type="button"
                onClick={() => toggleEnvelope(env.id)}
                aria-expanded={isOpen}
                className={`flex cursor-pointer flex-col justify-between border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
                  isOpen
                    ? 'border-[#E7C48B]/45 bg-[#26121D]'
                    : 'border-rose-200/15 bg-[#1B0C14] hover:border-rose-200/35 hover:bg-[#23101B]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-rose-200/65">
                      Envelope {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#FFF5F7]">
                      {env.prompt}
                    </h3>
                  </div>
                  <span className="mt-1 text-[#E7C48B]">
                    {isOpen ? (
                      <MailOpen className="h-5 w-5" />
                    ) : (
                      <Mail className="h-5 w-5" />
                    )}
                  </span>
                </div>

                {isOpen ? (
                  <p className="mt-4 border-t border-rose-200/15 pt-4 text-sm leading-relaxed text-rose-100/90">
                    {env.message}
                  </p>
                ) : (
                  <p className="mt-5 text-xs italic text-rose-200/55">
                    Click karke envelope kholo
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <ReasonsGrid reasons={reasons} partnerName={partnerName} />

      <PageNavigator currentPage="story" onNavigate={onNavigate} />
    </div>
  );
};
