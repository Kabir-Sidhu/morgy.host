import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Trustpilot?: {
      loadFromElement: (element: HTMLElement, forceReload?: boolean) => void;
    };
  }
}

export function TrustpilotWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const initWidget = () => {
      if (window.Trustpilot && el && !el.querySelector('iframe')) {
        window.Trustpilot.loadFromElement(el, true);
      }
    };

    if (window.Trustpilot) {
      initWidget();
      return;
    }

    const script = document.querySelector<HTMLScriptElement>(
      'script[src*="tp.widget.bootstrap.min.js"]',
    );
    if (script) {
      script.addEventListener('load', initWidget);
      return () => script.removeEventListener('load', initWidget);
    }
  }, []);

  return (
    <div
      ref={ref}
      className="trustpilot-widget"
      data-locale="en-US"
      data-template-id="56278e9abfbbba0bdcd568bc"
      data-businessunit-id="6b2fcfd046fbc1aa00a19d33"
      data-style-height="52px"
      data-style-width="100%"
      data-theme="dark"
    >
      <a
        href="https://www.trustpilot.com/review/morgy.host"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-zinc-400 transition-colors hover:text-zinc-200"
      >
        Review us on Trustpilot
      </a>
    </div>
  );
}
