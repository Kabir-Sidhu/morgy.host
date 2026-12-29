import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DISCORD_URL, PANEL_LINKS } from '../data/siteData';

export type ModalKind = 'docs' | null;

interface NavbarProps {
  /** True when the bar sits over the hero sky and should start transparent. */
  overHero: boolean;
  onOpenModal: (kind: ModalKind) => void;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Dashboard', href: '/#dashboard' },
  { label: 'Pricing', href: '/#pricing' },
];

export function Navbar({ overHero, onOpenModal, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    e.preventDefault();
    onNavigate(href);
  };

  const openDocs = () => {
    setMenuOpen(false);
    onOpenModal('docs');
  };

  const clear = overHero && !scrolled && !menuOpen;
  const link = 'text-[15px] font-medium transition-opacity hover:opacity-65';
  const menuLink = 'block w-full border-b border-line py-4 text-left text-2xl font-semibold tracking-tight';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        clear
          ? 'on-dark text-white'
          : `text-ink backdrop-blur-xl backdrop-saturate-150 ${menuOpen ? 'bg-white' : 'bg-white/92'}`
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a
          href="/#home"
          onClick={(e) => handleAnchor(e, '/#home')}
          className="text-xl font-bold tracking-[-0.03em]"
        >
          Morgy.host
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className={link}
            >
              {item.label}
            </a>
          ))}
          <button type="button" onClick={openDocs} className={link}>
            Docs
          </button>
          <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={link}>
            Discord
          </a>
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <a href={PANEL_LINKS.login} className={link}>
            Log in
          </a>
          <a
            href={PANEL_LINKS.register}
            className={`pill min-h-10! px-5! text-[15px]! ${
              clear ? 'bg-white text-ink hover:bg-[#e6e8f0]' : 'bg-accent text-white hover:bg-accent-deep'
            }`}
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-2.5 grid size-11 place-items-center md:hidden"
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div id="mobile-menu" className="fold md:hidden" data-open={menuOpen}>
        <div>
          <nav aria-label="Mobile" className="shell max-h-[calc(100dvh-64px)] overflow-y-auto pb-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className={menuLink}
              >
                {item.label}
              </a>
            ))}
            <button type="button" onClick={openDocs} className={menuLink}>
              Docs
            </button>
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={menuLink}>
              Discord
            </a>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a href={PANEL_LINKS.login} className="pill bg-mist hover:bg-line">
                Log in
              </a>
              <a
                href={PANEL_LINKS.register}
                className="pill bg-accent text-white hover:bg-accent-deep"
              >
                Get started
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
