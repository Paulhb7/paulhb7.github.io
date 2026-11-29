import Galaxy from '../rb/Galaxy';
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
};

export default function Hero(p: Props) {
  return (
    <section id="about" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Galaxy
          mouseRepulsion
          mouseInteraction
          density={1.1}
          glowIntensity={0.35}
          saturation={0.55}
          hueShift={250}
          twinkleIntensity={0.4}
          rotationSpeed={0.04}
          starSpeed={0.4}
          transparent={false}
          backgroundColor="#05050a"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,10,0.55)_60%,#05050a_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05050a]" />
      </div>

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
