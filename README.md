# Karl — site perso

Hub personnel de Karl (groupe Monarch). Projet **HTML + TypeScript + CSS** avec [Vite](https://vitejs.dev).

## Développer en local

```bash
npm install     # une seule fois
npm run dev      # serveur local avec rechargement auto (http://localhost:5173)
```

## Build de production

```bash
npm run build    # compile TypeScript + bundle dans dist/
npm run preview  # prévisualise le build
```

## Structure

```
index.html              page (markup)
src/
  main.ts               logique (fiches détail, interactions)
  data.ts               données des ventures (une entrée = une entreprise)
  styles.css            styles (thème sombre)
.github/workflows/
  deploy.yml            déploiement auto sur GitHub Pages
```

Pour ajouter ou modifier une entreprise : éditer `src/data.ts`.

## Déploiement GitHub Pages

1. Pousser le repo sur GitHub (branche `main`).
2. Repo → **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. Chaque push sur `main` build et déploie le site automatiquement.

## À compléter

- Photo de profil : remplacer le monogramme "K" dans `index.html`
  (`<div class="avatar">…</div>` → `<img class="avatar" src="/photo.jpg" alt="Karl">`).
- Lien du bouton **Consulting** (URL de réservation Calendly / Cal.com).
