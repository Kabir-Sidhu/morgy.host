import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data/siteData';

export function PricingSection() {
  return (
    <section id="pricing" className="border-b border-white/[0.06] bg-[#09090b] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Simple, predictable hosting plans
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Start free while you build. Paid plans scale linearly at 512 MB RAM, 1 GB NVMe, and
            0.2 vCPU per dollar.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-200 ${
                plan.recommended
                  ? 'border-indigo-500/50 bg-[#111114] shadow-[0_0_40px_-15px_rgba(99,102,241,0.35)]'
                  : 'border-white/[0.08] bg-[#111114]/70 hover:border-white/15'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 right-6 rounded-full border border-indigo-400/40 bg-indigo-500 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="text-lg font-semibold text-zinc-100">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-zinc-50">
                    {plan.price}
                  </span>
                  <span className="text-sm text-zinc-400">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{plan.description}</p>
              </div>

              {/* Resource Allocation Specs */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 rounded-xl border border-white/[0.06] bg-zinc-950/60 p-3.5 text-xs">
                <div>
                  <span className="text-zinc-500">Memory</span>
                  <p className="mt-0.5 font-mono font-medium text-zinc-200">{plan.specs.ram}</p>
                </div>
                <div>
                  <span className="text-zinc-500">CPU</span>
                  <p className="mt-0.5 font-mono font-medium text-zinc-200">{plan.specs.cpu}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Storage</span>
                  <p className="mt-0.5 font-mono font-medium text-zinc-200">{plan.specs.storage}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Bandwidth</span>
                  <p className="mt-0.5 font-mono font-medium text-zinc-200">
                    {plan.specs.bandwidth}
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-zinc-300">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`mt-8 block w-full rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-all ${plan.recommended
                  ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-400'
                  : 'border border-white/10 bg-white/[0.04] text-zinc-100 hover:border-white/20 hover:bg-white/[0.08]'
                  }`}
              >
                {plan.ctaLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
