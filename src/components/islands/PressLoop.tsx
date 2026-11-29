import LogoLoop from '../rb/LogoLoop';

export default function PressLoop({ outlets }: { outlets: { name: string; href: string }[] }) {
  return (
    <LogoLoop
      logos={outlets.map((o) => ({
        node: <span className="whitespace-nowrap font-serif text-3xl italic text-white/60 sm:text-4xl">{o.name}</span>,
        href: o.href,
        title: o.name,
      }))}
      speed={40}
      gap={64}
      logoHeight={44}
      pauseOnHover
      scaleOnHover
      fadeOut
      fadeOutColor="#05050a"
      ariaLabel="Press"
    />
  );
}
