// Données des ventures du hub. Pour ajouter / modifier une entreprise,
// édite cet objet : le reste de la page se met à jour tout seul.

export type ThemeClass = "dark" | "green" | "violet";
export type IconKey = "ext" | "yt" | "ig";

export interface ActionLink {
  k: IconKey;
  t: string; // titre
  s: string; // sous-titre
  href: string;
}

export interface Venture {
  cls: ThemeClass;
  letter: string;
  label: string;
  name: string;
  url?: string;
  href?: string;
  tags: string[];
  desc: string;
  actions?: ActionLink[];
  note?: string;
}

export const ICON: Record<IconKey, string> = {
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>',
};

export const ICBG: Record<IconKey, string> = {
  ext: "#2a2a2e",
  yt: "#FF0000",
  ig: "linear-gradient(135deg,#f58529,#dd2a7b,#8134af)",
};

export const VENTURES: Record<string, Venture> = {
  academy: {
    cls: "dark",
    letter: "A",
    label: "École de trading",
    name: "Monarch Academy",
    url: "school.monarch-institute.com",
    href: "https://school.monarch-institute.com",
    tags: ["Fondateur & CEO", "École de trading", "Actif"],
    desc: "Monarch Academy forme des traders à devenir rentables et autonomes. Un programme structuré, du coaching et une communauté pour passer de débutant à trader discipliné, étape par étape.",
    actions: [
      { k: "ext", t: "Découvrir l’Academy", s: "school.monarch-institute.com", href: "https://school.monarch-institute.com" },
    ],
  },
  fund: {
    cls: "green",
    letter: "C",
    label: "Fonds de trading privé",
    name: "Monarch Capital Private Fund",
    tags: ["Fondateur", "Fonds de trading privé", "Privé"],
    desc: "Mon fonds personnel : le capital que je gère pour mon propre trading. L’aboutissement de la méthode Monarch, appliquée à mon compte, avec l’objectif de gérer à grande échelle.",
    note: "Accès privé, sur invitation.",
  },
  media: {
    cls: "violet",
    letter: "M",
    label: "Médias & contenus",
    name: "Monarch Media",
    url: "youtube.com/@karl_the_one",
    href: "https://www.youtube.com/@karl_the_one",
    tags: ["Fondateur", "Médias & contenus", "Actif"],
    desc: "Tous mes canaux de contenu, aujourd’hui et demain : YouTube (Karl), Instagram et les futures chaînes. La finance et le trading expliqués par la pop culture.",
    actions: [
      { k: "yt", t: "Chaîne YouTube", s: "@karl_the_one", href: "https://www.youtube.com/@karl_the_one" },
      { k: "ig", t: "Instagram", s: "@axeltheyoungtrader", href: "https://www.instagram.com/axeltheyoungtrader" },
    ],
  },
  morpho: {
    cls: "violet",
    letter: "M",
    label: "Studio de jeux vidéo",
    name: "Morpho Games",
    tags: ["Studio de jeux vidéo", "Bientôt"],
    desc: "Le studio de jeux vidéo du groupe Monarch. Création de jeux originaux, avec une exploration de la génération procédurale et de l’IA pour créer autrement.",
    note: "En développement, bientôt disponible.",
  },
  elytre: {
    cls: "green",
    letter: "É",
    label: "Maison d’édition",
    name: "Élytre",
    tags: ["Maison d’édition", "Bientôt"],
    desc: "La maison d’édition du groupe : livres et œuvres d’art. Comme l’étui qui protège l’aile, veiller sur chaque création avant de la révéler au monde.",
    note: "En développement, bientôt disponible.",
  },
  holding: {
    cls: "dark",
    letter: "H",
    label: "Fonds d’investissement",
    name: "Monarch Capital Holding",
    tags: ["Fonds d’investissement", "Bientôt"],
    desc: "Un fonds d’investissement à la Berkshire Hathaway : vision long terme, prises de participation dans des entreprises. Prévu pour bien plus tard.",
    note: "Projet long terme.",
  },
  tech: {
    cls: "green",
    letter: "T",
    label: "Automatisation & IA",
    name: "Monarch Technology",
    tags: ["Automatisation & IA", "Bientôt"],
    desc: "Systèmes d’automatisation sur mesure reliant software, data et IA, possiblement sous forme de SaaS. Repoussé à plus tard.",
    note: "Projet reporté.",
  },
};
