export type NicknameSlug = 'biwi' | 'kutti' | 'billi' | 'motu';

export interface NicknameChapter {
  slug: NicknameSlug;
  name: string;
  subtitle: string;
  tagline: string;
  heartfeltNote: string;
  whenICallYouThis: string;
  sweetLines: string[];
}

export interface MemoryMilestone {
  id: string;
  dateLabel: string;
  title: string;
  caption: string;
}

export interface LoveReason {
  id: string;
  title: string;
  note: string;
}

export interface OpenWhenEnvelope {
  id: string;
  prompt: string;
  message: string;
}

export interface LoveLetter {
  salutation: string;
  body: string;
  closing: string;
  signature: string;
}

export interface SurpriseSettings {
  partnerName: string;
  yourName: string;
  metDateIso: string; // '2025-11-29T18:00'
  celebrationTitle: string;
  heroSubtitle: string;
  revealTimeLabel: string;
}

export type PageId =
  | 'home'
  | 'nicknames'
  | 'story'
  | 'letter'
  | 'customize';

export interface AnniversaryPlanData {
  settings: SurpriseSettings;
  compliments: string[];
  nicknames: NicknameChapter[];
  memories: MemoryMilestone[];
  reasons: LoveReason[];
  openWhen: OpenWhenEnvelope[];
  letter: LoveLetter;
}

export interface ShareableGiftPayload {
  settings: SurpriseSettings;
  compliments: string[];
  nicknames: NicknameChapter[];
  memories: MemoryMilestone[];
  reasons: LoveReason[];
  openWhen: OpenWhenEnvelope[];
  letter: LoveLetter;
}
