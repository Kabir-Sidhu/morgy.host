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

  const button = 'min-h-11 rounded-full bg-mist px-5 font-semibold transition-colors hover:bg-line';

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed right-4 bottom-24 left-4 z-40 rounded-3xl bg-white p-4 text-[15px] text-ink shadow-[0_12px_40px_-8px_rgb(20_22_27/0.35)] sm:right-auto sm:bottom-4 sm:w-[340px]"
    >
      <p className="px-1">
        We use cookies to improve your experience.{' '}
        <a
          href="/legal/cookies"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/legal/cookies');
          }}
          className="font-medium text-accent hover:underline"
        >
          Read the notice
        </a>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => choose('denied')} className={button}>
          Decline
        </button>
        <button type="button" onClick={() => choose('granted')} className={button}>
          Accept
        </button>
      </div>
    </div>
  );
}
