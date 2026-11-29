import BlurText from '../rb/BlurText';
import RotatingText from '../rb/RotatingText';
import ShinyText from '../rb/ShinyText';
import ProfileCard from '../rb/ProfileCard';
import StarBorder from '../rb/StarBorder';
import { mailto } from './mail';

type Props = {
  eyebrow: string;
  lead: string;
  rotating: string[];
  intro: string;
  ctaProjects: string;
  ctaContact: string;
  avatar: string;
  cardTitle: string;
  cardStatus: string;
  cardContact: string;
  awardsLabel: string;
  awards: { org: string; rank: string }[];
  awardsHref: string;
};

export default function Hero(p: Props) {
  return (
    <section id="about" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="pointer-events-none [&_a]:pointer-events-auto">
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

        <div className="mx-auto w-full max-w-[340px]">
          <ProfileCard
            avatarUrl={p.avatar}
            miniAvatarUrl={p.avatar}
            name="Paul Barbaste"
            title={p.cardTitle}
            handle="paulbarbaste"
            status={p.cardStatus}
            statusColor="#a78bfa"
            contactText={p.cardContact}
            onContactClick={mailto}
            enableTilt
            holo={0.7}
            glare={0.45}
          />
        </div>
      </div>
    </section>
  );
}
