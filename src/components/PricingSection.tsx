import { PRICING_PLANS, type PricingPlan } from '../data/siteData';

const LARGEST_RAM = Math.max(...PRICING_PLANS.map((p) => p.ramMb));

/** Square whose area is proportional to the plan's memory. */
function MemoryChip({ plan }: { plan: PricingPlan }) {
  const side = Math.sqrt(plan.ramMb / LARGEST_RAM) * 112;
  return (
    <div className="flex items-end gap-3 sm:h-28">
      <span
        aria-hidden="true"
        className={`shrink-0 ${plan.recommended ? 'bg-white' : 'bg-ink'}`}
        style={{ width: side, height: side, borderRadius: side * 0.14 }}
      />
      <span className="leading-tight">
        <span className="block text-xl font-semibold tracking-tight whitespace-nowrap">
          {plan.specs.ram}
        </span>
        <span className={`text-[15px] ${plan.recommended ? 'text-white' : 'text-mute'}`}>memory</span>
      </span>
    </div>
  );
}

function Plan({ plan }: { plan: PricingPlan }) {
  const soft = plan.recommended ? 'text-white' : 'text-mute';
  const rule = plan.recommended ? 'border-white/30' : 'border-line';

  return (
    <li
      className={`row-span-6 grid grid-rows-subgrid gap-0 rounded-[28px] p-6 sm:p-7 ${
        plan.recommended ? 'on-dark bg-accent text-white' : 'bg-white'
      }`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
          {plan.recommended && <span className="text-[15px] font-medium">Recommended</span>}
        </div>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="text-[3.5rem] leading-none font-[650] tracking-[-0.05em]">
            {plan.price}
          </span>
          <span className={soft}>a month</span>
        </p>
      </div>

      <p className={`mt-3 ${soft}`}>{plan.description}</p>

      <div className="mt-6">
        <MemoryChip plan={plan} />
      </div>

      <dl className="mt-6 text-[15px]">
        {[
          ['CPU', plan.specs.cpu],
          ['Storage', plan.specs.storage],
          ['Bandwidth', plan.specs.bandwidth],
        ].map(([label, value]) => (
          <div key={label} className={`flex justify-between gap-3 border-t py-2.5 ${rule}`}>
            <dt className={soft}>{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <a
        href={plan.href}
        className={`pill mt-3 w-full ${
          plan.recommended ? 'bg-white text-ink hover:bg-[#e6e4fc]' : 'bg-ink text-white hover:bg-[#33363f]'
        }`}
      >
        {plan.ctaLabel}
      </a>

      <ul className="mt-6 space-y-2 text-[15px] leading-snug">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </li>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="bg-mist py-20 sm:py-28">
      <div className="shell">
        <h2 className="title max-w-[13em]">One dollar buys the same amount on every paid plan.</h2>
        <p className="lede mt-5 max-w-[36em] text-mute">
          Each dollar gets you 512 MB RAM, 1 GB SSD and 0.2 vCPU for 30 days. Start free while you
          build.
        </p>
        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {PRICING_PLANS.map((plan) => (
            <Plan key={plan.id} plan={plan} />
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-mute">Squares show each plan’s memory to scale.</p>
      </div>
    </section>
  );
}
