import { ArrowRight } from 'lucide-react';
import { PANEL_LINKS } from '../data/siteData';

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#09090b] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/12 blur-[110px]"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
          Ready to Bring Your Bot Online?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400">
          Launch your Discord bot on fast NVMe containers in seconds—with zero server setup and
          24/7 uptime.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={PANEL_LINKS.register}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-400"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
