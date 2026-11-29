import React, {useState} from 'react';
import {Check, Copy, Plus, RotateCcw, Trash2} from 'lucide-react';
import {
  AnniversaryPlanData,
  LoveLetter,
  LoveReason,
  MemoryMilestone,
  NicknameChapter,
  OpenWhenEnvelope,
  SurpriseSettings,
} from '../types/anniversary';
import {buildShareableGiftUrl} from '../utils/shareLink';

interface CustomizerWorkspaceProps {
  plan: AnniversaryPlanData;
  onUpdateSettings: (next: SurpriseSettings) => void;
  onUpdateLetter: (next: LoveLetter) => void;
  onUpdateNicknames: (next: NicknameChapter[]) => void;
  onUpdateMemories: (next: MemoryMilestone[]) => void;
  onUpdateReasons: (next: LoveReason[]) => void;
  onUpdateOpenWhen: (next: OpenWhenEnvelope[]) => void;
  onResetPlan: () => void;
  onPreviewGift: () => void;
}

export const CustomizerWorkspace: React.FC<CustomizerWorkspaceProps> = ({
  plan,
  onUpdateSettings,
  onUpdateLetter,
  onUpdateNicknames,
  onUpdateMemories,
  onUpdateReasons,
  onUpdateOpenWhen,
  onResetPlan,
  onPreviewGift,
}) => {
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [newMemDate, setNewMemDate] = useState('');
  const [newMemTitle, setNewMemTitle] = useState('');
  const [newMemCaption, setNewMemCaption] = useState('');

  const [newReasonTitle, setNewReasonTitle] = useState('');
  const [newReasonNote, setNewReasonNote] = useState('');

  const handleGenerateAndCopyLink = async () => {
    const url = buildShareableGiftUrl(plan);
    setShareUrl(url);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemTitle.trim()) return;
    onUpdateMemories([
      ...plan.memories,
      {
        id: `mem-${Date.now()}`,
        dateLabel: newMemDate.trim() || 'Special Moment',
        title: newMemTitle.trim(),
        caption: newMemCaption.trim(),
      },
    ]);
    setNewMemDate('');
    setNewMemTitle('');
    setNewMemCaption('');
  };

  const handleAddReason = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReasonTitle.trim() || !newReasonNote.trim()) return;
    onUpdateReasons([
      ...plan.reasons,
      {
        id: `rsn-${Date.now()}`,
        title: newReasonTitle.trim(),
        note: newReasonNote.trim(),
      },
    ]);
    setNewReasonTitle('');
    setNewReasonNote('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-16">
      {/* Top Share & Link Studio */}
      <div className="border border-rose-200/20 bg-[#211019]/90 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-rose-200/15 pb-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#E7C48B]">
              Personalize & Share · Jab {plan.settings.partnerName} Link Kholegi Toh Sirf Gift Dikhega
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#FFF5F7] sm:text-4xl">
              Apne Hisaab Se Edit Karo Aur Link Bhejo
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-rose-100/75">
              Apna naam, {plan.settings.partnerName} ke liye koi khas baat, ya
              letter edit karke neeche se Shareable Gift Link copy karo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleGenerateAndCopyLink}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded bg-rose-700 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-600"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Link Copy Ho Gaya</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Shareable Gift Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onPreviewGift}
              className="cursor-pointer whitespace-nowrap shrink-0 rounded border border-rose-200/25 bg-[#170B12] px-4 py-2.5 text-xs font-medium text-[#FFF5F7] hover:bg-[#2A1420]"
            >
              Gift Preview Dekho
            </button>
          </div>
        </div>

        {shareUrl && (
          <div className="mt-5 border border-rose-200/20 bg-[#170B12] p-4">
            <p className="text-xs font-medium text-[#E7C48B]">
              Yeh link {plan.settings.partnerName} ko WhatsApp par bhej do:
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.target.select()}
                className="min-w-0 flex-1 rounded border border-rose-200/20 bg-[#11070C] px-3 py-2 font-mono text-xs text-rose-100 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleGenerateAndCopyLink}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded border border-rose-200/25 bg-[#211019] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2A1420]"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-end">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-xs font-medium text-rose-200/70 hover:bg-[#2A1420] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Default Text Wapas Lao</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-rose-200">Sab reset karein?</span>
              <button
                type="button"
                onClick={() => {
                  onResetPlan();
                  setConfirmReset(false);
                }}
                className="cursor-pointer rounded bg-rose-700 px-3 py-1.5 text-xs font-medium text-white"
              >
                Haan, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded border border-rose-200/25 px-3 py-1.5 text-xs font-medium text-rose-100"
              >
                Nahi
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Names & Letter Editor */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="border border-rose-200/15 bg-[#211019]/90 p-6 lg:col-span-5">
          <h2 className="font-serif text-2xl font-medium text-[#FFF5F7]">
            Naam & Main Heading
          </h2>
          <div className="mt-4 space-y-4">
            <label className="block">
              <span className="text-xs text-rose-200/75">Uska Naam</span>
              <input
                type="text"
                value={plan.settings.partnerName}
                onChange={(e) =>
                  onUpdateSettings({
                    ...plan.settings,
                    partnerName: e.target.value,
                  })
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-rose-200/75">Tumhara Naam (Signature)</span>
              <input
                type="text"
                value={plan.settings.yourName}
                onChange={(e) => {
                  onUpdateSettings({
                    ...plan.settings,
                    yourName: e.target.value,
                  });
                  onUpdateLetter({
                    ...plan.letter,
                    signature: e.target.value,
                  });
                }}
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-rose-200/75">Pehli Mulakat Ka Waqt</span>
              <input
                type="datetime-local"
                value={plan.settings.metDateIso}
                onChange={(e) =>
                  onUpdateSettings({
                    ...plan.settings,
                    metDateIso: e.target.value,
                  })
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 font-mono text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-rose-200/75">Home Page Headline</span>
              <input
                type="text"
                value={plan.settings.celebrationTitle}
                onChange={(e) =>
                  onUpdateSettings({
                    ...plan.settings,
                    celebrationTitle: e.target.value,
                  })
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-rose-200/75">Home Page Message</span>
              <textarea
                rows={4}
                value={plan.settings.heroSubtitle}
                onChange={(e) =>
                  onUpdateSettings({
                    ...plan.settings,
                    heroSubtitle: e.target.value,
                  })
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm leading-relaxed text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="border border-rose-200/15 bg-[#211019]/90 p-6 lg:col-span-7">
          <h2 className="font-serif text-2xl font-medium text-[#FFF5F7]">
            Lamba Anniversary Letter Edit Karein
          </h2>
          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="text-xs text-rose-200/75">Shuruat</span>
              <input
                type="text"
                value={plan.letter.salutation}
                onChange={(e) =>
                  onUpdateLetter({...plan.letter, salutation: e.target.value})
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 font-serif text-lg text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-rose-200/75">
                Poora Letter (Paragraphs ke liye khali line chhodein)
              </span>
              <textarea
                rows={11}
                value={plan.letter.body}
                onChange={(e) =>
                  onUpdateLetter({...plan.letter, body: e.target.value})
                }
                className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm leading-relaxed text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs text-rose-200/75">Aakhri Line</span>
                <input
                  type="text"
                  value={plan.letter.closing}
                  onChange={(e) =>
                    onUpdateLetter({...plan.letter, closing: e.target.value})
                  }
                  className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs text-rose-200/75">Signature</span>
                <input
                  type="text"
                  value={plan.letter.signature}
                  onChange={(e) =>
                    onUpdateLetter({...plan.letter, signature: e.target.value})
                  }
                  className="mt-1 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-[#FFF5F7] focus:border-[#E7C48B] focus:outline-none"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Edit 4 Nicknames */}
      <div className="mt-10 border-t border-rose-200/15 pt-10">
        <h2 className="font-serif text-2xl font-medium text-[#FFF5F7]">
          Biwi, Kutti, Billi & Motu Pages Edit Karein
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          {plan.nicknames.map((nick) => (
            <div
              key={nick.slug}
              className="border border-rose-200/15 bg-[#211019]/90 p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-medium text-[#E7C48B]">
                  {nick.name}
                </h3>
                <span className="text-xs text-rose-200/65">{nick.subtitle}</span>
              </div>
              <textarea
                rows={3}
                value={nick.heartfeltNote}
                onChange={(e) =>
                  onUpdateNicknames(
                    plan.nicknames.map((n) =>
                      n.slug === nick.slug
                        ? {...n, heartfeltNote: e.target.value}
                        : n
                    )
                  )
                }
                className="mt-3 w-full rounded border border-rose-200/20 bg-[#170B12] px-3 py-2 text-sm text-rose-50 focus:border-[#E7C48B] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Edit Open When & Memories */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-t border-rose-200/15 pt-10 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#FFF5F7]">
            Hamari Kahani Milestones
          </h2>
          <div className="mt-4 space-y-3">
            {plan.memories.map((mem) => (
              <div
                key={mem.id}
                className="border border-rose-200/15 bg-[#211019]/90 p-4"
              >
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={mem.dateLabel}
                    onChange={(e) =>
                      onUpdateMemories(
                        plan.memories.map((m) =>
                          m.id === mem.id
                            ? {...m, dateLabel: e.target.value}
                            : m
                        )
                      )
                    }
                    className="flex-1 rounded border border-rose-200/15 bg-[#170B12] px-2.5 py-1 text-xs text-[#E7C48B]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateMemories(
                        plan.memories.filter((m) => m.id !== mem.id)
                      )
                    }
                    aria-label={`Delete ${mem.title}`}
                    className="ml-2 cursor-pointer text-rose-200/50 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={mem.title}
                  onChange={(e) =>
                    onUpdateMemories(
                      plan.memories.map((m) =>
                        m.id === mem.id ? {...m, title: e.target.value} : m
                      )
                    )
                  }
                  className="mt-2 w-full rounded border border-rose-200/15 bg-[#170B12] px-2.5 py-1.5 font-serif text-lg text-[#FFF5F7]"
                />
                <textarea
                  rows={2}
                  value={mem.caption}
                  onChange={(e) =>
                    onUpdateMemories(
                      plan.memories.map((m) =>
                        m.id === mem.id ? {...m, caption: e.target.value} : m
                      )
                    )
                  }
                  className="mt-2 w-full rounded border border-rose-200/15 bg-[#170B12] px-2.5 py-1.5 text-sm text-rose-100/85"
                />
              </div>
            ))}

            <form
              onSubmit={handleAddMemory}
              className="border border-dashed border-rose-200/25 bg-[#1B0C14] p-4"
            >
              <p className="text-xs font-medium text-[#E7C48B]">
                Nayi Memory Add Karein
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Date (e.g. June 2026)"
                  value={newMemDate}
                  onChange={(e) => setNewMemDate(e.target.value)}
                  className="rounded border border-rose-200/20 bg-[#14090F] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Title"
                  value={newMemTitle}
                  onChange={(e) => setNewMemTitle(e.target.value)}
                  className="rounded border border-rose-200/20 bg-[#14090F] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Kya hua tha..."
                value={newMemCaption}
                onChange={(e) => setNewMemCaption(e.target.value)}
                className="mt-2 w-full rounded border border-rose-200/20 bg-[#14090F] px-2.5 py-1.5 text-xs text-white"
              />
              <button
                type="submit"
                className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded bg-rose-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-600"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Memory</span>
              </button>
            </form>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-medium text-[#FFF5F7]">
            Tareef Cards & Envelopes
          </h2>
          <div className="mt-4 space-y-3">
            {plan.openWhen.map((env) => (
              <div
                key={env.id}
                className="border border-rose-200/15 bg-[#211019]/90 p-4"
              >
                <input
                  type="text"
                  value={env.prompt}
                  onChange={(e) =>
                    onUpdateOpenWhen(
                      plan.openWhen.map((o) =>
                        o.id === env.id ? {...o, prompt: e.target.value} : o
                      )
                    )
                  }
                  className="w-full rounded border border-rose-200/15 bg-[#170B12] px-2.5 py-1.5 text-xs font-medium text-[#E7C48B]"
                />
                <textarea
                  rows={2}
                  value={env.message}
                  onChange={(e) =>
                    onUpdateOpenWhen(
                      plan.openWhen.map((o) =>
                        o.id === env.id ? {...o, message: e.target.value} : o
                      )
                    )
                  }
                  className="mt-2 w-full rounded border border-rose-200/15 bg-[#170B12] px-2.5 py-1.5 text-sm text-rose-100/85"
                />
              </div>
            ))}

            <form
              onSubmit={handleAddReason}
              className="border border-dashed border-rose-200/25 bg-[#1B0C14] p-4"
            >
              <p className="text-xs font-medium text-[#E7C48B]">
                Ek Aur Tareef Card Add Karein
              </p>
              <input
                type="text"
                required
                placeholder="Title (e.g. Tumhari Awaaz)"
                value={newReasonTitle}
                onChange={(e) => setNewReasonTitle(e.target.value)}
                className="mt-2 w-full rounded border border-rose-200/20 bg-[#14090F] px-2.5 py-1.5 text-xs text-white"
              />
              <textarea
                rows={2}
                required
                placeholder="Pyari si baat likho..."
                value={newReasonNote}
                onChange={(e) => setNewReasonNote(e.target.value)}
                className="mt-2 w-full rounded border border-rose-200/20 bg-[#14090F] px-2.5 py-1.5 text-xs text-white"
              />
              <button
                type="submit"
                className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded bg-rose-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-600"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Tareef</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
