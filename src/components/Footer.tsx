import type { MouseEvent, ReactNode } from 'react';
import { NAV_LEGAL_DOCS } from '../data/legalDocs';
import { DISCORD_URL, SUPPORT_EMAIL } from '../data/siteData';
import type { ModalKind } from './Navbar';
import { TrustpilotWidget } from './TrustpilotWidget';

interface FooterProps {
  onOpenModal: (kind: ModalKind) => void;
  onNavigate: (path: string) => void;
  onOpenCookiePrefs: () => void;
}

const LINK = 'inline-block py-1.5 text-left text-mute transition-colors hover:text-ink';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-2">{children}</ul>
    </div>
  );
}

export function Footer({ onOpenModal, onNavigate, onOpenCookiePrefs }: FooterProps) {
  const internal = (label: string, path: string) => (
    <li key={path}>
      <a
        href={path}
        onClick={(e: MouseEvent) => {
          e.preventDefault();
          onNavigate(path);
        }}
        className={LINK}
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="bg-mist pt-14 pb-28 text-[15px]">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#home');
              }}
              className="text-xl font-bold tracking-[-0.03em]"
            >
              Morgy.host
            </a>
            <p className="mt-2 max-w-[26em] text-mute">
              Discord bot hosting for developers, with SSD storage, DDoS protection and predictable
              pricing.
            </p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-3 inline-block py-1 font-semibold text-accent hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </div>

          <Column title="Product">
            {internal('Home', '/#home')}
            {internal('Features', '/#features')}
            {internal('Dashboard', '/#dashboard')}
            {internal('Pricing', '/#pricing')}
          </Column>

          <Column title="Help">
            <li>
              <button type="button" onClick={() => onOpenModal('docs')} className={LINK}>
                Docs
              </button>
            </li>
            {internal('FAQ', '/#faq')}
            <li>
              <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={LINK}>
                Discord community
              </a>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>
                Contact support
              </a>
            </li>
          </Column>

          <Column title="Legal">
            {NAV_LEGAL_DOCS.map((doc) => internal(doc.shortTitle, doc.path))}
            <li>
              <button type="button" onClick={onOpenCookiePrefs} className={LINK}>
                Cookie preferences
              </button>
            </li>
          </Column>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-line pt-6">
          <p className="text-mute">
            &copy; {new Date().getFullYear()} Morgy Host. All rights reserved. Built for Discord bot
            developers.
          </p>
          <div className="w-[260px]">
            <TrustpilotWidget />
          </div>
        </div>
      </div>
    </footer>
  );
}
