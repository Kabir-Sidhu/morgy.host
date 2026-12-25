import { useState } from 'react';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { PANEL_LINKS } from '../data/siteData';

export type ModalKind = 'docs' | null;

interface NavbarProps {
  onOpenModal: (kind: ModalKind) => void;
  onNavigate?: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
];

export function Navbar({ onOpenModal, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && window.location.pathname !== '/') {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/#home"
          onClick={(e) => handleAnchor(e, '/#home')}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-400 transition-colors group-hover:border-indigo-400/50 group-hover:bg-indigo-500/20">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="text-base font-semibold tracking-tight text-zinc-100">
            Morgy<span className="text-indigo-400">.host</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenModal('docs')}
            className="text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Documentation
          </button>
          <a
            href="https://discord.gg/62C8nQWu62"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Discord
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PANEL_LINKS.login}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
          >
            Login
          </a>
          <a
            href={PANEL_LINKS.register}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-400"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 transition-colors hover:bg-white/5 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#09090b] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleAnchor(e, item.href);
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-zinc-100"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('docs');
              }}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-zinc-100"
            >
              Documentation
            </button>
            <a
              href="https://discord.gg/62C8nQWu62"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-zinc-100"
            >
              <span>Discord</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.07] pt-4">
            <a
              href={PANEL_LINKS.login}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-lg border border-white/10 px-4 py-2 text-center text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5"
            >
              Login
            </a>
            <a
              href={PANEL_LINKS.register}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-lg bg-indigo-500 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-indigo-400"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
