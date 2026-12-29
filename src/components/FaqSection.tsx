import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="title lg:sticky lg:top-28 lg:self-start">Questions, answered.</h2>

        <div className="border-b border-line">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.question} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-xl font-semibold tracking-[-0.02em]"
                  >
                    {item.question}
                    <Plus
                      aria-hidden="true"
                      className={`size-6 shrink-0 transition-transform duration-400 ease-soft ${open ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="fold"
                  data-open={open}
                >
                  <div>
                    <p className="max-w-[40em] pr-10 text-mute">{item.answer}</p>
                    {item.links && (
                      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                        {item.links.map((link) => {
                          const internal = link.href.startsWith('/');
                          const external = link.href.startsWith('http');
                          return (
                            <a
                              key={link.href}
                              href={link.href}
                              {...(external && { target: '_blank', rel: 'noreferrer' })}
                              onClick={(e) => {
                                if (!internal) return;
                                e.preventDefault();
                                onNavigate(link.href);
                              }}
                              className="rounded font-semibold text-accent -outline-offset-2 hover:underline"
                            >
                              {link.label}
                            </a>
                          );
                        })}
                      </p>
                    )}
                    <div className="h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
