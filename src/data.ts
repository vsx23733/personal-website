// Données du hub. Pour ajouter / modifier une entreprise ou un projet,
// édite ce fichier : le reste de la page se met à jour tout seul.

export type ThemeClass = "dark" | "green" | "violet" | "blue";

// ---------- Fiches "À venir" (petite carte -> sheet) ----------

export interface SoonVenture {
  cls: ThemeClass;
  letter: string;
  label: string;
  name: string;
  tags: string[];
  desc: string;
  note: string;
}

export const SOON: Record<string, SoonVenture> = {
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

// ---------- Projets du monde Portfolio ----------

export interface Project {
  name: string;
  desc: string;
  tags: string[];
  href: string;
  star?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "RepWise",
    desc: "Assistant fitness multi-agents, 100 % local : il rédige des plans d’entraînement sourcés et inspectables, que tu valides.",
    tags: ["Python", "Multi-agents", "RAG"],
    href: "https://github.com/Kingflow-23/RepWise",
  },
  {
    name: "Soul Mosaic",
    desc: "Metroidvania 3D développé sous Unity, jouable sur itch.io.",
    tags: ["Unity", "C#", "Game Dev"],
    href: "https://epsilon-game-studio.itch.io/soul-mosaic",
  },
  {
    name: "Sonic-Craft",
    desc: "Jeu type Sonic sous Unity, pensé pour accueillir des niveaux générés par IA.",
    tags: ["Unity", "ShaderLab"],
    href: "https://github.com/vsx23733/SONIC-CRAFT-UNITY",
  },
  {
    name: "GenSonic",
    desc: "Recherche sur la génération de niveaux de jeu par IA.",
    tags: ["IA générative", "Notebooks"],
    href: "https://github.com/vsx23733/GenSonic",
  },
  {
    name: "SONIC-GAN",
    desc: "Adaptation de TOAD-GAN pour générer des niveaux de jeu type Sonic.",
    tags: ["PyTorch", "GAN"],
    star: "9★",
    href: "https://github.com/vsx23733/SONIC-GAN",
  },
  {
    name: "Neuro-Marketing Research",
    desc: "Données et machine learning appliqués aux réactions des consommateurs face au marketing.",
    tags: ["Python", "ML"],
    href: "https://github.com/vsx23733/neuro-marketing-research",
  },
  {
    name: "GodRubiks",
    desc: "Un Rubik’s Cube interactif en 3D : tu le résous toi-même, ou tu laisses une IA codée from scratch le faire pour toi.",
    tags: ["Python", "IA"],
    href: "https://github.com/vsx23733/GodRubiks",
  },
  {
    name: "NoteMaster",
    desc: "Outil de prise de notes en Python.",
    tags: ["Python"],
    href: "https://github.com/vsx23733/NoteMaster",
  },
];
