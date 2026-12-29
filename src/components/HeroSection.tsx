import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PANEL_LINKS } from '../data/siteData';
import { paintSky, Sky } from './Sky';

const START_TIME = 3.78; // 03:47
const HOURS_PER_SECOND = 0.4;

// Example server. Each person is online from `from` until `to` (24-hour clock).
const PEOPLE = [
  { name: 'Ana', from: 7, to: 22, color: '#f2b8a0' },
  { name: 'Theo', from: 16, to: 24, color: '#a9c8f0' },
  { name: 'Priya', from: 8, to: 18, color: '#f4d58a' },
  { name: 'Jun', from: 10, to: 23, color: '#b9dcc0' },
  { name: 'Lucas', from: 18, to: 25, color: '#d5c3ee' },
  { name: 'Mei', from: 6, to: 15, color: '#f0b3c6' },
];

const isOnline = (p: (typeof PEOPLE)[number], hour: number) =>
  (hour >= p.from && hour < p.to) || hour + 24 < p.to;

function formatTime(t: number): string {
  const minutes = Math.floor(t * 60) % 1440;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

function Person({ person, online }: { person: (typeof PEOPLE)[number]; online: boolean }) {
  return (
    <li className="flex flex-col items-center">
      <span className="relative">
        <span
          className="grid size-11 place-items-center rounded-full text-base font-semibold text-ink transition-[filter,opacity] duration-700 sm:size-14 sm:text-lg"
          style={{
            backgroundColor: person.color,
            filter: online ? 'none' : 'grayscale(1)',
            opacity: online ? 1 : 0.45,
          }}
        >
          {person.name[0]}
        </span>
        <span
          className={`absolute -right-0.5 -bottom-0.5 size-4 rounded-full border-[3px] border-white transition-colors duration-700 ${
            online ? 'bg-live' : 'bg-[#9297a1]'
          }`}
        />
      </span>
      <span className="mt-2 text-sm font-medium">{person.name}</span>
      <span className="text-[13px] text-mute">{online ? 'Online' : 'Offline'}</span>
    </li>
  );
}

function Bot() {
  return (
    <div className="flex flex-col items-center">
      <span className="relative">
        <svg viewBox="0 0 88 88" className="size-20 sm:size-[88px]" aria-hidden="true">
          <rect width="88" height="88" rx="26" fill="var(--color-accent)" />
          <path d="M44 14v12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <circle cx="44" cy="13" r="4.5" fill="#fff" />
          <rect x="18" y="26" width="52" height="40" rx="14" fill="#fff" />
          <rect x="30" y="38" width="7" height="13" rx="3.5" fill="var(--color-ink)" />
          <rect x="51" y="38" width="7" height="13" rx="3.5" fill="var(--color-ink)" />
        </svg>
        <span className="absolute -right-1 -bottom-1 size-6 rounded-full border-4 border-white bg-live" />
      </span>
      <span className="mt-2 font-semibold">MorgyBot</span>
      <span className="text-[13px] font-medium text-[#157a40]">Online</span>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef(START_TIME);
  const [hour, setHour] = useState(Math.floor(START_TIME));
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [inView, setInView] = useState(true);

  const paint = useCallback((t: number) => {
    timeRef.current = t;
    if (sectionRef.current) paintSky(sectionRef.current, t);
    if (clockRef.current) clockRef.current.textContent = formatTime(t);
    if (rangeRef.current) {
      rangeRef.current.value = String(t);
      rangeRef.current.setAttribute('aria-valuetext', formatTime(t));
    }
    setHour(Math.floor(t));
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // Cap the step so the clock doesn't leap after a background tab wakes up.
      const elapsed = Math.min(now - last, 100) / 1000;
      last = now;
      paint((timeRef.current + elapsed * HOURS_PER_SECOND) % 24);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, inView, paint]);

  const onlineCount = PEOPLE.filter((p) => isOnline(p, hour)).length;
  const people = PEOPLE.map((p) => <Person key={p.name} person={p} online={isOnline(p, hour)} />);

  return (
    <section id="home" ref={sectionRef} className="on-dark relative isolate text-white">
      <Sky time={START_TIME} />

      <div className="shell relative pt-28 pb-20 text-center sm:pt-32 sm:pb-24">
        <h1 className="text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.98] font-[650] tracking-[-0.04em]">
          Your bots. <span className="inline-block">Always online.</span>
        </h1>
        <p className="lede mx-auto mt-5 max-w-[34em]">
          24/7 Discord bot hosting on SSD servers in France. Runs Node.js, Python, Java, Bun, Go,
          Rust and more.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href={PANEL_LINKS.register} className="pill bg-white text-ink hover:bg-[#e6e8f0]">
            Get started
          </a>
          <a href="#pricing" className="pill border border-white/60 hover:bg-white hover:text-ink">
            See plans
          </a>
        </div>
        <p className="mt-4 text-[15px]">Free plan. Stripe billing. DDoS protection.</p>

        <div className="on-light mx-auto mt-9 max-w-[760px] rounded-[28px] bg-white px-4 pt-6 pb-3 text-ink shadow-[0_24px_60px_-20px_rgb(7_13_36/0.55)] sm:px-8 sm:pt-7">
          <div className="grid grid-cols-3 items-center gap-y-5 sm:grid-cols-[1fr_auto_1fr] sm:gap-x-8">
            <ul className="col-span-3 grid grid-cols-3 sm:col-span-1">{people.slice(0, 3)}</ul>
            <div className="col-span-3 row-start-1 sm:col-span-1 sm:row-auto">
              <Bot />
            </div>
            <ul className="col-span-3 grid grid-cols-3 sm:col-span-1">{people.slice(3)}</ul>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-line pt-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause the clock' : 'Play the clock'}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-mist transition-colors hover:bg-line"
            >
              {playing ? (
                <Pause className="size-4 fill-current" strokeWidth={0} />
              ) : (
                <Play className="size-4 translate-x-px fill-current" strokeWidth={0} />
              )}
            </button>
            <span
              ref={clockRef}
              className="w-[3.1em] shrink-0 text-left text-xl font-semibold tabular-nums"
            >
              {formatTime(START_TIME)}
            </span>
            <input
              ref={rangeRef}
              id="hero-time"
              type="range"
              min={0}
              max={23.99}
              step={0.01}
              defaultValue={START_TIME}
              aria-label="Time of day"
              className="scrub min-w-0 flex-1"
              onChange={(e) => {
                setPlaying(false);
                paint(Number(e.target.value));
              }}
            />
          </div>
          <p className="flex flex-wrap justify-center gap-x-2 pb-2 text-[15px] text-mute sm:justify-between">
            <span className="font-medium text-ink">
              {onlineCount === 0
                ? 'Everyone logged off. MorgyBot didn’t.'
                : `${onlineCount} of 6 people online, plus MorgyBot.`}
            </span>
            <span>Example server. Up 24 days, 19 ms ping.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
