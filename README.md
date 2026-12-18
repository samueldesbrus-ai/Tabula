# Tabula

La vitrine des jeux de Samuel (Lucioles, Mala Luna, Ex Ruinis, Mamma Mia Calzone, Qasr) et leur forum.

Qasr est servi depuis le dossier `qasr/` (copie de la version de jeu).

- **Site** : `index.html`, `style.css`, `app.js`, images dans `img/` — publié par GitHub Pages.
- **Forum** : `serveur/` — Cloudflare Worker + Durable Object (SQLite), mis en ligne automatiquement par
  `.github/workflows/serveur.yml` à chaque modification du dossier `serveur/`.
  Adresse : `https://tabula.samuel-desbrus.workers.dev`

## Réglages une fois pour toutes (Settings → Secrets and variables → Actions)
- `CLOUDFLARE_API_TOKEN` : la même clé que pour Ex Ruinis.
- `TABULA_ADMIN` : ton code de modération (lien « Modération » en bas de page).

## Ajouter un jeu
Ajouter une entrée dans `JEUX` (app.js) et son identifiant dans `SALONS` et `JEUX` (serveur/src/index.js).

## Avatars
Voir `AVATARS.md` (cahier des charges et prompts ChatGPT).

## Tester en local
`cd serveur && npx wrangler dev`, puis ouvrir le site avec `?api=http://127.0.0.1:8787`.
