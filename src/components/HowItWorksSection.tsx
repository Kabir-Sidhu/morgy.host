import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-white/[0.06] bg-[#09090b] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
            Workflow
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            From code to online in three steps
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            No complex VPS configuration or SSH hardening required.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-white/[0.07] bg-[#111114]/70 p-6 transition-colors hover:border-white/15"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 font-mono text-xs font-semibold text-indigo-400">
                {step.number}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-zinc-100">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
