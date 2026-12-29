type LayerName = 'night' | 'dawn' | 'dusk' | 'day';

const LAYERS: LayerName[] = ['night', 'dawn', 'dusk', 'day'];

const HILLS: Record<LayerName, [string, string, string]> = {
  night: ['#22397a', '#15275a', '#0b1536'],
  dawn: ['#b5899a', '#6f5d85', '#38406b'],
  dusk: ['#b25d66', '#6d3a5b', '#352548'],
  day: ['#8cc7b4', '#469079', '#20604f'],
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Fades in across [a, b], holds, then fades out across [c, d]. */
const hold = (t: number, a: number, b: number, c: number, d: number) =>
  Math.min(clamp((t - a) / (b - a)), clamp((d - t) / (d - c)));

function layerOpacity(name: LayerName, t: number): number {
  switch (name) {
    case 'night':
      return 1;
    case 'dawn':
      return hold(t, 4.5, 6.5, 9, 10);
    case 'dusk':
      return hold(t, 14, 15, 19.5, 21.5);
    case 'day':
      return hold(t, 6.5, 8.5, 16.5, 18.5);
  }
}

/**
 * Position on an arc from `fromX` to `toX`, or null when below the horizon.
 * Both arcs stay clear of the hero text: the sun peaks behind the card and the moon keeps right.
 */
function orbTransform(progress: number, fromX: number, toX: number, peakY: number): string | null {
  if (progress < 0 || progress > 1) return null;
  const x = fromX + (toX - fromX) * progress;
  const y = 84 - (84 - peakY) * 4 * progress * (1 - progress);
  return `translate(${x}cqw, ${y}cqh)`;
}

const sunTransform = (t: number) => orbTransform((t - 5.5) / 14, 0, 100, 64);
const moonTransform = (t: number) => orbTransform(((t + 3) % 24) / 10, 86, 95, 40);

/** Moves an already rendered Sky to a time of day without a React render. */
export function paintSky(root: HTMLElement, t: number) {
  for (const el of root.querySelectorAll<HTMLElement>('[data-layer]')) {
    el.style.opacity = String(layerOpacity(el.dataset.layer as LayerName, t));
  }
  for (const [name, transform] of [
    ['sun', sunTransform(t)],
    ['moon', moonTransform(t)],
  ] as const) {
    const orb = root.querySelector<HTMLElement>(`[data-orb="${name}"]`);
    if (!orb) continue;
    orb.style.opacity = transform ? '1' : '0';
    if (transform) orb.style.transform = transform;
  }
}

// Fixed pseudo-random scatter, so the stars never jump between renders.
// The middle is left clear for the headline.
const STARS = Array.from({ length: 110 }, (_, i) => ({
  x: (i * 61.803) % 100,
  y: (i * 37.17 + ((i * i) % 11)) % 66,
  r: 0.6 + (i % 4) * 0.3,
})).filter((s) => s.y < 11 || Math.abs(s.x - 50) > 33);

function Hills({ name }: { name: LayerName }) {
  const [far, mid, near] = HILLS[name];
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" className="h-full w-full overflow-visible">
      <path
        fill={far}
        d="M0 150C130 92 250 78 390 122s230 62 372 8 268-86 400-32 190 60 278 34v188H0Z"
      />
      <path
        fill={mid}
        d="M0 206c150-22 238-74 402-44s240 78 420 50 262-84 398-58 160 44 220 40v126H0Z"
      />
      {/* The server hall. Its lights are on at every hour. */}
      <g fill={near}>
        <path d="M1130 176h170v90h-170zM1154 160h58v20h-58zM1262 118h4v60h-4z" />
        <path d="M0 262c170-40 330-46 520-14s330 40 500 4 290-34 420-14v82H0Z" />
      </g>
      <g fill="#ffe3a1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${1144 + i * 25} 194h15v7h-15zM${1144 + i * 25} 211h15v7h-15z`} />
        ))}
      </g>
      <circle cx="1264" cy="116" r="4" fill="#3ddc84" />
    </svg>
  );
}

export function Sky({ time }: { time: number }) {
  const sun = sunTransform(time);
  const moon = moonTransform(time);

  return (
    <div aria-hidden="true" className="sky absolute inset-0 overflow-hidden">
      {LAYERS.map((name) => (
        <div
          key={name}
          data-layer={name}
          className={`sky-${name}`}
          style={{ opacity: layerOpacity(name, time) }}
        >
          {name === 'night' && (
            <svg className="h-full w-full" fill="#fff">
              {STARS.map((s, i) => (
                <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} opacity={0.35 + (i % 5) * 0.12} />
              ))}
            </svg>
          )}
        </div>
      ))}

      <div className="hidden lg:block">
        <div
          data-orb="sun"
          className="orb bg-[#ffe9b0]"
          style={{ opacity: sun ? 1 : 0, transform: sun ?? undefined }}
        />
        <div
          data-orb="moon"
          className="orb bg-[#e9edf8]"
          style={{ opacity: moon ? 1 : 0, transform: moon ?? undefined }}
        >
          <svg viewBox="0 0 76 76" fill="#cdd5ea">
            <circle cx="26" cy="28" r="9" />
            <circle cx="50" cy="46" r="12" />
            <circle cx="47" cy="19" r="5" />
          </svg>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[34%] min-h-[190px]">
        {LAYERS.map((name) => (
          <div key={name} data-layer={name} style={{ opacity: layerOpacity(name, time) }}>
            <Hills name={name} />
          </div>
        ))}
      </div>
    </div>
  );
}
