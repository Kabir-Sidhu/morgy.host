import { ArrowRight, CheckCircle2, Cpu, HardDrive, Activity } from 'lucide-react';
import { PANEL_LINKS } from '../data/siteData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-grid-subtle pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle radial background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>EU infrastructure operational • Hosted in France</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Your Bots.{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-zinc-100 bg-clip-text text-transparent">
                Always Online.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Affordable, reliable 24/7 Discord bot hosting built for developers. Deploy Node.js,
              Python, Java, Bun, Go, and Rust bots on EU NVMe infrastructure.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PANEL_LINKS.register}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                Explore Plans
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Free tier available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Stripe billing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                DDoS protected
              </span>
            </div>
          </div>

          {/* Right Column: Compact Dashboard Preview */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-white/10 bg-[#111114]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-sm sm:p-5">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400">morgy-prod-bot • eu-fr</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online
                </span>
              </div>

              {/* Mini Resource Gauges */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/[0.06] bg-zinc-950/70 p-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>CPU</span>
                    <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold text-zinc-100">12.4%</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-[18%] rounded-full bg-indigo-500" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-zinc-950/70 p-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Memory</span>
                    <Activity className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold text-zinc-100">348 MB</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-[34%] rounded-full bg-emerald-500" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-zinc-950/70 p-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>NVMe Disk</span>
                    <HardDrive className="h-3.5 w-3.5 text-zinc-400" />
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold text-zinc-100">1.4 GB</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-[22%] rounded-full bg-zinc-400" />
                  </div>
                </div>
              </div>

              {/* Mini Terminal Output */}
              <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#09090b] p-3.5 font-mono text-xs leading-6 text-zinc-300">
                <div className="text-zinc-500">$ node dist/index.js</div>
                <div>
                  <span className="text-indigo-400">[gateway]</span> Connected to Discord WSS (shard #0)
                </div>
                <div>
                  <span className="text-emerald-400">[ready]</span> Logged in as MorgyBot#4092 (142 guilds)
                </div>
                <div>
                  <span className="text-zinc-500">[monitor]</span> Ping: 19ms • Uptime: 24d 14h 09m
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
