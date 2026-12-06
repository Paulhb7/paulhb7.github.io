type Props = {
  items: { label: string; href: string }[];
  lang: 'en' | 'fr';
  altHref: string;
  homeHref: string;
};

// Only the language switch stays at the top; sections are reached by scrolling.
export default function Nav({ lang, altHref }: Props) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50">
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
