import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="shell">
        <h2 className="title max-w-[14em]">From code to online in three steps.</h2>
        <p className="lede mt-5 text-mute">No VPS to configure. No SSH to harden.</p>

        <ol className="mt-12 grid sm:mt-16 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, i) => {
            const last = i === HOW_IT_WORKS_STEPS.length - 1;
            return (
              <li
                key={step.title}
                className="relative pb-10 pl-10 last:pb-0 md:pt-12 md:pr-10 md:pb-0 md:pl-0"
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-0 left-[11px] w-0.5 bg-ink md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto md:top-[11px]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 size-6 rounded-full border-[5px] ${
                    last ? 'border-live bg-live' : 'border-ink bg-white'
                  }`}
                />
                <h3 className="text-[1.625rem] leading-tight font-semibold tracking-[-0.025em]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[24em] text-mute">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
