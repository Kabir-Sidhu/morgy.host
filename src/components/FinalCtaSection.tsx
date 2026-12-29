import { PANEL_LINKS } from '../data/siteData';
import { Sky } from './Sky';

export function FinalCtaSection() {
  return (
    <section className="on-dark relative isolate text-white">
      <Sky time={18.7} />
      <div className="shell relative pt-24 pb-64 text-center sm:pt-32 sm:pb-80">
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] leading-none font-[650] tracking-[-0.04em]">
          Bring your bot online.
        </h2>
        <p className="lede mx-auto mt-5 max-w-[30em]">
          Launch in seconds. No server to set up. It runs 24/7.
        </p>
        <a
          href={PANEL_LINKS.register}
          className="pill mt-8 bg-white text-ink hover:bg-[#e6e8f0]"
        >
          Get started
        </a>
      </div>
    </section>
  );
}
