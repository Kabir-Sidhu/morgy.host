import { useState } from 'react';
import {
  Terminal,
  FolderOpen,
  Sliders,
  Play,
  RotateCcw,
  Square,
  Cpu,
  HardDrive,
  Activity,
  Wifi,
  FileCode2,
  Folder,
  Copy,
  Check,
} from 'lucide-react';

type DashboardTab = 'console' | 'files' | 'controls';

const CONSOLE_LOGS = [
  { time: '14:22:01', level: 'INFO', color: 'text-zinc-400', text: 'Starting container morgy-bot-01 (Node.js v22.14.0)...' },
  { time: '14:22:02', level: 'BUILD', color: 'text-indigo-400', text: 'Verified package-lock.json • 0 vulnerabilities found' },
  { time: '14:22:03', level: 'GATEWAY', color: 'text-indigo-400', text: 'Connecting to wss://gateway.discord.gg/?v=10&encoding=json' },
  { time: '14:22:04', level: 'READY', color: 'text-emerald-400', text: 'Logged in as MorgyHelper#8821 across 318 guilds (1,420ms)' },
  { time: '14:22:18', level: 'CMD', color: 'text-zinc-300', text: '/moderation warn executed in #general (latency: 14ms)' },
  { time: '14:23:05', level: 'HEARTBEAT', color: 'text-zinc-500', text: 'ACK received • WS ping 18ms • Memory 248.2 MB / 2048 MB' },
];

const FILES = [
  { name: 'src/', type: 'dir', size: '—', updated: '2 mins ago' },
  { name: 'commands/', type: 'dir', size: '—', updated: '1 hour ago' },
  { name: 'index.js', type: 'file', size: '4.2 KB', updated: '2 mins ago' },
  { name: 'package.json', type: 'file', size: '1.1 KB', updated: '3 days ago' },
  { name: '.env', type: 'file', size: '0.4 KB', updated: '3 days ago' },
  { name: 'bot.sqlite', type: 'file', size: '18.6 MB', updated: 'Just now' },
];

export function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('console');
  const [copiedIp, setCopiedIp] = useState(false);

  const handleCopyIp = () => {
    navigator.clipboard?.writeText('npm run start -- --shard=auto');
    setCopiedIp(true);
    setTimeout(() => setCopiedIp(false), 1800);
  };

  return (
    <section
      id="dashboard"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#09090b] py-20 sm:py-28"
    >
      {/* Subtle center glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
            Control Panel
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            A clean, fast dashboard built for developers
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Inspect live logs, monitor CPU and memory in real time, manage files, and control your
            bot process from one responsive interface.
          </p>
        </div>

        {/* Large Dashboard Mockup Frame */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/70">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] bg-zinc-950/60 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-zinc-100">
                    morgy-helper-prod
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    Node.js 22
                  </span>
                </div>
                <p className="text-xs text-zinc-500">France • EU Node • Container #84a2f</p>
              </div>
            </div>

            {/* Server Controls */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                <Play className="h-3.5 w-3.5 fill-current" />
                Running
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('console')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.08]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('controls')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/20"
              >
                <Square className="h-3 w-3 fill-current" />
                Stop
              </button>
            </div>
          </div>

          {/* Resource Monitoring Strip */}
          <div className="grid grid-cols-2 gap-px border-b border-white/[0.07] bg-white/[0.06] lg:grid-cols-4">
            <div className="bg-[#111114] p-4 sm:px-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>CPU Usage</span>
                <Cpu className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-lg font-semibold text-zinc-100">14.2%</span>
                <span className="font-mono text-xs text-zinc-500">/ 0.8 vCPU</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-[14%] rounded-full bg-indigo-500" />
              </div>
            </div>

            <div className="bg-[#111114] p-4 sm:px-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Memory (RAM)</span>
                <Activity className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-lg font-semibold text-zinc-100">248 MB</span>
                <span className="font-mono text-xs text-zinc-500">/ 2,048 MB</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-[12%] rounded-full bg-emerald-500" />
              </div>
            </div>

            <div className="bg-[#111114] p-4 sm:px-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>NVMe Storage</span>
                <HardDrive className="h-4 w-4 text-zinc-400" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-lg font-semibold text-zinc-100">412 MB</span>
                <span className="font-mono text-xs text-zinc-500">/ 4 GB</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-[10%] rounded-full bg-zinc-400" />
              </div>
            </div>

            <div className="bg-[#111114] p-4 sm:px-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Network I/O</span>
                <Wifi className="h-4 w-4 text-sky-400" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-lg font-semibold text-zinc-100">18 ms</span>
                <span className="font-mono text-xs text-zinc-500">WS Gateway</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-[28%] rounded-full bg-sky-500" />
              </div>
            </div>
          </div>

          {/* Interactive Panel Tabs */}
          <div className="flex items-center gap-1 border-b border-white/[0.07] bg-zinc-950/40 px-4 pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('console')}
              className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-medium transition-colors ${
                activeTab === 'console'
                  ? 'border-indigo-400 text-zinc-100'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Server Console
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('files')}
              className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-medium transition-colors ${
                activeTab === 'files'
                  ? 'border-indigo-400 text-zinc-100'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              File Manager
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('controls')}
              className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-medium transition-colors ${
                activeTab === 'controls'
                  ? 'border-indigo-400 text-zinc-100'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              Server Controls
            </button>
          </div>

          {/* Tab Content Area */}
          <div className="p-5">
            {activeTab === 'console' && (
              <div className="rounded-xl border border-white/[0.06] bg-[#09090b] p-4 font-mono text-xs leading-6">
                <div className="space-y-1.5 overflow-x-auto">
                  {CONSOLE_LOGS.map((log, i) => (
                    <div key={i} className="flex min-w-[540px] items-start gap-3">
                      <span className="shrink-0 text-zinc-600">[{log.time}]</span>
                      <span className={`w-20 shrink-0 font-semibold ${log.color}`}>
                        {log.level}
                      </span>
                      <span className="text-zinc-300">{log.text}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3 text-zinc-500">
                  <span className="text-indigo-400">&gt;</span>
                  <span>Type a console command or view live stdout...</span>
                </div>
              </div>
            )}

            {activeTab === 'files' && (
              <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#09090b]">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 text-xs text-zinc-400">
                  <span className="font-mono">/home/container</span>
                  <span>6 items</span>
                </div>
                <div className="divide-y divide-white/[0.05]">
                  {FILES.map((file) => (
                    <div
                      key={file.name}
                      className="flex items-center justify-between px-4 py-2.5 text-xs transition-colors hover:bg-white/[0.02]"
                    >
                      <div className="flex items-center gap-2.5">
                        {file.type === 'dir' ? (
                          <Folder className="h-4 w-4 text-indigo-400" />
                        ) : (
                          <FileCode2 className="h-4 w-4 text-zinc-400" />
                        )}
                        <span className="font-mono text-zinc-200">{file.name}</span>
                      </div>
                      <div className="flex items-center gap-6 text-zinc-500">
                        <span className="font-mono">{file.size}</span>
                        <span className="hidden w-24 text-right sm:inline">{file.updated}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'controls' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.06] bg-[#09090b] p-4">
                  <p className="text-xs font-medium text-zinc-400">Startup Command</p>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-zinc-900/70 px-3 py-2">
                    <span className="truncate font-mono text-xs text-zinc-200">
                      npm run start -- --shard=auto
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyIp}
                      aria-label="Copy startup command"
                      className="shrink-0 text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      {copiedIp ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">
                    Automatically restarts on non-zero exit codes.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#09090b] p-4">
                  <p className="text-xs font-medium text-zinc-400">Node Region</p>
                  <p className="mt-2 rounded-lg border border-white/[0.06] bg-zinc-900/70 px-3 py-2 font-mono text-xs text-zinc-200">
                    France • EU (NVMe)
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">
                    Upload and manage your files directly through the web file manager.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
