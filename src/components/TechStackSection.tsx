const RUNTIMES = [
  ['Node.js', 'v12 to v25'],
  ['Python', '3.7 to 3.13'],
  ['Java', 'JDK 8 to 21'],
  ['Bun', 'Latest, Canary'],
  ['Deno', 'TypeScript, JavaScript'],
  ['Nodemon', 'Hot-reload Node'],
  ['Go', 'Compiled'],
  ['Rust', 'Cargo, Stable'],
  ['C#', '.NET 6, 7, 8'],
  ['Dart', '3.3, Stable'],
  ['Elixir', '1.12 to latest'],
  ['Luvit', 'Lua I/O'],
];

export function TechStackSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className="title">Twelve runtimes, ready to run.</h2>
          <p className="lede mt-5 text-mute">Pick one when you create your server. It’s already installed.</p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {RUNTIMES.map(([name, version]) => (
            <li
              key={name}
              className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"
            >
              <span className="text-2xl font-semibold tracking-[-0.025em]">{name}</span>
              <span className="text-right text-[15px] text-mute">{version}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
