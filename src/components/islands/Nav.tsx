import { useEffect, useState } from 'react';
import PillNav from '../rb/PillNav';

type Props = {
  items: { label: string; href: string }[];
  lang: 'en' | 'fr';
  altHref: string;
  homeHref: string;
};

export default function Nav({ items, lang, altHref, homeHref }: Props) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-center gap-2 px-4 pt-4">
      <div className="pointer-events-auto">
        <PillNav
          logo={
            <span className="grid h-full w-full place-items-center font-serif text-lg italic text-white">pb</span>
          }
          logoAlt="Paul Barbaste — home"
          logoHref={homeHref}
          items={items}
          activeHref=""
          theme="dark"
          surface="glass"
          size="sm"
          hoverEffect="glide"
          indicator="dot"
          highlightColor="#8b5cf6"
          highlightTextColor="#ffffff"
          collapse={compact ? 'always' : 'never'}
          ariaLabel={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
        />
      </div>
      <a
        href={altHref}
        hrefLang={lang === 'fr' ? 'en' : 'fr'}
        className="pointer-events-auto glass grid h-10 min-w-10 place-items-center rounded-full px-3 font-mono text-xs uppercase tracking-widest text-white/80 transition hover:text-white"
        aria-label={lang === 'fr' ? 'English version' : 'Version française'}
      >
        {lang === 'fr' ? 'EN' : 'FR'}
      </a>
    </div>
  );
}
