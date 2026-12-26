import { Terminal, ArrowUpRight } from 'lucide-react';
import { NAV_LEGAL_DOCS } from '../data/legalDocs';
import type { ModalKind } from './Navbar';
import { TrustpilotWidget } from './TrustpilotWidget';

interface FooterProps {
  onOpenModal: (kind: ModalKind) => void;
  onNavigate: (path: string) => void;
  onOpenCookiePrefs: () => void;
}

export function Footer({ onOpenModal, onNavigate, onOpenCookiePrefs }: FooterProps) {
  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#09090b] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="/#home"
              onClick={(e) => handleInternalLink(e, '/#home')}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="text-base font-semibold tracking-tight text-zinc-100">
                Morgy<span className="text-indigo-400">.host</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Developer-focused Discord bot hosting with NVMe storage, DDoS protection, and
              predictable pricing.
            </p>
            <a
              href="mailto:support@morgy.host"
              className="mt-3 inline-block font-mono text-xs text-zinc-500 transition-colors hover:text-indigo-400"
            >
              support@morgy.host
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="/#home"
                  onClick={(e) => handleInternalLink(e, '/#home')}
                  className="transition-colors hover:text-zinc-100"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#features"
                  onClick={(e) => handleInternalLink(e, '/#features')}
                  className="transition-colors hover:text-zinc-100"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="/#dashboard"
                  onClick={(e) => handleInternalLink(e, '/#dashboard')}
                  className="transition-colors hover:text-zinc-100"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="/#pricing"
                  onClick={(e) => handleInternalLink(e, '/#pricing')}
                  className="transition-colors hover:text-zinc-100"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Support */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Resources &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('docs')}
                  className="transition-colors hover:text-zinc-100"
                >
                  Documentation
                </button>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleInternalLink(e, '/#faq')}
                  className="transition-colors hover:text-zinc-100"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://discord.gg/62C8nQWu62"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
                >
                  Discord Community
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@morgy.host"
                  className="transition-colors hover:text-zinc-100"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Legal
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-zinc-400">
              {NAV_LEGAL_DOCS.map((doc) => (
                <li key={doc.slug}>
                  <a
                    href={doc.path}
                    onClick={(e) => handleInternalLink(e, doc.path)}
                    className="transition-colors hover:text-zinc-100"
                  >
                    {doc.shortTitle}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCookiePrefs}
                  className="transition-colors hover:text-zinc-100"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="w-full max-w-xs">
            <TrustpilotWidget />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Morgy Host. All rights reserved.</p>
          <p>Built for Discord bot developers.</p>
        </div>
      </div>
    </footer>
  );
}
