import { useEffect, useRef, useState } from 'react';
import { Check, Copy, File, Folder, Play, RotateCw, Square } from 'lucide-react';

type Tab = 'console' | 'files' | 'controls';
type Status = 'running' | 'starting' | 'stopped';

interface Log {
  time: string;
  level: string;
  text: string;
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'console', label: 'Console' },
  { id: 'files', label: 'Files' },
  { id: 'controls', label: 'Startup' },
];

const INITIAL_LOGS: Log[] = [
  { time: '14:22:01', level: 'INFO', text: 'Starting container morgy-bot-01 (Node.js v22.14.0)' },
  { time: '14:22:02', level: 'BUILD', text: 'Verified package-lock.json, 0 vulnerabilities found' },
  { time: '14:22:03', level: 'GATEWAY', text: 'Connecting to wss://gateway.discord.gg/?v=10&encoding=json' },
  { time: '14:22:04', level: 'READY', text: 'Logged in as MorgyHelper#8821 across 318 guilds (1,420 ms)' },
  { time: '14:22:18', level: 'CMD', text: '/moderation warn executed in #general (latency 14 ms)' },
  { time: '14:23:05', level: 'HEARTBEAT', text: 'ACK received, ping 18 ms, memory 248.2 MB / 2048 MB' },
];

const FILES = [
  { name: 'src/', dir: true, size: '', updated: '2 mins ago' },
  { name: 'commands/', dir: true, size: '', updated: '1 hour ago' },
  { name: 'index.js', dir: false, size: '4.2 KB', updated: '2 mins ago' },
  { name: 'package.json', dir: false, size: '1.1 KB', updated: '3 days ago' },
  { name: '.env', dir: false, size: '0.4 KB', updated: '3 days ago' },
  { name: 'bot.sqlite', dir: false, size: '18.6 MB', updated: 'Just now' },
];

const STARTUP_COMMAND = 'npm run start -- --shard=auto';
const START_DELAY_MS = 1400;
const DEMO_CLOCK_START = 14 * 3600 + 23 * 60 + 5;

const STATUS: Record<Status, { label: string; dot: string }> = {
  running: { label: 'Running', dot: 'bg-[#3ddc84]' },
  starting: { label: 'Starting', dot: 'bg-[#f5c04a]' },
  stopped: { label: 'Stopped', dot: 'bg-[#8b909b]' },
};

const formatClock = (s: number) =>
  [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');

function Meter({ label, value, limit, percent }: { label: string; value: string; limit: string; percent?: number }) {
  return (
    <div className="px-5 py-4 sm:px-6">
      <p className="text-sm text-[#a5a9b3]">{label}</p>
      <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
      <p className="text-sm text-[#a5a9b3]">{limit}</p>
      {percent !== undefined && (
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full origin-left rounded-full bg-white transition-transform duration-700 ease-soft"
            style={{ transform: `scaleX(${percent / 100})` }}
          />
        </div>
      )}
    </div>
  );
}

export function DashboardShowcase() {
  const [tab, setTab] = useState<Tab>('console');
  const [status, setStatus] = useState<Status>('running');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [copied, setCopied] = useState(false);
  const clock = useRef(DEMO_CLOCK_START);
  const startTimer = useRef<number>(undefined);
  const copyTimer = useRef<number>(undefined);
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      clearTimeout(startTimer.current);
      clearTimeout(copyTimer.current);
    },
    [],
  );

  useEffect(() => {
    const el = consoleRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs, tab]);

  const log = (level: string, text: string) => {
    clock.current += 2;
    const entry = { time: formatClock(clock.current), level, text };
    setLogs((prev) => [...prev, entry].slice(-40));
  };

  const start = (message: string) => {
    setTab('console');
    setStatus('starting');
    log('INFO', message);
    clearTimeout(startTimer.current);
    startTimer.current = window.setTimeout(() => {
      setStatus('running');
      log('READY', 'Logged in as MorgyHelper#8821 across 318 guilds');
    }, START_DELAY_MS);
  };

  const stop = () => {
    clearTimeout(startTimer.current);
    setTab('console');
    setStatus('stopped');
    log('INFO', 'Container stopped');
  };

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(STARTUP_COMMAND);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const index = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(index + step + TABS.length) % TABS.length].id;
    setTab(next);
    document.getElementById(`panel-tab-${next}`)?.focus();
  };

  const running = status === 'running';
  const action =
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-[15px] font-semibold transition-colors hover:bg-white/20 disabled:opacity-45 disabled:hover:bg-white/10';

  return (
    <section id="dashboard" className="on-dark bg-night py-20 text-white sm:py-28">
      <div className="shell">
        <h2 className="title max-w-[14em]">One panel runs the whole thing.</h2>
        <p className="lede mt-5 max-w-[36em] text-[#b4b8c1]">
          Read live logs, watch CPU and memory, manage files and control your bot. Try the buttons.
        </p>

        <div className="rise mt-12 overflow-hidden rounded-[28px] bg-panel sm:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6">
            <div>
              <h3 className="flex flex-wrap items-center gap-x-3 text-xl font-semibold tracking-tight">
                morgy-helper-prod
                <span role="status" className="inline-flex items-center gap-2 text-[15px] font-medium">
                  <span className={`size-2.5 rounded-full ${STATUS[status].dot}`} />
                  {STATUS[status].label}
                </span>
              </h3>
              <p className="text-[15px] text-[#a5a9b3]">Node.js 22, France, container #84a2f</p>
            </div>
            <div className="flex gap-2">
              {status === 'stopped' ? (
                <button type="button" className={action} onClick={() => start('Starting container morgy-bot-01')}>
                  <Play className="size-4 fill-current" strokeWidth={0} />
                  Start
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className={action}
                    disabled={!running}
                    onClick={() => start('Restarting container morgy-bot-01')}
                  >
                    <RotateCw className="size-4" />
                    Restart
                  </button>
                  <button type="button" className={action} onClick={stop}>
                    <Square className="size-3.5 fill-current" strokeWidth={0} />
                    Stop
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
            <Meter label="CPU" value={running ? '14.2%' : '0%'} limit="of 0.8 vCPU" percent={running ? 14 : 0} />
            <Meter label="Memory" value={running ? '248 MB' : '0 MB'} limit="of 2,048 MB" percent={running ? 12 : 0} />
            <Meter label="SSD storage" value="412 MB" limit="of 4 GB" percent={10} />
            <Meter label="Network" value={running ? '18 ms' : 'Offline'} limit="gateway ping" />
          </div>

          <div role="tablist" aria-label="Panel views" className="flex gap-1 px-3 pt-3 sm:px-4">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`panel-tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="panel-view"
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={onTabKeyDown}
                className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors ${
                  tab === t.id ? 'bg-white text-ink' : 'text-[#b4b8c1] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div
            id="panel-view"
            role="tabpanel"
            aria-labelledby={`panel-tab-${tab}`}
            className="h-[300px] px-5 py-5 sm:px-6"
          >
            {tab === 'console' && (
              <div
                ref={consoleRef}
                tabIndex={0}
                aria-label="Console output"
                className="h-full overflow-y-auto font-mono text-[13px] leading-7 sm:text-sm sm:leading-8"
              >
                {logs.map((entry, i) => (
                  <div key={`${entry.time}-${i}`} className="grid grid-cols-[auto_1fr] gap-x-4 sm:grid-cols-[auto_6rem_1fr]">
                    <span className="text-[#8b909b]">{entry.time}</span>
                    <span className={entry.level === 'READY' ? 'text-[#3ddc84]' : 'text-[#a5a9b3]'}>
                      {entry.level}
                    </span>
                    <span className="col-span-2 mb-2 leading-snug break-words sm:col-span-1 sm:mb-0 sm:leading-8">
                      {entry.text}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tab === 'files' && (
              <div className="h-full overflow-y-auto">
                <ul>
                  {FILES.map((file) => (
                    <li
                      key={file.name}
                      className="grid grid-cols-[1.25rem_1fr_auto] items-center gap-x-3 border-b border-white/10 py-2.5 last:border-0 sm:grid-cols-[1.25rem_1fr_6rem_7rem]"
                    >
                      {file.dir ? (
                        <Folder aria-hidden="true" className="size-5 fill-current" strokeWidth={0} />
                      ) : (
                        <File aria-hidden="true" className="size-5 text-[#a5a9b3]" strokeWidth={1.75} />
                      )}
                      <span className="font-medium">{file.name}</span>
                      <span className="text-right text-[15px] text-[#a5a9b3] tabular-nums">{file.size}</span>
                      <span className="hidden text-right text-[15px] text-[#a5a9b3] sm:block">{file.updated}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === 'controls' && (
              <dl className="h-full space-y-6 overflow-y-auto pt-1">
                <div>
                  <dt className="text-[15px] text-[#a5a9b3]">Startup command</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3 rounded-2xl bg-white/[0.07] py-1 pr-1 pl-4">
                    <code className="min-w-0 truncate font-mono text-sm">{STARTUP_COMMAND}</code>
                    <button
                      type="button"
                      onClick={copyCommand}
                      aria-label={copied ? 'Copied' : 'Copy startup command'}
                      className="grid size-11 shrink-0 place-items-center rounded-xl transition-colors hover:bg-white/10"
                    >
                      {copied ? <Check className="size-5 text-[#3ddc84]" /> : <Copy className="size-5" />}
                    </button>
                  </dd>
                  <dd className="mt-1.5 text-[15px] text-[#a5a9b3]">
                    Restarts automatically on any non-zero exit code.
                  </dd>
                </div>
                <div>
                  <dt className="text-[15px] text-[#a5a9b3]">Region</dt>
                  <dd className="mt-0.5 text-xl font-semibold">France, EU</dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
