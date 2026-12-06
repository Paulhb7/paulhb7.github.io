import BlurText from '../rb/BlurText';
import RotatingText from '../rb/RotatingText';
import ShinyText from '../rb/ShinyText';
import { useEffect, useRef, useState } from 'react';
import { mountScenes, ANCHORS } from './scenes-engine';
import StarBorder from '../rb/StarBorder';

type Props = {
  scrollLabel: string;
  eyebrow: string;
  lead: string;
  rotating: string[];
  intro: string;
  ctaProjects: string;
  ctaContact: string;
  sky: {
    sun: string;
    exoStar: [string, string]; exoPlanet: [string, string]; signal: [string, string];
    hint: string; more: string;
    scenes: { tab: string; title: string; text: string; href: string; note?: string }[];
  };
  awardsLabel: string;
  awards: { org: string; rank: string }[];
  awardsHref: string;
};

export default function Hero(p: Props) {
  const stage = useRef<HTMLElement>(null), glc = useRef<HTMLCanvasElement>(null), labels = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof mountScenes>>(null);
  const [scene, setScene] = useState(0);
  useEffect(() => {
    if (!stage.current || !glc.current || !labels.current) return;
    const els = [...labels.current.querySelectorAll<HTMLElement>('[data-at]')];
    engine.current = mountScenes(stage.current, glc.current, els.map((el) => ({ el, scene: Number(el.dataset.scene), at: ANCHORS[el.dataset.at!] })), { onScene: setScene });
    return () => engine.current?.dispose();
  }, []);
  const sc = p.sky.scenes[scene];
  const tag = (scene: number, at: string, [name, sub]: [string, string], align: 'left' | 'right' = 'left') => (
    <div data-at={at} data-scene={scene} className="pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform">
      <div className={`absolute top-0 flex items-center gap-2 whitespace-nowrap ${align === 'left' ? 'left-0 -translate-y-1/2' : 'right-0 -translate-y-1/2 flex-row-reverse'}`}>
        <span className="h-px w-8 bg-white/40" />
        <span className="leading-tight">
          <span className="block text-[12px] font-medium text-white/90">{name}</span>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-white/45">{sub}</span>
        </span>
      </div>
    </div>
  );
  return (
    <section ref={stage} id="about" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 select-none">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(255,236,200,0.55)_0%,rgba(253,186,116,0.18)_18%,rgba(139,92,246,0.08)_40%,transparent_65%)] blur-2xl" />
      <div aria-hidden="true" className="exo-rays pointer-events-none absolute inset-0 -z-10" />
      <canvas ref={glc} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div ref={labels} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div data-at="sun" data-scene="0" className="pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform">
          <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_10px_3px_rgba(253,230,138,0.7)]" />
          <span className="absolute left-3 -top-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-amber-100/80">{p.sky.sun}</span>
        </div>
        {tag(1, 'exoStar', p.sky.exoStar)}
        {tag(1, 'exoPlanet', p.sky.exoPlanet, 'right')}
        {tag(2, 'signal', p.sky.signal)}
      </div>
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="pointer-events-none max-w-2xl [&_a]:pointer-events-auto">
          <ShinyText
            text={p.eyebrow}
            className="font-mono text-xs uppercase tracking-[0.2em]"
            color="#a1a1b3"
            shineColor="#ffffff"
            speed={3}
          />
          <BlurText
            as="h1"
            text="Paul Barbaste"
            trigger="load"
            animateBy="letters"
            delay={45}
            direction="top"
            className="mt-5 text-[clamp(3.25rem,10vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white"
          />
          <p className="mt-6 text-[clamp(1.35rem,3vw,2.1rem)] leading-tight tracking-tight text-white/90">
            <span>{p.lead} </span>
            <RotatingText
              texts={p.rotating}
              mainClassName="inline-flex overflow-hidden rounded-xl bg-violet-500/15 px-2.5 py-0.5 align-bottom font-serif italic text-violet-200 ring-1 ring-violet-400/30"
              staggerFrom="last"
              staggerDuration={0.02}
              rotationInterval={2600}
              splitLevelClassName="overflow-hidden pb-0.5"
            />
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{p.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <StarBorder as="a" href="#projects" color="#a78bfa" duration={5} className="text-sm font-medium">
              {p.ctaProjects} ↓
            </StarBorder>
            <a
              href="#contact"
              className="inline-flex items-center rounded-[20px] border border-white/10 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/25 hover:text-white"
            >
              {p.ctaContact}
            </a>
          </div>
          <div className="mt-9">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">{p.awardsLabel}</div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.awards.map((a) => (
                <li key={a.org}>
                  <a
                    href={p.awardsHref}
                    className="group inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-200/[0.06] px-3 py-1.5 text-xs text-white/85 backdrop-blur transition hover:border-amber-200/45 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
                    <span className="font-medium">{a.org}</span>
                    <span className="text-amber-200/80">{a.rank}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
      <a href="#next" aria-label={p.scrollLabel} className="group absolute bottom-6 left-1/2 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/15 text-white/60 transition hover:border-white/40 hover:text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5 animate-bounce motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </a>
      <div className="absolute bottom-8 right-8 z-10 hidden w-[23rem] lg:block">
        <div className="glass flex rounded-full p-1" role="tablist">
          {p.sky.scenes.map((x, i) => (
            <button key={x.tab} type="button" role="tab" aria-selected={i === scene} onClick={() => engine.current?.go(i)}
              className={`flex-1 rounded-full px-2 py-1.5 text-xs transition ${i === scene ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>{x.tab}</button>
          ))}
        </div>
        <a href={sc.href} className="glass mt-2 block rounded-2xl p-4 transition hover:border-white/25">
          <div className="text-sm font-semibold text-white">{sc.title}</div>
          <p className="mt-1 text-xs leading-relaxed text-white/65">{sc.text}</p>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
            <span className="text-violet-200">{p.sky.more} →</span>
            <span className="text-white/35">{sc.note ?? p.sky.hint}</span>
          </div>
        </a>
      </div>
    </section>
  );
}
