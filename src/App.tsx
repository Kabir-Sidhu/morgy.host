import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar, type ModalKind } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechStackSection } from './components/TechStackSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DashboardShowcase } from './components/DashboardShowcase';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { QuickstartModal } from './components/QuickstartModal';
import { CookieNotice } from './components/CookieNotice';
import { getLegalDocByPath } from './data/legalDocs';
import { initReferralForwarding, rewriteDashboardLinks } from './utils/referral';

const DEFAULT_TITLE = 'Morgy — Your Bots. Always Online.';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const currentPath = useRef(pathname);

  const navigate = useCallback((target: string) => {
    const [pathPart, hashPart] = target.split('#');
    const nextPath = pathPart || '/';

    if (window.location.pathname !== nextPath || (hashPart && window.location.hash !== `#${hashPart}`)) {
      window.history.pushState({}, '', hashPart ? `${nextPath}#${hashPart}` : nextPath);
    }

    const samePage = nextPath === currentPath.current;
    currentPath.current = nextPath;
    setPathname(nextPath);

    // Glide within a page, but arrive at a new one already in place.
    const behavior: ScrollBehavior = samePage ? 'auto' : 'instant';
    requestAnimationFrame(() => {
      const target = hashPart ? document.getElementById(hashPart) : null;
      if (target) target.scrollIntoView({ behavior });
      else window.scrollTo({ top: 0, behavior });
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      currentPath.current = window.location.pathname;
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeLegalDoc = getLegalDocByPath(pathname);

  useEffect(() => {
    document.title = activeLegalDoc
      ? `${activeLegalDoc.title} — Morgy Host`
      : DEFAULT_TITLE;
  }, [activeLegalDoc]);

  // The sections don't exist yet when the browser first looks for the URL's #hash.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => initReferralForwarding(), []);

  useEffect(() => {
    rewriteDashboardLinks();
  }, [pathname, activeModal]);

  return (
    <>
      <Navbar overHero={!activeLegalDoc} onOpenModal={setActiveModal} onNavigate={navigate} />
      <main>
        {activeLegalDoc ? (
          <LegalPage doc={activeLegalDoc} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <TechStackSection />
            <FeaturesSection />
            <DashboardShowcase />
            <HowItWorksSection />
            <PricingSection />
            <FaqSection onNavigate={navigate} />
            <FinalCtaSection />
          </>
        )}
      </main>
      <Footer
        onOpenModal={setActiveModal}
        onNavigate={navigate}
        onOpenCookiePrefs={() => setCookiePrefsOpen(true)}
      />
      <CookieNotice
        forceOpen={cookiePrefsOpen}
        onClose={() => setCookiePrefsOpen(false)}
        onNavigate={navigate}
      />
      <QuickstartModal isOpen={activeModal === 'docs'} onClose={() => setActiveModal(null)} />
    </>
  );
}

export default App;
