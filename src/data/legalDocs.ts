import termsContent from '../../legal/terms-of-use.md?raw';
import privacyContent from '../../legal/privacy-policy-gdpr.md?raw';
import cookiesContent from '../../legal/cookie-notice.md?raw';
import aupContent from '../../legal/acceptable-use-policy.md?raw';
import refundsContent from '../../legal/refund-policy.md?raw';
import abuseContent from '../../legal/abuse-dmca-dsa.md?raw';
import dpaContent from '../../legal/dpa-global.md?raw';
import mellowtelContent from '../../legal/mellowtel-disclosure.md?raw';

export interface LegalDoc {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  content: string;
  listed?: boolean;
}

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: 'terms',
    path: '/legal/terms',
    title: 'Terms of Service',
    shortTitle: 'Terms of Service',
    content: termsContent,
  },
  {
    slug: 'privacy',
    path: '/legal/privacy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    content: privacyContent,
  },
  {
    slug: 'cookies',
    path: '/legal/cookies',
    title: 'Cookie & Tracking Notice',
    shortTitle: 'Cookie Notice',
    content: cookiesContent,
  },
  {
    slug: 'aup',
    path: '/legal/aup',
    title: 'Acceptable Use Policy',
    shortTitle: 'Acceptable Use',
    content: aupContent,
  },
  {
    slug: 'refunds',
    path: '/legal/refunds',
    title: 'Refund & Billing Policy',
    shortTitle: 'Refund Policy',
    content: refundsContent,
  },
  {
    slug: 'abuse',
    path: '/legal/abuse',
    title: 'Abuse, DMCA & EU DSA Policy',
    shortTitle: 'Abuse / DMCA / DSA',
    content: abuseContent,
  },
  {
    slug: 'dpa',
    path: '/legal/dpa',
    title: 'Data Processing Addendum',
    shortTitle: 'DPA (Global)',
    content: dpaContent,
  },
  {
    slug: 'mellowtel',
    path: '/legal/mellowtel',
    title: 'MellowTel & Monetization Disclosure',
    shortTitle: 'MellowTel & Ads',
    content: mellowtelContent,
    listed: false,
  },
];

export const NAV_LEGAL_DOCS: LegalDoc[] = LEGAL_DOCS.filter((doc) => doc.listed !== false);

export function getLegalDocByPath(pathname: string): LegalDoc | undefined {
  const normalized = pathname.replace(/\/+$/, '');
  return LEGAL_DOCS.find((doc) => doc.path === normalized);
}
