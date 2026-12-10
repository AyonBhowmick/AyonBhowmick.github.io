import { facts, profile, orbit, results } from '../data/portfolio';
import Icon from './Icon';
import { Typer, CountUp, Particles, Tilt } from './HeroFX';
import { BurstChip, Entrance, FadeIn, PopIn, StaggerItem, StaggerList } from './motion';

// Places skill chips evenly around a circle (left/top in % of the orbit box).
function Chips({ items, offset = 0, delay = 0 }: { items: string[]; offset?: number; delay?: number }) {
  return items.map((t, i) => {
    const a = (i / items.length) * 2 * Math.PI + offset;
    return (
      <BurstChip key={t} left={`${50 + Math.cos(a) * 50}%`} top={`${50 + Math.sin(a) * 50}%`} delay={delay + i * 0.05}>
        <span>{t}</span>
      </BurstChip>
    );
  });
}

export default function Hero() {
  return (
    <section id="top" className="glow relative isolate overflow-hidden pb-16 pt-28 sm:pt-32">
      <Particles />
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8">
        {/* left: name + typing role */}
        <Entrance delay={0.25} className="order-2 min-w-0 text-center lg:order-1 lg:text-right">
          <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
          <h1 className="mt-2 text-[2.5rem] font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.4rem] xl:text-[3.8rem]">
            {profile.nameMain} <span className="grad-text">{profile.nameAccent}</span>
          </h1>
          <p className="font-display mt-4 min-h-[1.6em] text-lg font-semibold sm:text-xl">
            <Typer words={orbit.roles} />
          </p>
        </Entrance>

        {/* centre: photo with spinning ring and orbiting skills */}
        <div className="order-1 flex justify-center lg:order-2">
          <Tilt className="orbit-stage">
            <FadeIn className="orbit orbit-outer" delay={0.45}><Chips items={orbit.outer} delay={0.6} /></FadeIn>
            <FadeIn className="orbit orbit-inner" delay={0.35}><Chips items={orbit.inner} offset={0.4} delay={0.45} /></FadeIn>
            <FadeIn className="orbit-ring" delay={0.2} />
            <PopIn className="orbit-photo">
              <img src="/img/profile.webp" srcSet="/img/profile-480.webp 480w, /img/profile.webp 720w"
                   sizes="(min-width: 1024px) 240px, 200px"
                   alt={`Portrait of ${profile.name}`} width="720" height="900" fetchPriority="high" decoding="async" />
            </PopIn>
          </Tilt>
        </div>

        {/* right: status, intro, buttons, links */}
        <Entrance delay={0.45} className="order-3 min-w-0 text-center lg:text-left">
          <p className="pill"><i aria-hidden="true" />{profile.status}</p>
          <p className="font-display mx-auto mt-5 max-w-md text-[26px] font-bold leading-[1.15] tracking-tight sm:text-[30px] lg:mx-0">
            {profile.headline[0]} <span className="grad-text">{profile.headline[1]}</span> {profile.headline[2]}
          </p>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-muted lg:mx-0">{profile.lead}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="/#projects" className="btn btn-primary">View projects <Icon name="arrowRight" className="h-4 w-4" /></a>
            <a href={profile.cv} target="_blank" rel="noopener" className="btn btn-ghost"><Icon name="download" className="h-4 w-4" /> Download CV</a>
          </div>
          <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub" className="icon-btn"><Icon name="github" className="h-[18px] w-[18px]" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="icon-btn"><Icon name="linkedin" className="h-[18px] w-[18px]" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-btn"><Icon name="mail" className="h-[18px] w-[18px]" /></a>
            <span className="ml-1 hidden items-center gap-1.5 text-sm text-muted sm:inline-flex"><Icon name="pin" className="h-4 w-4" />{profile.location}</span>
          </div>
        </Entrance>
      </div>

      {/* results ticker: real numbers from papers and projects */}
      <div className="ticker mt-14 lg:mt-16" aria-label="Highlights">
        <ul className="ticker-track">
          {[...results, ...results].map((r, i) => (
            <li key={i} aria-hidden={i >= results.length ? true : undefined}><span className="ticker-dot" aria-hidden="true" />{r}</li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-10 max-w-site px-4 sm:px-6">
        <StaggerList as="dl" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <StaggerItem as="div" key={f.label} className="card stat flex flex-col p-5">
              <dt className="order-2 mt-1 text-sm font-medium text-fg/90">{f.label}</dt>
              <dd className="font-display order-1 text-3xl font-bold tabular-nums sm:text-4xl"><CountUp value={f.value} className="stat-num" /></dd>
              <dd className="order-3 mt-0.5 text-[13px] text-muted">{f.note}</dd>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
