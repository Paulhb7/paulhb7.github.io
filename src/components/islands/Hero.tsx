import BlurText from '../rb/BlurText';
import ShinyText from '../rb/ShinyText';
import { useEffect, useRef, useState } from 'react';
import { mountScenes, ANCHORS } from './scenes-engine';
import StarBorder from '../rb/StarBorder';

type Props = {
  scrollLabel: string;
  eyebrow: string;
  tagline: string;
  ctaProjects: string;
  ctaContact: string;
  sky: {
    exoStar: [string, string]; exoPlanet: [string, string];
    scenes: { tab: string; title: string; text: string; href: string; note?: string }[];
  };
  projectsHref: string;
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
      <canvas ref={glc} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div ref={labels} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        {tag(1, 'exoStar', p.sky.exoStar)}
        {tag(1, 'exoPlanet', p.sky.exoPlanet, 'right')}
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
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
          <p className="mt-5 text-[clamp(1.05rem,1.8vw,1.35rem)] tracking-tight text-white/75">{p.tagline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <StarBorder as="a" href={p.projectsHref} color="#a78bfa" duration={5} className="text-sm font-medium">
              {p.ctaProjects} →
            </StarBorder>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm font-medium leading-tight text-white/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition hover:text-white hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3)]"
            >
              {p.ctaContact}
            </a>
          </div>
        </div>

      </div>
      <a href="#next" aria-label={p.scrollLabel} className="group absolute bottom-10 left-1/2 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/15 text-white/60 transition hover:border-white/40 hover:text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5 animate-bounce motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </a>
      <a key={scene} href={sc.href} className="hero-caption absolute bottom-10 left-[70%] z-10 hidden w-[34vw] max-w-[36rem] -translate-x-1/2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center backdrop-blur-sm transition hover:border-white/25 lg:block">
        <div className="text-sm font-medium text-white/90">{sc.title}</div>
        <p className="mt-0.5 text-sm leading-relaxed text-white/60">{sc.text}</p>
        {sc.note && <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/30">{sc.note}</div>}
      </a>
    </section>
  );
}
