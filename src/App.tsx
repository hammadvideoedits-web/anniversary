/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useMemo, useState} from 'react';
import {CustomizerWorkspace} from './components/CustomizerWorkspace';
import {Header} from './components/Header';
import {HomePage} from './components/HomePage';
import {LetterPage} from './components/LetterPage';
import {NicknamesPage} from './components/NicknamesPage';
import {StoryPage} from './components/StoryPage';
import {DEFAULT_ANNIVERSARY_PLAN} from './data/defaultPlan';
import {
  AnniversaryPlanData,
  LoveLetter,
  LoveReason,
  MemoryMilestone,
  NicknameChapter,
  NicknameSlug,
  OpenWhenEnvelope,
  PageId,
  SurpriseSettings,
} from './types/anniversary';
import {parseShareableGiftFromUrl} from './utils/shareLink';
import {
  computeElapsedSinceMet,
  parseLocalDateTime,
} from './utils/timeCounter';

const STORAGE_KEY = 'nov29_zaria_hinglish_v4';

function parseRouteFromHash(lockedGiftMode: boolean): {
  page: PageId;
  nickname: NicknameSlug;
} {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  const first = parts[0] as PageId | undefined;
  const second = parts[1] as NicknameSlug | undefined;

  const validNicknames: NicknameSlug[] = ['biwi', 'kutti', 'billi', 'motu'];
  const nickname: NicknameSlug = validNicknames.includes(second as NicknameSlug)
    ? (second as NicknameSlug)
    : 'biwi';

  if (first === 'nicknames') return {page: 'nicknames', nickname};
  if (first === 'story') return {page: 'story', nickname};
  if (first === 'letter') return {page: 'letter', nickname};
  if (first === 'customize' && !lockedGiftMode)
    return {page: 'customize', nickname};
  return {page: 'home', nickname};
}

function loadInitialPlan(): {
  plan: AnniversaryPlanData;
  lockedGiftMode: boolean;
} {
  const sharedGift = parseShareableGiftFromUrl();
  if (sharedGift) {
    return {
      lockedGiftMode: true,
      plan: {
        settings: {
          ...DEFAULT_ANNIVERSARY_PLAN.settings,
          ...sharedGift.settings,
        },
        compliments:
          sharedGift.compliments ?? DEFAULT_ANNIVERSARY_PLAN.compliments,
        nicknames: sharedGift.nicknames ?? DEFAULT_ANNIVERSARY_PLAN.nicknames,
        memories: sharedGift.memories ?? DEFAULT_ANNIVERSARY_PLAN.memories,
        reasons: sharedGift.reasons ?? DEFAULT_ANNIVERSARY_PLAN.reasons,
        openWhen: sharedGift.openWhen ?? DEFAULT_ANNIVERSARY_PLAN.openWhen,
        letter: {...DEFAULT_ANNIVERSARY_PLAN.letter, ...sharedGift.letter},
      },
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {plan: DEFAULT_ANNIVERSARY_PLAN, lockedGiftMode: false};
    const parsed = JSON.parse(raw) as Partial<AnniversaryPlanData>;
    return {
      lockedGiftMode: false,
      plan: {
        settings: {...DEFAULT_ANNIVERSARY_PLAN.settings, ...parsed.settings},
        compliments:
          parsed.compliments ?? DEFAULT_ANNIVERSARY_PLAN.compliments,
        nicknames: parsed.nicknames ?? DEFAULT_ANNIVERSARY_PLAN.nicknames,
        memories: parsed.memories ?? DEFAULT_ANNIVERSARY_PLAN.memories,
        reasons: parsed.reasons ?? DEFAULT_ANNIVERSARY_PLAN.reasons,
        openWhen: parsed.openWhen ?? DEFAULT_ANNIVERSARY_PLAN.openWhen,
        letter: {...DEFAULT_ANNIVERSARY_PLAN.letter, ...parsed.letter},
      },
    };
  } catch {
    return {plan: DEFAULT_ANNIVERSARY_PLAN, lockedGiftMode: false};
  }
}

export default function App() {
  const [initialState] = useState(loadInitialPlan);
  const [plan, setPlan] = useState<AnniversaryPlanData>(initialState.plan);
  const [lockedGiftMode] = useState<boolean>(initialState.lockedGiftMode);

  const initialRoute = useMemo(
    () => parseRouteFromHash(initialState.lockedGiftMode),
    [initialState.lockedGiftMode]
  );
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [activeNickname, setActiveNickname] = useState<NicknameSlug>(
    initialRoute.nickname
  );

  const [now, setNow] = useState<Date>(() => new Date());

  // Persist local edits when not locked
  useEffect(() => {
    if (lockedGiftMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // Ignore storage quota errors
    }
  }, [plan, lockedGiftMode]);

  // Handle browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith('#gift=')) return;
      const next = parseRouteFromHash(lockedGiftMode);
      setCurrentPage(next.page);
      setActiveNickname(next.nickname);
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [lockedGiftMode]);

  // Live clock polled at 250ms so every-second ticks remain crisp
  useEffect(() => {
    const interval = window.setInterval(() => {
      const current = new Date();
      setNow((prev) =>
        Math.floor(prev.getTime() / 1000) !==
        Math.floor(current.getTime() / 1000)
          ? current
          : prev
      );
    }, 250);
    return () => window.clearInterval(interval);
  }, []);

  const originDate = useMemo(
    () => parseLocalDateTime(plan.settings.metDateIso),
    [plan.settings.metDateIso]
  );

  const elapsed = useMemo(
    () => computeElapsedSinceMet(originDate, now),
    [originDate, now]
  );

  const navigateTo = useCallback(
    (page: PageId, nickname?: NicknameSlug) => {
      if (page === 'customize' && lockedGiftMode) return;
      const nextNick = nickname ?? activeNickname;
      setCurrentPage(page);
      if (nickname) {
        setActiveNickname(nickname);
      }
      const nextHash =
        page === 'nicknames' ? `#/nicknames/${nextNick}` : `#/${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [activeNickname, lockedGiftMode]
  );

  const handleSelectNickname = (slug: NicknameSlug) => {
    setActiveNickname(slug);
    const nextHash = `#/nicknames/${slug}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleResetPlan = () => {
    setPlan(DEFAULT_ANNIVERSARY_PLAN);
  };

  const handleUpdateSettings = (settings: SurpriseSettings) => {
    setPlan((prev) => ({...prev, settings}));
  };

  const handleUpdateLetter = (letter: LoveLetter) => {
    setPlan((prev) => ({...prev, letter}));
  };

  const handleUpdateNicknames = (nicknames: NicknameChapter[]) => {
    setPlan((prev) => ({...prev, nicknames}));
  };

  const handleUpdateMemories = (memories: MemoryMilestone[]) => {
    setPlan((prev) => ({...prev, memories}));
  };

  const handleUpdateReasons = (reasons: LoveReason[]) => {
    setPlan((prev) => ({...prev, reasons}));
  };

  const handleUpdateOpenWhen = (openWhen: OpenWhenEnvelope[]) => {
    setPlan((prev) => ({...prev, openWhen}));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#14090F] via-[#1C0B14] to-[#11070C] text-[#FFF5F7]">
      {/* Subtle Romantic Ambient Rose-Gold Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="animate-gentle-float absolute -top-32 left-1/4 h-[440px] w-[440px] rounded-full bg-rose-700/15 blur-[130px]" />
        <div className="animate-gentle-float absolute top-1/2 -right-24 h-[420px] w-[420px] rounded-full bg-[#E7C48B]/10 blur-[140px]" />
      </div>

      <div className="relative z-10">
        <Header
          partnerName={plan.settings.partnerName}
          currentPage={currentPage}
          onNavigate={(page) => navigateTo(page)}
        />

        <main>
          {currentPage === 'home' && (
            <HomePage plan={plan} elapsed={elapsed} onNavigate={navigateTo} />
          )}

          {currentPage === 'nicknames' && (
            <NicknamesPage
              partnerName={plan.settings.partnerName}
              nicknames={plan.nicknames}
              activeSlug={activeNickname}
              onSelectSlug={handleSelectNickname}
              onNavigate={(page) => navigateTo(page)}
            />
          )}

          {currentPage === 'story' && (
            <StoryPage
              partnerName={plan.settings.partnerName}
              memories={plan.memories}
              openWhen={plan.openWhen}
              reasons={plan.reasons}
              onNavigate={(page) => navigateTo(page)}
            />
          )}

          {currentPage === 'letter' && (
            <LetterPage
              partnerName={plan.settings.partnerName}
              letter={plan.letter}
              totalSecondsLabel={elapsed.totalSeconds.toLocaleString('en-US')}
              onNavigate={(page) => navigateTo(page)}
            />
          )}

          {currentPage === 'customize' && !lockedGiftMode && (
            <CustomizerWorkspace
              plan={plan}
              onUpdateSettings={handleUpdateSettings}
              onUpdateLetter={handleUpdateLetter}
              onUpdateNicknames={handleUpdateNicknames}
              onUpdateMemories={handleUpdateMemories}
              onUpdateReasons={handleUpdateReasons}
              onUpdateOpenWhen={handleUpdateOpenWhen}
              onResetPlan={handleResetPlan}
              onPreviewGift={() => navigateTo('home')}
            />
          )}
        </main>

        <footer className="mt-8 border-t border-rose-200/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-rose-200/65">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif text-base text-[#E7C48B]">
                For {plan.settings.partnerName}
              </span>
              <span aria-hidden="true">·</span>
              <span>Biwi · Kutti · Billi · Motu</span>
              <span aria-hidden="true">·</span>
              <span>29 Nov 2025 · 6:00 PM Se Hamesha</span>
            </div>

            {!lockedGiftMode && (
              <button
                type="button"
                onClick={() =>
                  navigateTo(currentPage === 'customize' ? 'home' : 'customize')
                }
                className="cursor-pointer font-medium text-[#E7C48B] hover:underline"
              >
                {currentPage === 'customize'
                  ? 'Wapas Gift Pages Par'
                  : 'Edit & Share Gift Link'}
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
