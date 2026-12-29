const FEATURES = [
  {
    title: 'On around the clock.',
    description: 'Your bot runs on SSD servers in France. You never have to manage a VPS.',
  },
  {
    title: 'Live in seconds.',
    description:
      'Every bot gets its own isolated container, with Node.js, Python, Java, Bun, Go, Rust and six more runtimes set up.',
  },
  {
    title: 'Protected from DDoS.',
    description:
      'Network-level mitigation and Cloudflare’s edge absorb abusive traffic, so your bot and dashboard stay reachable.',
  },
  {
    title: 'Fast SSD storage.',
    description: 'Packages install quickly, SQLite reads are snappy and containers start fast.',
  },
  {
    title: 'Always watched.',
    description: 'Process supervision catches crashes and unexpected exits, then brings your bot back automatically.',
  },
  {
    title: 'Files, your way.',
    description:
      'Upload, edit, zip and unzip in the browser or over SFTP. Every plan includes a backup slot.',
  },
];

function CrashGraphic() {
  return (
    <figure className="rise relative mt-12 h-[300px] overflow-hidden rounded-[28px] bg-mist sm:mt-16 sm:h-[380px]">
      <svg
        viewBox="0 0 1000 380"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <g strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M-10 214 60 206 110 218 170 192 230 200 290 176 340 188 400 160V320"
            stroke="var(--color-ink)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M400 320H530"
            stroke="#d6403a"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
      <svg
        viewBox="0 0 1000 380"
        preserveAspectRatio="none"
        className="trace absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M530 320V206L590 194 650 208 710 184 780 196 840 172 910 186 1010 164"
          stroke="var(--color-live)"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="absolute inset-0 text-[15px] sm:text-lg">
        <span className="absolute top-6 left-6 font-semibold sm:top-9 sm:left-9">Running</span>
        <span className="absolute top-6 left-[40%] -translate-x-1/2 text-center font-semibold text-[#b32f2a] sm:top-9">
          Crash
        </span>
        <span className="absolute top-6 left-[53%] font-semibold text-[#157a40] sm:top-9">
          Restarted automatically
        </span>
      </figcaption>
    </figure>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="pb-20 sm:pb-28">
      <div className="shell">
        <h2 className="title max-w-[15em]">If your bot crashes, it restarts itself.</h2>
        <p className="lede mt-5 max-w-[36em] text-mute">
          Built for reliability and for developers, without the clutter of a game panel.
        </p>

        <CrashGraphic />

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">
                {feature.title}
              </h3>
              <p className="mt-2 text-mute">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
