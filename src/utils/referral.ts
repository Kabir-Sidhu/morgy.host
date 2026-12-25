export const STORAGE_KEY = 'morgy_ref_v1';
export const TTL_MS = 30 * 86_400_000;
const CODE_RE = /^[A-Za-z0-9_-]{3,24}$/;
const TARGET_HOST = 'dash.morgy.host';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

interface StoredReferral {
  code: string;
  expiresAt: number;
}

export function parseReferralCodeFromSearch(search: string): string | null {
  try {
    const raw = new URLSearchParams(search).get('ref');
    if (!raw) return null;
    const trimmed = raw.trim();
    return CODE_RE.test(trimmed) ? trimmed.toLowerCase() : null;
  } catch {
    return null;
  }
}

export function saveReferralCode(
  storage: StorageLike | null,
  rawCode: string,
  nowMs: number = Date.now(),
): string | null {
  const trimmed = rawCode.trim();
  if (!CODE_RE.test(trimmed) || !storage) return null;
  const code = trimmed.toLowerCase();
  const record: StoredReferral = { code, expiresAt: nowMs + TTL_MS };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(record));
    return code;
  } catch {
    return null;
  }
}

export function readStoredReferralCode(
  storage: StorageLike | null,
  nowMs: number = Date.now(),
): string | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof (parsed as StoredReferral).code !== 'string' ||
      typeof (parsed as StoredReferral).expiresAt !== 'number'
    ) {
      storage.removeItem(STORAGE_KEY);
      return null;
    }
    const { code, expiresAt } = parsed as StoredReferral;
    if (!CODE_RE.test(code) || expiresAt <= nowMs) {
      storage.removeItem(STORAGE_KEY);
      return null;
    }
    return code.toLowerCase();
  } catch {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore blocked storage.
    }
    return null;
  }
}

export function appendReferralToUrl(href: string, code: string): string | null {
  if (!CODE_RE.test(code)) return null;
  try {
    const url = new URL(href, 'https://morgy.host');
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.hostname.toLowerCase() !== TARGET_HOST) return null;
    if (url.searchParams.has('ref')) return null;
    url.searchParams.set('ref', code.toLowerCase());
    return url.toString();
  } catch {
    return null;
  }
}

function getSafeLocalStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function rewriteDashboardLinks(
  root: ParentNode = document,
  storage: StorageLike | null = getSafeLocalStorage(),
  nowMs: number = Date.now(),
): number {
  const code = readStoredReferralCode(storage, nowMs);
  if (!code) return 0;

  let rewritten = 0;
  const anchors = root.querySelectorAll<HTMLAnchorElement>('a[href]');
  for (const anchor of anchors) {
    const rawHref = anchor.getAttribute('href');
    if (!rawHref) continue;
    const nextHref = appendReferralToUrl(rawHref, code);
    if (nextHref) {
      anchor.setAttribute('href', nextHref);
      rewritten++;
    }
  }
  return rewritten;
}

export function initReferralForwarding(): () => void {
  const storage = getSafeLocalStorage();
  const fromQuery = parseReferralCodeFromSearch(window.location.search);
  if (fromQuery) {
    saveReferralCode(storage, fromQuery);
  }

  rewriteDashboardLinks(document, storage);

  const handleLinkEvent = (event: MouseEvent) => {
    const target = event.target as Element | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const code = readStoredReferralCode(storage);
    if (!code) return;
    const rawHref = anchor.getAttribute('href');
    if (!rawHref) return;
    const nextHref = appendReferralToUrl(rawHref, code);
    if (nextHref) {
      anchor.setAttribute('href', nextHref);
    }
  };

  document.addEventListener('click', handleLinkEvent, true);
  document.addEventListener('auxclick', handleLinkEvent, true);

  return () => {
    document.removeEventListener('click', handleLinkEvent, true);
    document.removeEventListener('auxclick', handleLinkEvent, true);
  };
}
