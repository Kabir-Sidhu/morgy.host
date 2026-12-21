import {
  Clock,
  Zap,
  ShieldCheck,
  HardDrive,
  RotateCw,
  FolderOpen,
  type LucideIcon,
} from 'lucide-react';

interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    title: '24/7 Hosting',
    description:
      'Keep your Discord bot online on EU NVMe infrastructure hosted in France without managing a VPS yourself.',
    icon: Clock,
  },
  {
    title: 'Instant Deployment',
    description:
      'Provision an isolated container in under 10 seconds with pre-configured Node.js, Python, and Java runtimes ready to go.',
    icon: Zap,
  },
  {
    title: 'DDoS Protection',
    description:
      'Cloudflare DNS and DDoS mitigation help absorb abusive traffic so your panel and services stay reachable.',
    icon: ShieldCheck,
  },
  {
    title: 'NVMe Storage',
    description:
      'Enterprise-grade NVMe SSD arrays deliver ultra-fast package installs, SQLite reads, and near-instant container boots.',
    icon: HardDrive,
  },
  {
    title: 'Automatic Restarts',
    description:
      'Built-in process supervision detects unexpected crashes or OOM exits and brings your bot back online within seconds.',
    icon: RotateCw,
  },
  {
    title: 'Web File Manager',
    description:
      'Upload, edit, and organize your bot files, configs, and archives directly in your browser from dash.morgy.host.',
    icon: FolderOpen,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-b border-white/[0.06] bg-[#09090b] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
            Infrastructure
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Everything your bot needs to stay fast and online
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Engineered around reliability and developer ergonomics—no bloated game-panel clutter.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/[0.07] bg-[#111114]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/30 hover:bg-[#111114]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:border-indigo-400/40 group-hover:bg-indigo-500/15">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-zinc-100">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
