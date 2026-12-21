interface TechItem {
  name: string;
  subtitle: string;
  icon: React.ReactNode;
}

const TECHNOLOGIES: TechItem[] = [
  {
    name: 'Discord',
    subtitle: 'discord.js / py',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    subtitle: 'v18 / v20 / v22',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M11.998 1.5a1.5 1.5 0 0 0-.75.201L3.35 6.261A1.5 1.5 0 0 0 2.6 7.56v9.12a1.5 1.5 0 0 0 .75 1.299l7.898 4.56a1.5 1.5 0 0 0 1.5 0l7.898-4.56a1.5 1.5 0 0 0 .75-1.299V7.56a1.5 1.5 0 0 0-.75-1.299L12.748 1.7a1.5 1.5 0 0 0-.75-.2Zm0 2.24 7.05 4.07v8.14l-7.05 4.07-7.05-4.07V7.81l7.05-4.07Z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    subtitle: '3.10 – 3.13',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M11.914 2C7.448 2 7.73 3.938 7.73 3.938l.005 2.008h4.262v.603H6.04S3.2 6.228 3.2 10.67c0 4.442 2.478 4.286 2.478 4.286h1.479v-2.063s-.08-2.478 2.438-2.478h4.197s2.36.038 2.36-2.28V4.264S16.51 2 11.914 2Zm-2.33 1.31a.76.76 0 1 1 0 1.52.76.76 0 0 1 0-1.52Zm2.502 18.69c4.466 0 4.184-1.938 4.184-1.938l-.005-2.008h-4.262v-.603h5.957s2.84.321 2.84-4.12c0-4.443-2.478-4.287-2.478-4.287h-1.479v2.063s.08 2.478-2.438 2.478h-4.197s-2.36-.038-2.36 2.28v3.87S7.49 22 12.086 22Zm2.33-1.31a.76.76 0 1 1 0-1.52.76.76 0 0 1 0 1.52Z" />
      </svg>
    ),
  },
  {
    name: 'Java',
    subtitle: 'JDK 17 / 21',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M8.85 17.56c-.7.26.44.78 1.53.92 1.62.2 3.28.14 4.89-.19.55-.11 1.07-.32 1.56-.61-.58.5-1.34.81-2.16.95-1.7.29-3.44.28-5.14-.04-.55-.1-1.32-.41-.68-1.03Zm-.63-2.31c-.76.28.48.86 1.72 1.01 1.98.24 4.02.16 5.96-.25.56-.12 1.09-.33 1.58-.62-.69.51-1.53.83-2.41.97-2.02.31-4.08.3-6.08-.05-.56-.1-1.43-.43-.77-1.06Zm5.06-5.2c1.27 1.46-.33 2.77-.33 2.77s3.22-1.66 1.74-3.75c-1.38-1.94-2.44-2.9 3.29-6.22 0 0-8.98 2.24-4.7 7.2Zm-1.98-1.35c-.97 1.15.22 2.22.22 2.22s-2.2-1.15-1.32-2.6c.82-1.35 1.88-2.02-1.35-4.33 0 0 3.7 1.92 2.45 4.71Zm7.57 10.66c-2.55 1.65-6.64 1.93-10.35 1.38-1.6-.24-3.17-.77-4.06-1.46-.32-.25.13-.54.63-.42 1.12.27 2.27.43 3.43.49 2.98.15 6.02-.04 8.82-.91.61-.19 1.9-.68 1.53.92Z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    subtitle: 'ts-node / tsx',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M3 3h18v18H3V3zm10.71 14.86c.5.98 1.51 1.73 3.09 1.73 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.8zM10.5 11.7H13v-1.5H6.5v1.5H9v7.7h1.5v-7.7z" />
      </svg>
    ),
  },
  {
    name: 'Go & Rust',
    subtitle: 'Compiled binaries',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 2l2-10" />
      </svg>
    ),
  },
];

export function TechStackSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#09090b] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-wider text-zinc-500 uppercase">
          Built for every modern Discord bot runtime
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
