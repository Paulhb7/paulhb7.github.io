import type { ImageMetadata } from 'astro';
import blinkingSky from '../assets/projects/blinking-sky.png';
import blinkingSky2 from '../assets/projects/blinking-sky-2.png';
import orphafold from '../assets/projects/orphafold.png';
import orphafold2 from '../assets/projects/orphafold-2.png';
import astronomists from '../assets/projects/astronomists.png';
import astronomists2 from '../assets/projects/astronomists-2.png';

export type Lang = 'en' | 'fr';
type T = { en: string; fr: string };

export const SITE = 'https://paulbarbaste.com';

export const links = {
  email: 'paulbarbaste@gmail.com',
  linkedin: 'https://www.linkedin.com/in/paulbarbaste',
  github: 'https://github.com/Paulhb7',
  twitter: 'https://twitter.com/pbarbaste',
  scholar: 'https://scholar.google.com/citations?user=95WMM3cAAAAJ',
  alphaxiv: 'https://www.alphaxiv.org/@paul-barbaste',
  patent: 'https://patents.google.com/patent/US12554328B2/en',
  wavestone: 'https://www.wavestone.com/en/people/paul-barbaste/',
  choiseul: 'https://www.choiseul.info/biographie/barbaste-paul/',
  inclusiveBrains: 'https://github.com/inclusive-brains',
};

export const ui = {
  nav: {
    about: { en: 'About', fr: 'À propos' },
    work: { en: 'Experience', fr: 'Parcours' },
    projects: { en: 'Projects', fr: 'Projets' },
    awards: { en: 'Awards', fr: 'Prix' },
    press: { en: 'Press', fr: 'Presse' },
    blog: { en: 'Blog', fr: 'Blog' },
    research: { en: 'Research', fr: 'Recherche' },
    contact: { en: 'Contact', fr: 'Contact' },
  },
  meta: {
    title: {
      en: 'Paul Barbaste · Senior Applied AI Engineer (FDE) & Applied AI Scientist',
      fr: 'Paul Barbaste · Senior Applied AI Engineer (FDE) & Applied AI Scientist',
    },
    description: {
      en: 'Paul Barbaste, Senior Applied AI Engineer (FDE) & Applied AI Scientist at H Company, works on applied AI in production and applied research. Also technical co-founder of Inclusive Brains (brain-computer interfaces, Paris 2024 torch relay), US patent holder, hackathon awards from Google DeepMind, IBM, NASA and Hugging Face.',
      fr: 'Paul Barbaste, Senior Applied AI Engineer (FDE) & Applied AI Scientist chez H Company, travaille entre l’IA appliquée en production et la recherche appliquée. Également cofondateur technique d’Inclusive Brains (interfaces cerveau-machine, relais de la flamme Paris 2024), titulaire d’un brevet américain, primé par Google DeepMind, IBM, NASA et Hugging Face.',
    },
  },
  hero: {
    eyebrow: { en: 'Applied AI in production · Applied research · Paris', fr: 'IA appliquée en production · Recherche appliquée · Paris' },
    lead: { en: 'I build', fr: 'Je construis des' },
    rotating: {
      en: ['AI agents for companies', 'brain-computer interfaces', 'tools for astronomers', 'rare-disease research tools'],
      fr: ['agents IA pour les entreprises', 'interfaces cerveau-machine', 'outils pour astronomes', 'outils de recherche sur les maladies rares'],
    },
    intro: {
      en: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist at H Company (leading French frontier AI lab, $220M raised in 2024). Technical co-founder of Inclusive Brains, whose brain-computer interface carried the Paris 2024 Olympic flame. I teach neuroscience & AI at HEC Paris × École Polytechnique.',
      fr: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist chez H Company (laboratoire d’IA de pointe français, 220 M$ levés en 2024). Cofondateur technique d’Inclusive Brains, dont l’interface cerveau-machine a porté la flamme olympique de Paris 2024. J’enseigne les neurosciences et l’IA à HEC Paris × École Polytechnique.',
    },
    ctaProjects: { en: 'See my projects', fr: 'Voir mes projets' },
    ctaContact: { en: 'Get in touch', fr: 'Me contacter' },
    cardTitle: { en: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist', fr: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist' },
    cardStatus: { en: '@ H Company', fr: '@ H Company' },
    cardContact: { en: 'Email me', fr: 'M’écrire' },
    awardsLabel: { en: 'Awarded by', fr: 'Primé par' },
    sky: {
      en: {
        milkyWay: ['Milky Way', 'our galaxy'], sun: 'You are here', andromeda: ['Andromeda', '2.5 million light-years'], lmc: ['Large Magellanic Cloud', '160,000 light-years'], smc: ['Small Magellanic Cloud', '200,000 light-years'],
        exoStar: ['TOI-2215', 'K dwarf · 231 light-years'], exoPlanet: ['TOI-2215 c', 'artist’s impression'], signal: ['EEG signals', 'decoded into commands'],
        hint: 'Drag to turn', more: 'See the project',
        scenes: [
          { tab: 'Galaxies', title: 'H.Astronomist', text: '465 candidate galaxies found behind the Milky Way with a thousand Holo agents.', href: '/blog/a-planet-and-a-galaxy-by-hand/', note: 'Distances compressed' },
          { tab: 'Exoplanet', title: 'TOI-2215 c', text: 'A planet candidate I found by hand in NASA TESS data: a 0.047% dip every 2.2 days.', href: '/blog/a-planet-and-a-galaxy-by-hand/', note: 'Artist’s impression' },
          { tab: 'BCI', title: 'Prometheus BCI', text: 'The brain-computer interface that carried the Paris 2024 Olympic flame.', href: '/projects/prometheus-bci/' },
          { tab: 'DNA', title: 'OrphaFold', text: 'Research agents for rare diseases. Top 10 at the Google DeepMind Gemini 3 hackathon.', href: '/projects/orphafold/' },
        ],
      },
      fr: {
        milkyWay: ['Voie lactée', 'notre galaxie'], sun: 'Vous êtes ici', andromeda: ['Andromède', '2,5 millions d’années-lumière'], lmc: ['Grand Nuage de Magellan', '160 000 années-lumière'], smc: ['Petit Nuage de Magellan', '200 000 années-lumière'],
        exoStar: ['TOI-2215', 'naine K · 231 années-lumière'], exoPlanet: ['TOI-2215 c', 'vue d’artiste'], signal: ['Signaux EEG', 'décodés en commandes'],
        hint: 'Glissez pour tourner', more: 'Voir le projet',
        scenes: [
          { tab: 'Galaxies', title: 'H.Astronomist', text: '465 candidates galaxies trouvées derrière la Voie lactée avec mille agents Holo.', href: '/fr/blog/a-planet-and-a-galaxy-by-hand/', note: 'Distances compressées' },
          { tab: 'Exoplanète', title: 'TOI-2215 c', text: 'Une candidate planète trouvée à la main dans les données TESS de la NASA : un creux de 0,047 % tous les 2,2 jours.', href: '/fr/blog/a-planet-and-a-galaxy-by-hand/', note: 'Vue d’artiste' },
          { tab: 'BCI', title: 'Prometheus BCI', text: 'L’interface cerveau-machine qui a porté la flamme olympique de Paris 2024.', href: '/fr/projects/prometheus-bci/' },
          { tab: 'ADN', title: 'OrphaFold', text: 'Des agents de recherche sur les maladies rares. Top 10 au hackathon Google DeepMind Gemini 3.', href: '/fr/projects/orphafold/' },
        ],
      },
    },
    awards: [
      { org: 'Google DeepMind', rank: { en: 'Top 10', fr: 'Top 10' } },
      { org: 'IBM', rank: { en: '1st place', fr: '1re place' } },
      { org: 'Hugging Face', rank: { en: '2nd place', fr: '2e place' } },
      { org: 'NASA', rank: { en: '2× Global Nominee', fr: '2× Global Nominee' } },
      { org: 'H Company', rank: { en: 'Hackathon winner', fr: 'Hackathon gagné' } },
      { org: 'USPTO', rank: { en: 'US patent', fr: 'Brevet US' } },
    ],
  },
  stats: {
    hackathons: { en: 'hackathon awards: H Company, Google DeepMind, IBM, Hugging Face, NASA, United Nations', fr: 'hackathons primés : H Company, Google DeepMind, IBM, Hugging Face, NASA, ONU' },
    prizes: { en: 'prizes & grants: Institut Choiseul, Le Point, Bpifrance, Polytechnique, HEC', fr: 'prix & bourses : Institut Choiseul, Le Point, Bpifrance, Polytechnique, HEC' },
    patents: { en: 'US patent on generative-AI brain-computer interfaces', fr: 'brevet américain sur les interfaces cerveau-machine à IA générative' },
    papers: { en: 'scientific papers on brain-computer interfaces and coding agents', fr: 'articles scientifiques sur les interfaces cerveau-machine et les agents de code' },
  },
  about: {
    kicker: { en: 'About', fr: 'À propos' },
    text: {
      en: [
        'My work is split between applied AI in production and applied research. On the production side, I deploy computer-use agents for enterprise customers at H Company, after leading applied AI projects at Wavestone.',
        'On the research side, I co-founded Inclusive Brains and built the brain-computer interface used at the Paris 2024 torch relay, which led to a US patent and scientific papers. I also teach neuroscience & AI at HEC × Polytechnique. In between: hackathons and open-source science tools.',
      ],
      fr: [
        'Mon travail se partage entre l’IA appliquée en production et la recherche appliquée. Côté production, je déploie des agents computer-use chez des clients grands comptes avec H Company, après avoir dirigé des projets d’IA appliquée chez Wavestone.',
        'Côté recherche, j’ai cofondé Inclusive Brains et construit l’interface cerveau-machine utilisée au relais de la flamme de Paris 2024, ce qui a donné un brevet américain et des articles scientifiques. J’enseigne aussi les neurosciences et l’IA à HEC × Polytechnique. Entre les deux : des hackathons et des outils scientifiques open source.',
      ],
    },
    pillars: [
      {
        title: { en: 'AI agents in production', fr: 'Agents IA en production' },
        text: {
          en: 'Computer-use and multi-agent systems, from scoping to deployment with customer teams.',
          fr: 'Agents computer-use et systèmes multi-agents, du cadrage au déploiement avec les équipes métier.',
        },
      },
      {
        title: { en: 'Neurotechnology', fr: 'Neurotechnologies' },
        text: {
          en: 'Real-time EEG decoding, multimodal BCIs and a US patent on generative-AI neural interfaces.',
          fr: 'Décodage EEG temps réel, BCI multimodales et un brevet US sur les interfaces neuronales à IA générative.',
        },
      },
      {
        title: { en: 'Science & space', fr: 'Science & espace' },
        text: {
          en: 'Open-source tools on NASA data: exoplanets, SPHEREx, brown dwarfs, and a WebGPU atlas of the Universe.',
          fr: 'Outils ouverts sur les données NASA : exoplanètes, SPHEREx, naines brunes et un atlas WebGPU de l’Univers.',
        },
      },
    ],
  },
  sections: {
    work: {
      kicker: { en: 'Experience', fr: 'Parcours' },
      title: { en: 'From the lab to production.', fr: 'Du labo à la production.' },
    },
    projects: {
      kicker: { en: 'Projects', fr: 'Projets' },
      title: { en: 'Selected work.', fr: 'Projets choisis.' },
      sub: {
        en: 'Agent systems, neurotech and science tools. Most of them are open source.',
        fr: 'Systèmes d’agents, neurotech et outils scientifiques, pour la plupart open source.',
      },
      more: { en: 'Read the story', fr: 'Lire l’histoire' },
    },
    awards: {
      kicker: { en: 'Recognition', fr: 'Distinctions' },
      title: { en: 'Awards & grants.', fr: 'Prix & bourses.' },
    },
    press: {
      kicker: { en: 'Press', fr: 'Presse' },
      title: { en: 'In the press.', fr: 'Dans la presse.' },
    },
    research: {
      kicker: { en: 'Research', fr: 'Recherche' },
      title: { en: 'Publications & patents.', fr: 'Publications & brevets.' },
    },
    contact: {
      title: { en: 'Get in touch.', fr: 'Me contacter.' },
      sub: {
        en: 'For talks, research collaborations or a project, email is the fastest way to reach me.',
        fr: 'Pour une conférence, une collaboration de recherche ou un projet, le plus simple est de m’écrire.',
      },
      email: { en: 'Email me', fr: 'M’écrire' },
    },
  },
  publication: {
    back: { en: '← All publications', fr: '← Toutes les publications' },
    summary: { en: 'Summary', fr: 'Résumé' },
    authors: { en: 'Authors', fr: 'Auteurs' },
    read: { en: 'Read the paper', fr: 'Lire l’article' },
    more: { en: 'Other publications', fr: 'Autres publications' },
    note: { en: 'Summary written for this site. The original abstract is on the paper’s page.', fr: 'Résumé rédigé pour ce site. L’abstract original est sur la page de l’article.' },
  },
  project: {
    back: { en: '← All projects', fr: '← Tous les projets' },
    stack: { en: 'Stack', fr: 'Stack' },
    links: { en: 'Links', fr: 'Liens' },
    other: { en: 'More projects', fr: 'Autres projets' },
    private: { en: 'Not public yet.', fr: 'Pas encore public.' },
  },
  blog: {
    kicker: { en: 'Blog', fr: 'Blog' },
    title: { en: 'Notes on what I build and find.', fr: 'Notes sur ce que je construis et trouve.' },
    sub: { en: 'Short posts on projects, research and agents.', fr: 'Des articles courts sur mes projets, la recherche et les agents.' },
    back: { en: '← All posts', fr: '← Tous les articles' },
    read: { en: 'Read', fr: 'Lire' },
    all: { en: 'All posts', fr: 'Tous les articles' },
    related: { en: 'Links', fr: 'Liens' },
    other: { en: 'Other posts', fr: 'Autres articles' },
  },
  footer: { en: 'Paul Barbaste · Paris, France', fr: 'Paul Barbaste · Paris, France' },
};

export type Experience = {
  period: T;
  org: string;
  role: T;
  text: T;
  url?: string;
};

export const experience: Experience[] = [
  {
    period: { en: '2026 — Present', fr: '2026 — aujourd’hui' },
    org: 'H Company',
    url: 'https://www.hcompany.ai',
    role: { en: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist', fr: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist' },
    text: {
      en: 'Turning H Company’s computer-use agents into working deployments for enterprise customers: scoping, architecture and security, hands-on building, and adoption once teams are live. Partner enablement on the Agent API.',
      fr: 'Je transforme les agents computer-use de H Company en déploiements concrets chez des clients grands comptes : cadrage, architecture et sécurité, développement, puis accompagnement des équipes une fois en production. Onboarding des partenaires sur l’Agent API.',
    },
  },
  {
    period: { en: '2025 — 2026', fr: '2025 — 2026' },
    org: 'Wavestone',
    url: 'https://www.wavestone.com',
    role: { en: 'Senior AI Applied Engineer (FDE) & AI Lab Tech Lead', fr: 'Senior AI Applied Engineer (FDE) & Tech Lead AI Lab' },
    text: {
      en: 'Designed and deployed agentic applications for energy and banking clients. Built the firm’s internal agentic platform and MCP server infrastructure, and co-authored the Agentic AI Playbook.',
      fr: 'Conception et déploiement d’applications agentiques pour des clients de l’énergie et de la banque. Construction de la plateforme agentique interne et de l’infrastructure de serveurs MCP, coauteur de l’Agentic AI Playbook.',
    },
  },
  {
    period: { en: '2021 — Present', fr: '2021 — aujourd’hui' },
    org: 'Inclusive Brains',
    url: 'https://github.com/inclusive-brains',
    role: { en: 'Co-founder & CTO → AI Researcher', fr: 'Cofondateur & CTO → Chercheur IA' },
    text: {
      en: 'Built Prometheus, a multimodal brain-computer interface combining real-time EEG classification with LLMs. It powered the exoskeleton at the Paris 2024 Olympic flame relay. Research collaboration with IBM on AI, quantum and neurotech.',
      fr: 'Création de Prometheus, une interface cerveau-machine multimodale qui combine classification EEG temps réel et LLM. Elle pilotait l’exosquelette du relais de la flamme olympique Paris 2024. Collaboration de recherche avec IBM sur l’IA, le quantique et les neurotechnologies.',
    },
  },
  {
    period: { en: '2023 — Present', fr: '2023 — aujourd’hui' },
    org: 'HEC Paris × École Polytechnique',
    role: { en: 'Head of Track — Neuroscience & AI', fr: 'Responsable de parcours — Neurosciences & IA' },
    text: {
      en: 'Designing and running the neuroscience & AI curriculum for graduate students: course design, lecturer coordination and supervision.',
      fr: 'Conception et pilotage du parcours neurosciences & IA pour les étudiants de master : maquette pédagogique, coordination des intervenants et encadrement.',
    },
  },
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  badge: T;
  tagline: T;
  summary: T;
  story: { en: string[]; fr: string[] };
  highlights?: { en: string[]; fr: string[] };
  stack: string[];
  links: { label: string; href: string }[];
  image?: ImageMetadata;
  gallery?: ImageMetadata[];
  accent: string;
  featured?: boolean;
  isPrivate?: boolean;
  context?: 'H Company' | 'Wavestone' | 'Inclusive Brains';
};

export const projects: Project[] = [
  {
    slug: 'blinking-sky',
    context: 'H Company',
    name: 'Blinking Sky',
    year: '2026',
    badge: { en: 'NASA Global Nominee 2026', fr: 'NASA Global Nominee 2026' },
    tagline: {
      en: 'See how the SPHEREx sky changes, and look for cold brown dwarfs.',
      fr: 'Voir comment le ciel de SPHEREx change, et chercher des naines brunes froides.',
    },
    summary: {
      en: 'A public web tool that reads real NASA SPHEREx images in the browser and blinks them across dates and colours to reveal what moves, changes brightness, or hides in the methane band.',
      fr: 'Un outil web public qui lit dans le navigateur les vraies images du télescope SPHEREx de la NASA et les fait clignoter entre dates et couleurs pour révéler ce qui bouge, change d’éclat ou se cache dans la bande du méthane.',
    },
    story: {
      en: [
        'Built for the NASA Space Apps Challenge 2026 (“Planet X and SPHEREx”). The browser finds every SPHEREx exposure covering a position, reads a small window of each from NASA’s public bucket and stacks them while you watch (about 170 exposures in a minute).',
        'Selected as a Global Nominee of the NASA Space Apps Challenge 2026, the second year in a row after The Astronomists in 2025.',
        'Blink across dates to see what moves; blink across colours (4 µm vs. the methane band) to see what an object is made of. A cold brown dwarf is bright in the first and almost gone in the second. The search surfaced twelve brown-dwarf candidates.',
        'One map covers three scales: the Solar System with 7,083 asteroids and comets, the Milky Way with 15,739 dwarfs, and 43,463 galaxies. A community review queue lists 382 sources nobody had examined in SPHEREx.',
      ],
      fr: [
        'Réalisé pour le NASA Space Apps Challenge 2026 (« Planet X and SPHEREx »). Le navigateur trouve toutes les poses SPHEREx qui couvrent une position, en lit une petite fenêtre depuis le bucket public de la NASA et les empile sous vos yeux (environ 170 poses en une minute).',
        'Sélectionné Global Nominee du NASA Space Apps Challenge 2026, pour la deuxième année consécutive après The Astronomists en 2025.',
        'Faire clignoter entre dates montre ce qui bouge ; entre couleurs (4 µm contre la bande du méthane), ce dont l’objet est fait. Une naine brune froide est brillante dans la première et presque invisible dans la seconde. La recherche a fait ressortir douze candidates.',
        'Une seule carte couvre trois échelles : le Système solaire avec 7 083 astéroïdes et comètes, la Voie lactée avec 15 739 naines, et 43 463 galaxies. Une file de revue communautaire liste 382 sources jamais examinées dans SPHEREx.',
      ],
    },
    highlights: {
      en: ['12 brown-dwarf candidates', '1.6 M SPHEREx images indexed', 'Reads NASA data live in the browser'],
      fr: ['12 candidates naines brunes', '1,6 M d’images SPHEREx indexées', 'Lit les données NASA en direct dans le navigateur'],
    },
    stack: ['TypeScript', 'Next.js', 'FITS in the browser', 'NASA SPHEREx', 'WISE'],
    links: [
      { label: 'Live demo', href: 'https://blinking-sky.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Paulhb7/blinking-sky' },
    ],
    image: blinkingSky,
    gallery: [blinkingSky2],
    accent: '#7dd3fc',
    featured: true,
  },
  {
    slug: 'h-astronomist',
    context: 'H Company',
    name: 'H.Astronomist',
    year: '2026',
    badge: { en: 'Winner, H Company internal hackathon', fr: 'Vainqueur du hackathon interne H Company' },
    tagline: {
      en: 'A thousand Holo agents searching public telescope data for new planets and hidden galaxies.',
      fr: 'Mille agents Holo qui cherchent de nouvelles planètes et des galaxies cachées dans des données de télescopes publiques.',
    },
    summary: {
      en: 'I found one planet candidate and one hidden galaxy by hand in public telescope data, then gave the method to a thousand Holo 4 agents. Result: 3 new planet candidates and 465 candidate galaxies behind the Milky Way. Winner of H Company’s internal hackathon.',
      fr: 'J’ai trouvé à la main une candidate planète et une galaxie cachée dans des données de télescopes publiques, puis j’ai confié la méthode à mille agents Holo 4. Résultat : 3 nouvelles candidates planètes et 465 candidates galaxies derrière la Voie lactée. Vainqueur du hackathon interne de H Company.',
    },
    story: {
      en: [
        'Forward deployed engineers learn a task next to an expert, by hand, then scale it with agents. H.Astronomist applies that to the night sky. By hand, I found a second planet candidate around TOI-2215, a star 231 light-years away (a 0.047% dip every 2.2 days, visible only once 37 passages are stacked), and Hermes, an edge-on spiral galaxy 270 million light-years away, half hidden behind a star of our own Galaxy.',
        'Then the method became a checklist for 1,000 Holo 4 agents launched through H’s Agents API. In under three hours they searched 10,409 planetary systems for $192, found the known planets again, and brought back two more candidates (TOI-2289 and TOI-6871). Behind the Milky Way, each of 12,284 FAST hydrogen sources got three independent looks; 465 candidate galaxies survived every check.',
        'The project won H Company’s internal hackathon. The full story is on H Company’s newsroom, and the data, fits and code are public on Zenodo.',
      ],
      fr: [
        'Un forward deployed engineer apprend une tâche aux côtés d’un expert, à la main, puis la passe à l’échelle avec des agents. H.Astronomist applique cette idée au ciel. À la main, j’ai trouvé une deuxième candidate planète autour de TOI-2215, une étoile à 231 années-lumière (un creux de 0,047 % tous les 2,2 jours, visible seulement en empilant 37 passages), et Hermes, une galaxie spirale vue par la tranche à 270 millions d’années-lumière, à moitié cachée derrière une étoile de notre Galaxie.',
        'La méthode est ensuite devenue une checklist pour 1 000 agents Holo 4 lancés via l’Agents API de H. En moins de trois heures, ils ont fouillé 10 409 systèmes planétaires pour 192 $, retrouvé les planètes connues et rapporté deux nouvelles candidates (TOI-2289 et TOI-6871). Derrière la Voie lactée, chacune des 12 284 sources d’hydrogène de FAST a eu trois regards indépendants ; 465 candidates galaxies ont passé tous les tests.',
        'Le projet a gagné le hackathon interne de H Company. L’histoire complète est sur le newsroom de H Company, et les données, ajustements et code sont publics sur Zenodo.',
      ],
    },
    highlights: {
      en: ['3 new planet candidates', '465 candidate galaxies', '10,409 systems searched for $192'],
      fr: ['3 nouvelles candidates planètes', '465 candidates galaxies', '10 409 systèmes fouillés pour 192 $'],
    },
    stack: ['Holo 4 agents', 'H Agents API', 'NASA TESS', 'FAST', 'Pan-STARRS', 'Python'],
    links: [
      { label: 'Article on H Company', href: 'https://hcompany.ai/newsroom/a-thousand-pairs-of-eyes' },
      { label: 'Blog post', href: '/blog/a-planet-and-a-galaxy-by-hand/' },
      { label: 'Zenodo: planets', href: 'https://doi.org/10.5281/zenodo.24033274' },
      { label: 'Zenodo: Hermes', href: 'https://doi.org/10.5281/zenodo.24031982' },
      { label: 'Zenodo: galaxies', href: 'https://doi.org/10.5281/zenodo.24031885' },
    ],
    accent: '#c4b5fd',
  },
  {
    slug: 'prometheus-bci',
    context: 'Inclusive Brains',
    name: 'Prometheus BCI',
    year: '2024',
    badge: { en: 'Paris 2024 Olympic flame', fr: 'Flamme olympique Paris 2024' },
    tagline: {
      en: 'The open-source brain-computer interface used at the Paris 2024 torch relay.',
      fr: 'L’interface cerveau-machine open source utilisée au relais de la flamme de Paris 2024.',
    },
    summary: {
      en: 'Multimodal BCI turning EEG, eye movements and facial expressions into commands. It let Nathalie Labrégère carry the Paris 2024 flame with an exoskeleton.',
      fr: 'BCI multimodale qui transforme EEG, mouvements des yeux et expressions du visage en commandes. Elle a permis à Nathalie Labrégère de porter la flamme de Paris 2024 avec un exosquelette.',
    },
    story: {
      en: [
        'Prometheus is the adaptive neurotech platform I built as CTO of Inclusive Brains. It reads several signals at once (EEG, eye movements, facial expressions) and turns them into commands for a device, in real time.',
        'At the Paris 2024 Olympic torch relay, Prometheus controlled the exoskeleton that let Nathalie Labrégère carry the flame using only facial expressions and brainwaves. The same platform enabled the first mind-written tweet and the first parliamentary amendment written by thought in France.',
        'The work led to a US patent on hardware-agnostic multimodal BCIs powered by generative AI, and to a research collaboration with IBM on AI, quantum computing and neurotechnology.',
      ],
      fr: [
        'Prometheus est la plateforme neurotech adaptative que j’ai construite comme CTO d’Inclusive Brains. Elle lit plusieurs signaux à la fois (EEG, mouvements des yeux, expressions du visage) et les transforme en temps réel en commandes pour un appareil.',
        'Au relais de la flamme olympique de Paris 2024, Prometheus pilotait l’exosquelette qui a permis à Nathalie Labrégère de porter la flamme par ses seules expressions faciales et ses ondes cérébrales. La même plateforme a permis le premier tweet et le premier amendement parlementaire écrits par la pensée en France.',
        'Ce travail a donné un brevet américain sur les BCI multimodales indépendantes du matériel, propulsées par l’IA générative, et une collaboration de recherche avec IBM sur l’IA, le calcul quantique et les neurotechnologies.',
      ],
    },
    stack: ['Python', 'EEG', 'Riemannian geometry', 'Timeflux', 'LLMs', 'Real-time ML'],
    links: [{ label: 'GitHub', href: 'https://github.com/inclusive-brains/prometheus-bci' }],
    accent: '#ff7a59',
    featured: true,
  },
  {
    slug: 'orphafold',
    context: 'Wavestone',
    name: 'OrphaFold',
    year: '2026',
    badge: { en: 'Google DeepMind — Top 10 winner', fr: 'Google DeepMind — lauréat Top 10' },
    tagline: {
      en: 'Four agents that look for drug-repurposing leads for rare diseases.',
      fr: 'Quatre agents qui cherchent des pistes de repositionnement de médicaments pour les maladies rares.',
    },
    summary: {
      en: 'Four Gemini agents combine Orphanet, PubMed, ClinVar and AlphaFold structures to surface drug-repurposing hypotheses for rare diseases. Top 10 among ~35,000 developers.',
      fr: 'Quatre agents Gemini croisent Orphanet, PubMed, ClinVar et les structures AlphaFold pour proposer des pistes de repositionnement de médicaments. Top 10 sur ~35 000 développeurs.',
    },
    story: {
      en: [
        '300 million people live with a rare disease, and 95% of the 7,000+ conditions have no approved treatment. Knowledge exists, but it is scattered across databases nobody reads together.',
        'OrphaFold orchestrates four agents that enrich a disease in real time from Orphanet, PubMed and ClinVar, then use AlphaFold protein structures to compare binding pockets and 3D folds, looking for existing drugs that might fit a rare protein.',
        'It won a Top 10 place at the Google DeepMind Gemini 3 hackathon, among roughly 35,000 developers. It is a research prototype for geneticists, not a clinical tool.',
      ],
      fr: [
        '300 millions de personnes vivent avec une maladie rare, et 95 % des plus de 7 000 pathologies n’ont aucun traitement approuvé. Le savoir existe, mais il est éparpillé dans des bases que personne ne lit ensemble.',
        'OrphaFold orchestre quatre agents qui enrichissent une maladie en temps réel à partir d’Orphanet, PubMed et ClinVar, puis utilisent les structures de protéines AlphaFold pour comparer poches de liaison et repliements 3D, à la recherche de médicaments existants compatibles avec une protéine rare.',
        'Le projet a été lauréat Top 10 du hackathon Google DeepMind Gemini 3, parmi environ 35 000 développeurs. C’est un prototype de recherche pour généticiens, pas un outil clinique.',
      ],
    },
    stack: ['TypeScript', 'React', 'Gemini 3', 'AlphaFold DB', 'Orphanet', 'PubMed', 'ClinVar'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Paulhb7/orphafold' },
      { label: 'Devpost', href: 'https://devpost.com/software/orphafold' },
      { label: 'Demo video', href: 'https://youtu.be/W7CqQGy8dt0' },
    ],
    image: orphafold,
    gallery: [orphafold2],
    accent: '#a78bfa',
    featured: true,
  },
  {
    slug: 'project-atlas',
    context: 'H Company',
    name: 'Project Atlas',
    year: '2026',
    badge: { en: 'WebGPU · Three.js', fr: 'WebGPU · Three.js' },
    tagline: {
      en: 'A browser atlas of the Universe, from a planet’s surface to the cosmic microwave background.',
      fr: 'Un atlas de l’Univers dans le navigateur, de la surface d’une planète au fond diffus cosmologique.',
    },
    summary: {
      en: 'A browser atlas of the Universe in Three.js WebGPU: eight connected scales, guided journeys, free flight, and planetary surfaces to explore on foot.',
      fr: 'Un atlas de l’Univers dans le navigateur en Three.js WebGPU : huit échelles reliées, voyages guidés, vol libre et surfaces planétaires à explorer à pied.',
    },
    story: {
      en: [
        'Atlas tries to make the scale of the Universe intuitive by letting you travel through it. You start beside Earth, pull back to the Milky Way, then out to the cosmic web: eight connected views, from kilometres to billions of light-years.',
        'Land on Mars and walk up to Curiosity in Gale crater on real HiRISE relief, follow a guided journey to TRAPPIST-1 or a black hole, or watch the night sky drift through time with measured stellar motions and precession.',
        'Every view says what is measured, what is estimated and what is imagined. It ships with 867,265 stars, 6,417 confirmed exoplanets and 43,463 galaxies from public catalogs.',
      ],
      fr: [
        'Atlas cherche à rendre l’échelle de l’Univers intuitive en le faisant parcourir. On part à côté de la Terre, on recule jusqu’à la Voie lactée, puis jusqu’à la toile cosmique : huit vues reliées, du kilomètre aux milliards d’années-lumière.',
        'On peut se poser sur Mars et marcher jusqu’à Curiosity dans le cratère Gale sur un vrai relief HiRISE, suivre un voyage guidé vers TRAPPIST-1 ou un trou noir, ou regarder le ciel nocturne dériver dans le temps avec les mouvements stellaires mesurés et la précession.',
        'Chaque vue dit ce qui est mesuré, estimé ou imaginé. L’atlas embarque 867 265 étoiles, 6 417 exoplanètes confirmées et 43 463 galaxies issues de catalogues publics.',
      ],
    },
    highlights: {
      en: ['867,265 stars', '6,417 exoplanets', '43,463 galaxies'],
      fr: ['867 265 étoiles', '6 417 exoplanètes', '43 463 galaxies'],
    },
    stack: ['Next.js', 'React', 'Three.js WebGPU', 'AT-HYG', 'NASA Exoplanet Archive', 'HiRISE'],
    links: [],
    accent: '#f0abfc',
    isPrivate: true,
  },
  {
    slug: 'the-astronomists',
    context: 'Wavestone',
    name: 'The Astronomists',
    year: '2025',
    badge: { en: 'NASA Global Nominee — top 1%', fr: 'NASA Global Nominee — top 1 %' },
    tagline: {
      en: 'Two AI agents that help classify exoplanet candidates.',
      fr: 'Deux agents IA qui aident à classer des candidates exoplanètes.',
    },
    summary: {
      en: 'Agents that combine ML models, NASA archives and the literature to classify exoplanet candidates from Kepler, K2 and TESS. Built in 48 hours.',
      fr: 'Des agents qui combinent modèles de ML, archives NASA et littérature scientifique pour classer les candidates exoplanètes de Kepler, K2 et TESS. Construit en 48 heures.',
    },
    story: {
      en: [
        'Kepler, K2 and TESS produced huge datasets, but exoplanet identification is still slow and mostly manual, because each mission uses different formats, features and noise levels.',
        'The Astronomists pairs two agents: “Grace Hopper” analyses new candidates with ML predictions and light-curve models, “Johannes Kepler” explores confirmed planets and cross-checks the NASA Exoplanet Archive and arXiv. NASA Eyes renders the systems in 3D.',
        'Selected as a Global Nominee of the NASA Space Apps Challenge 2025 (top 1% of 105,000+ participants).',
      ],
      fr: [
        'Kepler, K2 et TESS ont produit d’immenses jeux de données, mais l’identification d’exoplanètes reste lente et surtout manuelle, car chaque mission a ses formats, ses variables et son bruit.',
        'The Astronomists associe deux agents : « Grace Hopper » analyse les nouvelles candidates avec des prédictions ML et des modèles de courbes de lumière, « Johannes Kepler » explore les planètes confirmées et recoupe la NASA Exoplanet Archive et arXiv. NASA Eyes affiche les systèmes en 3D.',
        'Sélectionné Global Nominee du NASA Space Apps Challenge 2025 (top 1 % de plus de 105 000 participants).',
      ],
    },
    stack: ['Python', 'TypeScript', 'Scikit-learn', 'CNN light curves', 'NASA APIs', 'AI agents'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Paulhb7/the-astronomists-nasa-space-app-challenge-2025' },
      { label: 'Demo video', href: 'https://www.youtube.com/watch?v=imL7TtxZxIg' },
    ],
    image: astronomists,
    gallery: [astronomists2],
    accent: '#60a5fa',
  },
  {
    slug: 'climate-ai-hive',
    context: 'Wavestone',
    name: 'Climate AI Hive',
    year: '2025',
    badge: { en: 'IBM — 1st place', fr: 'IBM — 1re place' },
    tagline: {
      en: 'Climate adaptation plans for cities, written by three agents.',
      fr: 'Des plans d’adaptation climatique pour les villes, rédigés par trois agents.',
    },
    summary: {
      en: 'Three BeeAI agents on IBM watsonx turn UN SDG 11 data and IPCC science into city-specific climate action plans in minutes. 1st place among ~5,000 developers.',
      fr: 'Trois agents BeeAI sur IBM watsonx transforment les données ODD 11 de l’ONU et la science du GIEC en plans d’action climat par ville, en quelques minutes. 1re place sur ~5 000 développeurs.',
    },
    story: {
      en: [
        'Cities need to adapt to climate change with limited resources, but climate data is fragmented and assessments take months. Thousands of proven solutions stay invisible, and funding is lost for lack of SDG alignment.',
        'Climate AI Hive runs three specialised agents on IBM watsonx with Granite models and the BeeAI framework. Together they produce a city-specific resilience report with projections, recommendations and SDG 11 compliance metrics.',
        'Winner of the IBM TechXchange 2025 AI Agent Hackathon, among about 5,000 developers.',
      ],
      fr: [
        'Les villes doivent s’adapter au changement climatique avec peu de moyens, mais les données climat sont éparpillées et les diagnostics prennent des mois. Des milliers de solutions éprouvées restent invisibles, et des financements sont perdus faute d’alignement avec les ODD.',
        'Climate AI Hive fait tourner trois agents spécialisés sur IBM watsonx avec les modèles Granite et le framework BeeAI. Ensemble, ils produisent un rapport de résilience propre à chaque ville, avec projections, recommandations et indicateurs ODD 11.',
        'Vainqueur du hackathon IBM TechXchange 2025 AI Agents, parmi environ 5 000 développeurs.',
      ],
    },
    stack: ['Python', 'IBM watsonx', 'Granite', 'BeeAI', 'Multi-agent'],
    links: [{ label: 'GitHub', href: 'https://github.com/Paulhb7/climate-ai-hive-sdg11' }],
    accent: '#4ade80',
  },
  {
    slug: 'sentinel-one',
    context: 'Wavestone',
    name: 'Sentinel One',
    year: '2025',
    badge: { en: 'Hugging Face — 2nd place', fr: 'Hugging Face — 2e place' },
    tagline: {
      en: 'An agentic security platform built on MCP.',
      fr: 'Une plateforme de sécurité agentique construite sur MCP.',
    },
    summary: {
      en: 'Agents and MCP servers that help security teams investigate and respond. Silver medal at the Hugging Face MCP & Agents hackathon; live on Hugging Face Spaces.',
      fr: 'Des agents et des serveurs MCP qui aident les équipes sécurité à enquêter et à réagir. Médaille d’argent au hackathon Hugging Face MCP & Agents ; en ligne sur Hugging Face Spaces.',
    },
    story: {
      en: [
        'Sentinel One explores what an agentic security assistant looks like when every capability is exposed as an MCP server: agents call tools to gather context, investigate and propose responses.',
        'Built with the Wavestone agentic AI team, it won 2nd place at the Hugging Face MCP & Agents hackathon among thousands of teams worldwide.',
      ],
      fr: [
        'Sentinel One explore ce que devient un assistant de sécurité agentique quand chaque capacité est exposée sous forme de serveur MCP : les agents appellent des outils pour réunir le contexte, enquêter et proposer des réponses.',
        'Construit avec l’équipe IA agentique de Wavestone, il a obtenu la 2e place du hackathon Hugging Face MCP & Agents parmi des milliers d’équipes.',
      ],
    },
    stack: ['Python', 'MCP', 'Gradio', 'AI agents'],
    links: [{ label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/Wavestone-AgenticAI-Team/Sentinel_One' }],
    accent: '#fbbf24',
  },
  {
    slug: 'jedi',
    name: 'JEDI',
    year: '2019',
    badge: { en: 'My first BCI · 2019–2020', fr: 'Ma première BCI · 2019–2020' },
    tagline: {
      en: 'An EEG headset to steer a BB-8 droid by thought.',
      fr: 'Un casque EEG pour piloter un droïde BB-8 par la pensée.',
    },
    summary: {
      en: 'My first brain-computer interface: a consumer EEG headset that tells a neutral state from a mental command, and drives a small BB-8 droid with it. It led to Inclusive Brains.',
      fr: 'Ma première interface cerveau-machine : un casque EEG grand public qui distingue un état neutre d’une commande mentale, et pilote avec elle un petit droïde BB-8. C’est ce projet qui a mené à Inclusive Brains.',
    },
    story: {
      en: [
        'In 2018 I watched Rodrigo Hübner Mendes, who is quadriplegic, drive a Formula 1 car with a brain-computer interface. I wanted to understand how that worked, so I started building one myself.',
        'JEDI used a consumer EEG headset to separate a neutral state from a mental command, and turned that command into movement for a small BB-8 droid. Getting a first prototype that worked reliably took a long time, and the project was covered by local press and by M6.',
        'During the X-Entrepreneur master at HEC Paris and École Polytechnique, the project turned into something more serious: it is the starting point of Inclusive Brains and, later, of Prometheus BCI.',
      ],
      fr: [
        'En 2018, j’ai vu Rodrigo Hübner Mendes, tétraplégique, piloter une Formule 1 grâce à une interface cerveau-machine. J’ai voulu comprendre comment ça marchait, alors j’ai commencé à en construire une.',
        'JEDI utilisait un casque EEG grand public pour distinguer un état neutre d’une commande mentale, et transformait cette commande en mouvement pour un petit droïde BB-8. Obtenir un premier prototype fiable a pris du temps, et le projet a été couvert par la presse locale et par M6.',
        'Pendant le master X-Entrepreneur d’HEC Paris et de l’École polytechnique, le projet est devenu plus sérieux : c’est le point de départ d’Inclusive Brains, puis de Prometheus BCI.',
      ],
    },
    stack: ['EEG', 'Consumer BCI headset', 'Python', 'Robotics'],
    links: [{ label: 'HEC Stories', href: 'https://hecstories.fr/en/paul-barbaste-m-21-en-pleine-neuro-science-fiction/' }],
    accent: '#fde68a',
  },
];

export type Award = { rank: T; year: string; title: string; org: string; text: T; group: 'code' | 'grant'; href?: string };

export const awards: Award[] = [
  { group: 'code', rank: { en: 'Winner', fr: 'Vainqueur' }, year: '2026', title: 'Internal hackathon', org: 'H Company', text: { en: 'Won with H.Astronomist: Holo agents searching public telescope data for planets and hidden galaxies.', fr: 'Gagné avec H.Astronomist : des agents Holo qui cherchent planètes et galaxies cachées dans des données de télescopes publiques.' } },
  { group: 'code', rank: { en: 'Top 10 winner', fr: 'Lauréat Top 10' }, year: '2026', title: 'Gemini 3 Hackathon', org: 'Google DeepMind', text: { en: 'Among ~35,000 developers with OrphaFold, a multi-agent catalyst for orphan diseases.', fr: 'Parmi ~35 000 développeurs avec OrphaFold, un catalyseur multi-agents pour les maladies orphelines.' } },
  { group: 'code', rank: { en: '1st place', fr: '1re place' }, year: '2025', title: 'TechXchange AI Agent Hackathon', org: 'IBM', text: { en: 'Among ~5,000 developers with Climate AI Hive, a multi-agent platform for sustainable cities.', fr: 'Parmi ~5 000 développeurs avec Climate AI Hive, une plateforme multi-agents pour les villes durables.' } },
  { group: 'code', rank: { en: '2nd place', fr: '2e place' }, year: '2025', title: 'MCP & Agents Hackathon', org: 'Hugging Face', text: { en: 'Silver medal with Sentinel One, an enterprise agentic security platform.', fr: 'Médaille d’argent avec Sentinel One, une plateforme de sécurité agentique.' } },
  { group: 'code', rank: { en: 'Global Nominee', fr: 'Global Nominee' }, year: '2026', title: 'Space Apps Challenge', org: 'NASA', text: { en: 'Second year in a row, with Blinking Sky (team 102 Colours), a browser tool for NASA SPHEREx images.', fr: 'Deuxième année consécutive, avec Blinking Sky (équipe 102 Colours), un outil web pour les images SPHEREx de la NASA.' }, href: 'https://www.spaceappschallenge.org/2026/find-a-team/apolo-xxi/' },
  { group: 'code', rank: { en: 'Global Nominee', fr: 'Global Nominee' }, year: '2025', title: 'Space Apps Challenge', org: 'NASA', text: { en: 'Top 1% of 105,000+ participants with The Astronomists.', fr: 'Top 1 % de plus de 105 000 participants avec The Astronomists.' } },
  { group: 'code', rank: { en: 'Finalist', fr: 'Finaliste' }, year: '2025', title: 'Call for Code', org: 'United Nations · IBM', text: { en: 'Finalist among 50,000+ participants with an AI climate agent.', fr: 'Finaliste parmi plus de 50 000 participants avec un agent IA pour le climat.' } },
  { group: 'grant', rank: { en: 'Laureate', fr: 'Lauréat' }, year: '2026', title: 'Les 40 qui (re)créent du lien', org: 'Institut Choiseul', href: 'https://www.choiseul.info/palmares/les-40-qui-recreent-du-lien-2026/', text: { en: 'One of 40 under-40s strengthening social ties across France, for building accessibility through open source and agentic AI.', fr: 'Parmi les 40 moins de 40 ans qui renforcent le lien en France, pour l’accessibilité par l’open source et l’IA agentique.' } },
  { group: 'grant', rank: { en: 'Top 100', fr: 'Top 100' }, year: '2024', title: 'French Inventors — AI', org: 'Le Point', text: { en: 'Listed among France’s top 100 inventors in AI for the Inclusive Brains BCIs.', fr: 'Classé parmi les 100 inventeurs français de l’IA pour les BCI d’Inclusive Brains.' } },
  { group: 'grant', rank: { en: 'Two awards', fr: 'Deux prix' }, year: '2023', title: 'Trophée Handitech', org: 'Bpifrance', text: { en: 'Two awards for Inclusive Brains’ work on accessibility for people with disabilities.', fr: 'Deux prix pour le travail d’Inclusive Brains sur l’accessibilité des personnes en situation de handicap.' } },
  { group: 'grant', rank: { en: 'Laureate', fr: 'Lauréat' }, year: '2023', title: 'X-GRANT High Impact & X-IMPACT Tech', org: 'Fondation Polytechnique', text: { en: 'Research grant for Inclusive Brains’ BCI platform for disability inclusion.', fr: 'Bourse de recherche pour la plateforme BCI d’Inclusive Brains au service du handicap.' } },
  { group: 'grant', rank: { en: 'Laureate', fr: 'Lauréat' }, year: '2022', title: 'Prix Coup de Pouce', org: 'HEC · Fondation Le Roch', text: { en: 'HEC Paris entrepreneurship prize for the early stage of Inclusive Brains.', fr: 'Prix entrepreneuriat HEC Paris pour les débuts d’Inclusive Brains.' } },
];

export type Press = { outlet: string; date: string; title: string; href: string };

export const press: Press[] = [
  { outlet: 'Choiseul Magazine', date: '2026', title: '« La recherche en neurotechnologies a largement fonctionné en archipel »', href: 'https://www.choiseul-magazine.fr/2026/10/06/paul-barbaste-inclusive-brains-la-recherche-en-neurotechnologies-a-largement-fonctionne-en-archipel/' },
  { outlet: 'IBM Newsroom', date: '2025', title: 'IBM × Inclusive Brains — AI, quantum and neurotech for brain-machine interfaces', href: 'https://newsroom.ibm.com/2025-06-03-ibm-and-inclusive-brains-bring-together-ai,-quantum-and-neurotechnologies-to-improve-the-understanding-of-brain-machine-interfaces' },
  { outlet: 'The National', date: '2025', title: 'IBM and Inclusive Brains team up to develop mind-controlled computing', href: 'https://www.thenationalnews.com/business/2025/06/03/ibm-and-inclusive-brains-team-up-to-develop-mind-controlled-computing/' },
  { outlet: 'HEC Stories', date: '2024', title: 'Paul Barbaste — deep into neuro science-fiction', href: 'https://hecstories.fr/en/paul-barbaste-m-21-en-pleine-neuro-science-fiction/' },
  { outlet: 'Allianz Trade', date: '2024', title: 'Prometheus — a mind-controlled keyboard for workplace inclusion', href: 'https://www.allianz-trade.com/en_global/news-insights/news/mind-controlled-keyboard.html' },
  { outlet: 'Université de Strasbourg', date: '2024', title: 'Paul Barbaste — la force de l’IA est avec lui', href: 'https://www.unistra.fr/actualites-unistra/vie-des-campus/paul-barbaste-la-force-de-lia-est-avec-lui' },
  { outlet: 'Fondation Le Roch', date: '2023', title: 'Portrait d’entrepreneur — Paul Barbaste', href: 'https://fondationleroch-lesmousquetaires.org/portraits-entrepreneurs/paul-barbaste/' },
];

export type Author = { name: string; affiliation?: string };

export type Publication = {
  year: string;
  kind: T;
  title: string;
  venue: string;
  authors?: string;
  href?: string;
  links?: { label: string; href: string }[];
  note?: T;
  // scientific papers get their own page
  slug?: string;
  date?: string;
  authorList?: Author[];
  summary?: { en: string[]; fr: string[] };
  keyPoints?: { en: string[]; fr: string[] };
  topic?: T;
};

const PB: Author = { name: 'Paul Barbaste' };

export const publications: Publication[] = [
  {
    slug: 'harness-engineering',
    year: '2026', date: '2026-07-15', kind: { en: 'Preprint', fr: 'Preprint' },
    topic: { en: 'AI agents', fr: 'Agents IA' },
    title: 'Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems',
    venue: 'arXiv 2609.00006 · cs.SE', authors: 'P. Barbaste, T. Darrigol, G. Vu, T. Wiltberger',
    authorList: [PB, { name: 'Tristan Darrigol' }, { name: 'Germain Vu' }, { name: 'Tom Wiltberger' }],
    href: 'https://arxiv.org/abs/2609.00006',
    links: [{ label: 'alphaXiv', href: 'https://www.alphaxiv.org/abs/2609.00006' }],
    note: { en: '#3 on alphaXiv in Multiagent systems, July 2026', fr: 'N°3 sur alphaXiv en Multiagent systems, juillet 2026' },
    summary: {
      en: [
        'An AI agent is a model plus a harness: the runtime that connects the model to the world through a loop, tools, context management, safety controls, orchestration and extensions. This paper studies that runtime by reading the source code of eleven production coding agents: Claude Code, Codex CLI, Gemini CLI, Mistral Vibe, OpenHands, Aider, Mini-SWE-Agent, Hermes, Pi, OpenCode and OpenClaw, with the Omnigent meta-harness as a point of comparison.',
        'It splits a harness into seven subsystems, compares how each agent implements them, and derives 13 cross-cutting observations and 29 recurring design patterns. Two things are missing everywhere, across about four million lines of code: no runtime uses a general-purpose agent framework, and none retrieves code with vector embeddings. Skills (SKILL.md) are now slightly more common than MCP.',
        'The first eight agents were studied again three months after a first edition in April 2026, so the paper also tracks how the same harnesses changed over one quarter. Its conclusion: in the first half of 2026, the coding harness went from tool to platform. It ends with 18 design recommendations and a 90-line minimal harness.',
      ],
      fr: [
        'Un agent IA, c’est un modèle plus un harness : le runtime qui relie le modèle au monde par une boucle, des outils, la gestion du contexte, des garde-fous, l’orchestration et des extensions. Cet article étudie ce runtime en lisant le code source de onze agents de code en production : Claude Code, Codex CLI, Gemini CLI, Mistral Vibe, OpenHands, Aider, Mini-SWE-Agent, Hermes, Pi, OpenCode et OpenClaw, avec le méta-harness Omnigent comme point de comparaison.',
        'Il découpe un harness en sept sous-systèmes, compare la façon dont chaque agent les implémente, et en tire 13 observations transversales et 29 patterns de conception récurrents. Deux choses manquent partout, sur environ quatre millions de lignes de code : aucun runtime n’utilise de framework d’agents généraliste, et aucun ne retrouve le code par embeddings vectoriels. Les skills (SKILL.md) sont désormais un peu plus répandues que MCP.',
        'Les huit premiers agents ont été réétudiés trois mois après une première édition d’avril 2026 : l’article suit donc aussi l’évolution des mêmes harness sur un trimestre. Sa conclusion : au premier semestre 2026, le harness de code est passé du statut d’outil à celui de plateforme. Il se termine par 18 recommandations de conception et un harness minimal de 90 lignes.',
      ],
    },
    keyPoints: {
      en: ['11 production coding agents', '~4M lines of code read', '29 design patterns', '18 recommendations'],
      fr: ['11 agents de code en production', '~4 M de lignes de code lues', '29 patterns de conception', '18 recommandations'],
    },
  },
  {
    slug: 'eeg-motor-imagery-portfolios',
    year: '2026', date: '2026-07-24', kind: { en: 'Preprint', fr: 'Preprint' },
    topic: { en: 'Brain-computer interfaces', fr: 'Interfaces cerveau-machine' },
    title: 'Subject-Level Heterogeneity in EEG Motor Imagery Decoding: A Large-Scale Benchmark and Portfolio-Based Reduction of the Search Space',
    venue: 'arXiv 2607.22778 · q-bio.NC', authors: 'X. Vasques, P. Barbaste, O. Oullier',
    authorList: [{ name: 'Xavier Vasques' }, PB, { name: 'Olivier Oullier' }],
    href: 'https://arxiv.org/abs/2607.22778',
    summary: {
      en: [
        'Decoding motor imagery from EEG is hard because people differ so much. This study benchmarks a wide range of decoding pipelines on three public datasets (Cho2017, PhysionetMI, Zhou2016), in a common MOABB setting and two frequency bands.',
        'Covariance tangent-space projection and Common Spatial Patterns are the strongest families, but their order depends on the dataset, and averages hide large differences between people: 42 different best pipelines for the 52 subjects of Cho2017, and 93 for the 109 subjects of PhysionetMI.',
        'The benchmark is then used to build small portfolios of K pipelines. A simple ranking-based heuristic gives the best trade-off: with 12 pipelines, a portfolio keeps 96.5% and 90.0% of the best achievable accuracy on the two largest datasets, which makes per-user personalization practical.',
      ],
      fr: [
        'Décoder l’imagerie motrice à partir de l’EEG est difficile parce que les individus diffèrent beaucoup. Cette étude compare un large éventail de pipelines de décodage sur trois jeux de données publics (Cho2017, PhysionetMI, Zhou2016), dans un cadre MOABB commun et sur deux bandes de fréquence.',
        'La projection dans l’espace tangent des covariances et les Common Spatial Patterns sont les familles les plus performantes, mais leur ordre dépend du jeu de données, et les moyennes masquent de grandes différences entre personnes : 42 meilleurs pipelines différents pour les 52 sujets de Cho2017, et 93 pour les 109 sujets de PhysionetMI.',
        'Le benchmark sert ensuite à construire de petits portefeuilles de K pipelines. Une heuristique simple fondée sur le classement offre le meilleur compromis : avec 12 pipelines, un portefeuille conserve 96,5 % et 90,0 % de la meilleure précision atteignable sur les deux plus grands jeux de données, ce qui rend la personnalisation par utilisateur réaliste.',
      ],
    },
    keyPoints: {
      en: ['165 participants, 3 datasets', '93 best pipelines for 109 subjects', '12 pipelines keep up to 96.5% of the optimum'],
      fr: ['165 participants, 3 jeux de données', '93 meilleurs pipelines pour 109 sujets', '12 pipelines gardent jusqu’à 96,5 % de l’optimum'],
    },
  },
  {
    slug: 'friedman-nemenyi-eeg-benchmark',
    year: '2026', date: '2026-06-23', kind: { en: 'Preprint', fr: 'Preprint' },
    topic: { en: 'Brain-computer interfaces', fr: 'Interfaces cerveau-machine' },
    title: 'Average Rankings Mask Per-Subject Optimality: A Friedman-Nemenyi Benchmark of EEG Motor-Imagery BCI Decoders',
    venue: 'arXiv 2606.24394 · cs.HC', authors: 'X. Vasques, P. Barbaste, O. Oullier',
    authorList: [{ name: 'Xavier Vasques' }, PB, { name: 'Olivier Oullier' }],
    href: 'https://arxiv.org/abs/2606.24394',
    summary: {
      en: [
        'Is there one EEG decoding pipeline that is best for everyone? This paper tests that claim in its easiest form, where each model is trained and tested within a single session of a single participant.',
        'Across 1,056 decoding configurations and more than 340,000 subject-level fits on three public motor-imagery datasets, it applies the standard statistics for comparing classifiers (Friedman, Nemenyi and Wilcoxon tests). Tangent-space and CSP methods lead on average, but on the largest cohort they are statistically indistinguishable.',
        'Per person, the single best pipeline is optimal for only 35% of PhysionetMI participants, and choosing a pipeline per participant adds about seven accuracy points. Even in the easiest setting no pipeline dominates, which argues for participant-aware model selection rather than one universal decoder.',
      ],
      fr: [
        'Existe-t-il un pipeline de décodage EEG meilleur pour tout le monde ? Cet article teste cette idée dans sa version la plus favorable, où chaque modèle est entraîné et testé au sein d’une seule session d’un seul participant.',
        'Sur 1 056 configurations de décodage et plus de 340 000 entraînements par sujet, sur trois jeux de données publics d’imagerie motrice, il applique les tests statistiques de référence pour comparer des classifieurs (Friedman, Nemenyi et Wilcoxon). Les méthodes d’espace tangent et CSP arrivent en tête en moyenne, mais sur la plus grande cohorte elles sont statistiquement indiscernables.',
        'Individuellement, le meilleur pipeline unique n’est optimal que pour 35 % des participants de PhysionetMI, et choisir un pipeline par participant fait gagner environ sept points de précision. Même dans le cas le plus simple, aucun pipeline ne domine : un argument pour une sélection de modèle adaptée à chaque participant plutôt qu’un décodeur universel.',
      ],
    },
    keyPoints: {
      en: ['1,056 configurations', '340,000+ subject-level fits', '+7 accuracy points with per-person selection'],
      fr: ['1 056 configurations', '340 000+ entraînements par sujet', '+7 points de précision avec un choix par personne'],
    },
  },
  {
    slug: 'consciousness-assessment-neuroadaptive-ai',
    year: '2026', date: '2026-03', kind: { en: 'Journal', fr: 'Revue' },
    topic: { en: 'Clinical neurotechnology', fr: 'Neurotechnologie clinique' },
    title: 'Improving consciousness assessment through neuroadaptive artificial intelligence and quantum-enhanced brain-computer interfaces',
    venue: 'Clinical Neurology and Neurosurgery', authors: 'O. Oullier, F. Roser, P. Barbaste, X. Vasques',
    authorList: [{ name: 'Olivier Oullier' }, { name: 'F. Roser' }, PB, { name: 'Xavier Vasques' }],
    href: 'https://www.sciencedirect.com/science/article/abs/pii/S0303846726000880',
    summary: {
      en: [
        'Patients with disorders of consciousness can be aware without being able to show it, because motor impairment hides the usual signs. Assessing consciousness reliably at the bedside remains a major clinical challenge.',
        'The article argues that neuroadaptive AI could turn brain-computer interfaces from experimental systems into clinical tools that adapt to each patient, and that combining it with quantum computing could make these assessments more sensitive, faster and more reliable.',
      ],
      fr: [
        'Des patients atteints de troubles de la conscience peuvent être conscients sans pouvoir le montrer, parce que leur atteinte motrice masque les signes habituels. Évaluer la conscience de façon fiable au chevet du patient reste un défi clinique majeur.',
        'L’article défend l’idée que l’IA neuroadaptative pourrait faire passer les interfaces cerveau-machine du statut de systèmes expérimentaux à celui d’outils cliniques adaptés à chaque patient, et que l’associer au calcul quantique pourrait rendre ces évaluations plus sensibles, plus rapides et plus fiables.',
      ],
    },
  },
  {
    slug: 'rethinking-generalized-bcis',
    year: '2025', date: '2025-12-02', kind: { en: 'Preprint', fr: 'Preprint' },
    topic: { en: 'Brain-computer interfaces', fr: 'Interfaces cerveau-machine' },
    title: 'Rethinking Generalized BCIs: Benchmarking 340,000+ Unique Algorithmic Configurations for EEG Mental Command Decoding',
    venue: 'arXiv 2512.02978 · q-bio.NC', authors: 'P. Barbaste, O. Oullier, X. Vasques',
    authorList: [
      { name: 'Paul Barbaste', affiliation: 'Inclusive Brains · Wavestone · Human Technology Foundation' },
      { name: 'Olivier Oullier', affiliation: 'MBZUAI · Inclusive Brains' },
      { name: 'Xavier Vasques', affiliation: 'IBM Technology, IBM France Lab' },
    ],
    href: 'https://arxiv.org/abs/2512.02978',
    summary: {
      en: [
        'Brain-computer interfaces that work outside the lab must cope with how much EEG signals vary between people and within the same person. This benchmark evaluates more than 340,000 combinations of spatial and nonlinear EEG classification methods (Common Spatial Patterns, Riemannian geometry, functional connectivity, fractal and entropy features) on three open datasets.',
        'The analysis works at the level of each participant and in two frequency bands. Tangent-space projection and CSP give the best average accuracy, but results depend on the dataset, and for some individuals nonlinear methods do better.',
        'The conclusion is that no single decoder fits everyone. Practical BCIs will need adaptive, multimodal systems that adjust to each user.',
      ],
      fr: [
        'Pour fonctionner hors du laboratoire, une interface cerveau-machine doit composer avec la variabilité des signaux EEG entre personnes et chez une même personne. Ce benchmark évalue plus de 340 000 combinaisons de méthodes de classification EEG spatiales et non linéaires (Common Spatial Patterns, géométrie riemannienne, connectivité fonctionnelle, descripteurs fractals et d’entropie) sur trois jeux de données ouverts.',
        'L’analyse se fait au niveau de chaque participant et sur deux bandes de fréquence. La projection dans l’espace tangent et CSP donnent la meilleure précision moyenne, mais les résultats dépendent du jeu de données, et pour certaines personnes les méthodes non linéaires font mieux.',
        'Conclusion : aucun décodeur ne convient à tout le monde. Les BCI utilisables au quotidien devront être adaptatives et multimodales, et s’ajuster à chaque utilisateur.',
      ],
    },
    keyPoints: {
      en: ['340,000+ configurations', '3 open EEG datasets', 'Per-participant analysis'],
      fr: ['340 000+ configurations', '3 jeux de données EEG ouverts', 'Analyse par participant'],
    },
  },
  {
    year: '2025', kind: { en: 'White paper', fr: 'Livre blanc' },
    title: 'Agentic AI Playbook: from conversational assistants to autonomous agents',
    venue: 'Wavestone · June 2025',
    href: 'https://www.wavestone.com/en/insight/agentic-ai-playbook/',
    links: [{ label: 'PDF', href: 'https://www.wavestone.com/wp-content/uploads/2025/06/ai-agents-playbook-en.pdf' }],
  },
  {
    year: '2025', kind: { en: 'Patent', fr: 'Brevet' },
    title: 'Hardware-agnostic multimodal brain-computer interface powered by a generative artificial intelligence neural foundation model and cognitive AI agents',
    venue: 'US12554328B2 · USPTO', authors: 'P. Barbaste, O. Oullier',
    href: 'https://patents.google.com/patent/US12554328B2/en',
  },
];

export const publicationPath = (slug: string, lang: Lang) => (lang === 'fr' ? `/fr/publications/${slug}/` : `/publications/${slug}/`);

export const t = (v: T, lang: Lang) => v[lang];
export const homePath = (lang: Lang) => (lang === 'fr' ? '/fr/' : '/');
export const blogPath = (lang: Lang, slug?: string) => `${lang === 'fr' ? '/fr' : ''}/blog/${slug ? `${slug}/` : ''}`;
export const projectPath = (slug: string, lang: Lang) => (lang === 'fr' ? `/fr/projects/${slug}/` : `/projects/${slug}/`);

export type TimelineItem = {
  side: 'pro' | 'project';
  period: T;
  title: string;
  titleFr?: string;
  role?: T;
  text: T;
  slug?: string;
  href?: string;
  context?: 'H Company' | 'Wavestone' | 'Inclusive Brains';
};

export type TimelineYear = { year: string; items: TimelineItem[] };

const now = { en: 'now', fr: 'auj.' };
const span = (a: string, b?: string) => ({ en: `${a} – ${b ?? now.en}`, fr: `${a} – ${b ?? now.fr}` });
const one = (a: string) => ({ en: a, fr: a });

export const timeline: TimelineYear[] = [
  {
    year: '2026',
    items: [
      { side: 'pro', period: span('2026'), title: 'H Company', role: { en: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist', fr: 'Senior Applied AI Engineer (FDE) & Applied AI Scientist' }, text: { en: 'Deploying computer-use agents for enterprise customers.', fr: 'Déploiement d’agents computer-use chez des clients grands comptes.' } },
      { side: 'project', context: 'H Company', period: one('2026'), title: 'H.Astronomist', slug: 'h-astronomist', text: { en: '3 planet candidates and 465 candidate galaxies with 1,000 Holo agents. Winner of H’s internal hackathon.', fr: '3 candidates planètes et 465 candidates galaxies avec 1 000 agents Holo. Vainqueur du hackathon interne de H.' } },
      { side: 'project', context: 'H Company', period: one('2026'), title: 'Blinking Sky', slug: 'blinking-sky', text: { en: 'NASA SPHEREx images in the browser. NASA Space Apps 2026 Global Nominee.', fr: 'Les images SPHEREx de la NASA dans le navigateur. Global Nominee NASA Space Apps 2026.' } },
      { side: 'project', context: 'H Company', period: one('2026'), title: 'Project Atlas', slug: 'project-atlas', text: { en: 'A WebGPU atlas of the Universe.', fr: 'Un atlas WebGPU de l’Univers.' } },
    ],
  },
  {
    year: '2025',
    items: [
      { side: 'pro', period: span('2025', '2026'), title: 'Wavestone', role: { en: 'Senior AI Applied Engineer · AI Lab Tech Lead', fr: 'Senior AI Applied Engineer · Tech Lead AI Lab' }, text: { en: 'Agent applications for energy and banking clients, internal agent platform, Agentic AI Playbook.', fr: 'Applications d’agents pour l’énergie et la banque, plateforme agentique interne, Agentic AI Playbook.' } },
      { side: 'project', context: 'Wavestone', period: one('2026'), title: 'OrphaFold', slug: 'orphafold', text: { en: 'Rare-disease research agents. Top 10 at the Google DeepMind Gemini 3 hackathon.', fr: 'Agents de recherche sur les maladies rares. Top 10 au hackathon Google DeepMind Gemini 3.' } },
      { side: 'project', context: 'Wavestone', period: one('2025'), title: 'Climate AI Hive', slug: 'climate-ai-hive', text: { en: 'Climate plans for cities. 1st place, IBM AI Agent hackathon.', fr: 'Plans climat pour les villes. 1re place au hackathon IBM AI Agents.' } },
      { side: 'project', context: 'Wavestone', period: one('2025'), title: 'Sentinel One', slug: 'sentinel-one', text: { en: 'Security agents on MCP. 2nd place, Hugging Face hackathon.', fr: 'Agents de sécurité sur MCP. 2e place au hackathon Hugging Face.' } },
      { side: 'project', context: 'Wavestone', period: one('2025'), title: 'The Astronomists', slug: 'the-astronomists', text: { en: 'Exoplanet agents. NASA Space Apps Global Nominee.', fr: 'Agents pour les exoplanètes. Global Nominee NASA Space Apps.' } },
    ],
  },
  {
    year: '2023',
    items: [
      { side: 'pro', period: span('2023'), title: 'HEC Paris × École Polytechnique', role: { en: 'Head of Track, Neuroscience & AI', fr: 'Responsable du parcours Neurosciences & IA' }, text: { en: 'Curriculum design and teaching for graduate students.', fr: 'Conception du parcours et enseignement en master.' } },
    ],
  },
  {
    year: '2021',
    items: [
      { side: 'pro', period: span('2021'), title: 'Inclusive Brains', role: { en: 'Co-founder & CTO → AI Researcher', fr: 'Cofondateur & CTO → Chercheur IA' }, text: { en: 'Neurotech startup building open-source brain-computer interfaces for accessibility.', fr: 'Startup neurotech qui construit des interfaces cerveau-machine open source pour l’accessibilité.' } },
      { side: 'project', context: 'Inclusive Brains', period: span('2022', '2024'), title: 'Prometheus BCI', slug: 'prometheus-bci', text: { en: 'Multimodal brain-computer interface, used at the Paris 2024 torch relay.', fr: 'Interface cerveau-machine multimodale, utilisée au relais de la flamme de Paris 2024.' } },
      { side: 'pro', period: { en: 'until 2021', fr: 'jusqu’en 2021' }, title: 'Sciences Po · HEC Paris × École Polytechnique', role: { en: 'Education', fr: 'Études' }, text: { en: 'Sciences Po Strasbourg, then the X-Entrepreneur master at HEC and École Polytechnique.', fr: 'Sciences Po Strasbourg, puis le master X-Entrepreneur d’HEC et de l’École polytechnique.' } },
    ],
  },
  {
    year: '2019',
    items: [
      { side: 'project', period: span('2019', '2020'), title: 'JEDI', slug: 'jedi', text: { en: 'My first BCI: an EEG headset to steer a BB-8 droid by thought. Covered by M6.', fr: 'Ma première BCI : un casque EEG pour piloter un droïde BB-8 par la pensée. Reportage sur M6.' } },
    ],
  },
  {
    year: '2018',
    items: [
      { side: 'pro', period: { en: 'before 2021', fr: 'avant 2021' }, title: 'Cybersecurity', titleFr: 'Cybersécurité', role: { en: 'Analyst', fr: 'Analyste' }, text: { en: 'Threat intelligence work alongside my studies.', fr: 'Analyse de menaces en parallèle de mes études.' } },
      { side: 'project', period: span('2018', '2019'), title: 'Richelieu', href: 'https://github.com/tarraschk/richelieu', text: { en: 'The most common French passwords from public leaks, for security audits. With Maxime Alay-Eddine; 370+ GitHub stars.', fr: 'Les mots de passe français les plus courants issus de fuites publiques, pour les audits de sécurité. Avec Maxime Alay-Eddine ; plus de 370 étoiles GitHub.' } },
    ],
  },
];
