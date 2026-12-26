import { useEffect, useState } from 'react';
import { applyConsentChoice, getSavedConsent, type ConsentState } from '../utils/consent';

interface CookieNoticeProps {
  forceOpen?: boolean;
  onClose?: () => void;
  onNavigate: (path: string) => void;
}

export function CookieNotice({ forceOpen = false, onClose, onNavigate }: CookieNoticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }
    setVisible(getSavedConsent() === null);
  }, [forceOpen]);

  if (!visible) return null;

  const choose = (choice: ConsentState) => {
    applyConsentChoice(choice);
    setVisible(false);
    onClose?.();
  };

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border border-white/10 bg-[#111114]/95 px-3.5 py-2.5 text-xs text-zinc-400 shadow-lg shadow-black/40 backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="leading-snug">
          We use cookies to improve your experience.{' '}
          <a
            href="/legal/cookies"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/legal/cookies');
            }}
            className="text-zinc-300 underline decoration-zinc-600 underline-offset-2 transition-colors hover:text-zinc-100"
          >
            Notice
          </a>
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-zinc-100"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="rounded-lg bg-indigo-500 px-2.5 py-1 font-medium text-white transition-colors hover:bg-indigo-400"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
