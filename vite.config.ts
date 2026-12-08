import { defineConfig } from "vite";

// base: "./" -> chemins relatifs, fonctionne que le site soit déployé
// à la racine d'un domaine OU dans un sous-dossier GitHub Pages
// (ex: vsx23733.github.io/karl-site/).
export default defineConfig({
  base: "./",
});
