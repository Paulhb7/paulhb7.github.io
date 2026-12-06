type Props = {
  items: { label: string; href: string }[];
  lang: 'en' | 'fr';
  altHref: string;
  homeHref: string;
  current: string;
};

// A quiet text menu: initials on the left go home; Projects, Blog, About and the language switch on the right.
export default function Nav({ items, lang, altHref, homeHref, current }: Props) {
  const isHome = current === homeHref;
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 pt-4 sm:px-8 lg:px-12">
      <a href={homeHref} aria-label="Paul Barbaste" className={`pointer-events-auto font-serif text-xl italic text-white/85 transition hover:text-white ${isHome ? 'invisible' : ''}`}>pb</a>
      <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="pointer-events-auto glass flex items-center gap-1 rounded-full px-1.5 py-1">
        {items.map((it) => {
          const active = current.startsWith(it.href);
          return (
            <a key={it.href} href={it.href} aria-current={active ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 text-[13px] transition ${active ? 'text-white' : 'text-white/60 hover:text-white'}`}>{it.label}</a>
          );
        })}
        <span className="mx-1 h-4 w-px bg-white/15" aria-hidden="true" />
        <a href={altHref} hrefLang={lang === 'fr' ? 'en' : 'fr'} aria-label={lang === 'fr' ? 'English version' : 'Version française'}
          className="rounded-full px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white/60 transition hover:text-white">{lang === 'fr' ? 'EN' : 'FR'}</a>
      </nav>
    </header>
  );
}
