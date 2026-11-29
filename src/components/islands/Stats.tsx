import CountUp from '../rb/CountUp';

type Stat = { value: number; suffix: string; label: string };

export default function Stats({ stats, lang }: { stats: Stat[]; lang: 'en' | 'fr' }) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-white/[0.06] lg:grid-cols-4">
      {stats.map((s, i) => (
        <div key={i} className="bg-[#05050a]/75 px-5 py-7 backdrop-blur-sm sm:px-7 sm:py-9">
          <div className="text-gradient text-4xl font-semibold tracking-tight sm:text-5xl">
            <CountUp to={s.value} duration={2.2} separator={lang === 'fr' ? ' ' : ','} />
            {s.suffix && <sup className="ml-0.5 text-xl">{s.suffix}</sup>}
          </div>
          <p className="mt-3 text-sm leading-snug text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
