interface TechItem {
  name: string;
  subtitle: string;
  icon: React.ReactNode;
}

const TECHNOLOGIES: TechItem[] = [
  {
    name: 'Node.js',
    subtitle: 'v12 – v25',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M11.998 1.5a1.5 1.5 0 0 0-.75.201L3.35 6.261A1.5 1.5 0 0 0 2.6 7.56v9.12a1.5 1.5 0 0 0 .75 1.299l7.898 4.56a1.5 1.5 0 0 0 1.5 0l7.898-4.56a1.5 1.5 0 0 0 .75-1.299V7.56a1.5 1.5 0 0 0-.75-1.299L12.748 1.7a1.5 1.5 0 0 0-.75-.2Zm0 2.24 7.05 4.07v8.14l-7.05 4.07-7.05-4.07V7.81l7.05-4.07Z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    subtitle: '3.7 – 3.13',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M11.914 2C7.448 2 7.73 3.938 7.73 3.938l.005 2.008h4.262v.603H6.04S3.2 6.228 3.2 10.67c0 4.442 2.478 4.286 2.478 4.286h1.479v-2.063s-.08-2.478 2.438-2.478h4.197s2.36.038 2.36-2.28V4.264S16.51 2 11.914 2Zm-2.33 1.31a.76.76 0 1 1 0 1.52.76.76 0 0 1 0-1.52Zm2.502 18.69c4.466 0 4.184-1.938 4.184-1.938l-.005-2.008h-4.262v-.603h5.957s2.84.321 2.84-4.12c0-4.443-2.478-4.287-2.478-4.287h-1.479v2.063s.08 2.478-2.438 2.478h-4.197s-2.36-.038-2.36 2.28v3.87S7.49 22 12.086 22Zm2.33-1.31a.76.76 0 1 1 0-1.52.76.76 0 0 1 0 1.52Z" />
      </svg>
    ),
  },
  {
    name: 'Java',
    subtitle: 'JDK 8 – 21',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M8.85 17.56c-.7.26.44.78 1.53.92 1.62.2 3.28.14 4.89-.19.55-.11 1.07-.32 1.56-.61-.58.5-1.34.81-2.16.95-1.7.29-3.44.28-5.14-.04-.55-.1-1.32-.41-.68-1.03Zm-.63-2.31c-.76.28.48.86 1.72 1.01 1.98.24 4.02.16 5.96-.25.56-.12 1.09-.33 1.58-.62-.69.51-1.53.83-2.41.97-2.02.31-4.08.3-6.08-.05-.56-.1-1.43-.43-.77-1.06Zm5.06-5.2c1.27 1.46-.33 2.77-.33 2.77s3.22-1.66 1.74-3.75c-1.38-1.94-2.44-2.9 3.29-6.22 0 0-8.98 2.24-4.7 7.2Zm-1.98-1.35c-.97 1.15.22 2.22.22 2.22s-2.2-1.15-1.32-2.6c.82-1.35 1.88-2.02-1.35-4.33 0 0 3.7 1.92 2.45 4.71Zm7.57 10.66c-2.55 1.65-6.64 1.93-10.35 1.38-1.6-.24-3.17-.77-4.06-1.46-.32-.25.13-.54.63-.42 1.12.27 2.27.43 3.43.49 2.98.15 6.02-.04 8.82-.91.61-.19 1.9-.68 1.53.92Z" />
      </svg>
    ),
  },
  {
    name: 'Bun',
    subtitle: 'Latest / Canary',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4C7.03 4 3 7.36 3 11.5c0 4.69 4.03 8.5 9 8.5s9-3.81 9-8.5C21 7.36 16.97 4 12 4Z" />
        <circle cx="9.25" cy="11.5" r="1" className="fill-current" />
        <circle cx="14.75" cy="11.5" r="1" className="fill-current" />
        <path strokeLinecap="round" d="M10.5 14.5c.45.55 1.05.8 1.5.8s1.05-.25 1.5-.8" />
      </svg>
    ),
  },
  {
    name: 'Deno',
    subtitle: 'TS / JS runtime',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 20.5v-4.2c0-1.4-1.3-2.3-1.3-4.1 0-2.1 1.7-3.7 4-3.7 2.2 0 4.3 1.1 4.3 3.2 0 1.4-1.1 2.3-2.6 2.3h-1.4" />
        <circle cx="12.6" cy="10.8" r="0.8" className="fill-current" />
      </svg>
    ),
  },
  {
    name: 'Nodemon',
    subtitle: 'Hot-reload Node',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 3v6h-6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 9.5 15 12l-5 2.5v-5Z" />
      </svg>
    ),
  },
  {
    name: 'Go',
    subtitle: 'Compiled Go',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" d="M3 9.5h3.5M2 12h4M3.5 14.5h3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 8.5a3.5 3.5 0 1 0 0 7h1v-3h-2" />
        <circle cx="18.25" cy="12" r="3.25" />
      </svg>
    ),
  },
  {
    name: 'Rust',
    subtitle: 'Cargo / Stable',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 15.5v-7h3a2 2 0 0 1 0 4h-3m2.8 0 2.2 3" />
      </svg>
    ),
  },
  {
    name: 'C#',
    subtitle: '.NET 6 / 7 / 8',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 8.2A4.3 4.3 0 1 0 10.5 15.8" />
        <path strokeLinecap="round" d="M15.2 8.5v7M18.8 8.5v7M13.5 10.7h7M13.5 13.3h7" />
      </svg>
    ),
  },
  {
    name: 'Dart',
    subtitle: '3.3 / Stable',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.5 9.5 4.5h7.8l2.2 2.2v7.8l-5 5H7.2L4.5 16.8V9.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.5 14.5 19.5M9.5 4.5l10 10" />
      </svg>
    ),
  },
  {
    name: 'Elixir',
    subtitle: '1.12 – Latest',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-2.5 4.2-6 7.8-6 11.7a6 6 0 0 0 12 0C18 10.8 14.5 7.2 12 3Z" />
        <path strokeLinecap="round" d="M10 15.5a2.5 2.5 0 0 0 2.5 2.2" />
      </svg>
    ),
  },
  {
    name: 'Luvit',
    subtitle: 'Lua I/O runtime',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
        <circle cx="11" cy="13" r="7" />
        <circle cx="13.5" cy="10.5" r="1.5" className="fill-current" />
        <circle cx="19" cy="5" r="1.75" className="fill-current" />
      </svg>
    ),
  },
];

export function TechStackSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#09090b] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-wider text-zinc-500 uppercase">
          12 pre-installed runtimes ready out of the box
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TECHNOLOGIES.map((tech) => (
            <div
              key={tech.name}
              className="group flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-[#111114]/60 px-4 py-4 text-center transition-all hover:border-indigo-500/30 hover:bg-[#111114]"
            >
              <div className="text-zinc-400 transition-colors group-hover:text-indigo-400">
                {tech.icon}
              </div>
              <span className="mt-2.5 text-sm font-medium text-zinc-200">{tech.name}</span>
              <span className="mt-0.5 font-mono text-[11px] text-zinc-500">{tech.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
