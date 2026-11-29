import ClickSpark from '../rb/ClickSpark';
import StarBorder from '../rb/StarBorder';
import GradientText from '../rb/GradientText';
import { mailto } from './mail';

type Props = {
  title: string;
  sub: string;
  email: string;
  links: { label: string; href: string }[];
};

export default function Contact({ title, sub, email, links }: Props) {
  return (
    <ClickSpark sparkColor={['#7dd3fc', '#a78bfa', '#f0abfc']} sparkCount={10} sparkRadius={28}>
      <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:px-8 sm:py-36">
        <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          <GradientText colors={['#7dd3fc', '#a78bfa', '#f0abfc', '#a78bfa', '#7dd3fc']} animationSpeed={6}>
            {title}
          </GradientText>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{sub}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <StarBorder as="button" type="button" onClick={mailto} color="#f0abfc" duration={4} className="text-sm font-medium">
            {email} →
          </StarBorder>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener me"
              className="inline-flex items-center rounded-[20px] border border-white/10 px-5 py-3 text-sm text-white/75 transition hover:border-white/25 hover:text-white"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </ClickSpark>
  );
}
