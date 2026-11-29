import {AnniversaryPlanData, ShareableGiftPayload} from '../types/anniversary';

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function buildShareableGiftUrl(plan: AnniversaryPlanData): string {
  const payload: ShareableGiftPayload = {
    settings: plan.settings,
    compliments: plan.compliments,
    nicknames: plan.nicknames,
    memories: plan.memories,
    reasons: plan.reasons,
    openWhen: plan.openWhen,
    letter: plan.letter,
  };

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  const encoded = bytesToBase64Url(bytes);
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}?gift=${encoded}`;
}

export function parseShareableGiftFromUrl(): ShareableGiftPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryGift = params.get('gift');
    const hash = window.location.hash;
    const hashGift = hash.startsWith('#gift=')
      ? hash.slice('#gift='.length)
      : null;
    const encoded = queryGift || hashGift;
    if (!encoded) return null;

    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as ShareableGiftPayload;
    if (!parsed || !parsed.settings || !parsed.letter) return null;
    return parsed;
  } catch {
    return null;
  }
}
