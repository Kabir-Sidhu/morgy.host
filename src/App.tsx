import { useCallback, useEffect, useState } from 'react';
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
import { Modal } from './components/Modal';
import { CookieNotice } from './components/CookieNotice';
import { getLegalDocByPath } from './data/legalDocs';
import { initReferralForwarding, rewriteDashboardLinks } from './utils/referral';

const DEFAULT_TITLE = 'Morgy — Your Bots. Always Online.';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const navigate = useCallback((target: string) => {
    const [pathPart, hashPart] = target.split('#');
    const nextPath = pathPart || '/';

    if (window.location.pathname !== nextPath || (hashPart && window.location.hash !== `#${hashPart}`)) {
      window.history.pushState({}, '', hashPart ? `${nextPath}#${hashPart}` : nextPath);
    }

    setPathname(nextPath);

    if (hashPart) {
      requestAnimationFrame(() => {
        document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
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

  useEffect(() => initReferralForwarding(), []);

  useEffect(() => {
    rewriteDashboardLinks();
  }, [pathname, activeModal]);

  const closeModal = () => setActiveModal(null);

  const renderModalContent = () => {
    if (activeModal !== 'docs') return null;

    return (
      <Modal
        isOpen
        onClose={closeModal}
        title="Quickstart Documentation"
        subtitle="Prepare your Discord bot for 24/7 container deployment"
      >
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-zinc-100">1. Entry File &amp; Dependencies</h4>
            <p className="mt-1 text-zinc-400">
              Include a{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                package.json
              </code>{' '}
              (Node.js),{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                requirements.txt
              </code>{' '}
              (Python), or a compiled{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                .jar
              </code>{' '}
              (Java) in your project root, uploaded via the web file manager or SFTP.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-zinc-100">2. Environment Variables</h4>
            <p className="mt-1 text-zinc-400">
              Never commit your Discord bot token to Git. Store{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                DISCORD_TOKEN
              </code>{' '}
              in your container&apos;s{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                .env
              </code>{' '}
              file.
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#09090b] p-3 font-mono text-xs text-zinc-300">
            <div className="text-zinc-500"># Example Node.js start script</div>
            <div>&quot;scripts&quot;: &#123; &quot;start&quot;: &quot;node dist/index.js&quot; &#125;</div>
          </div>
        </div>
      </Modal>
    );
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar onOpenModal={setActiveModal} onNavigate={navigate} />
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
            <FaqSection />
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
      {renderModalContent()}
    </div>
  );
}

export default App;
