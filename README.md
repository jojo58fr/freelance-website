# Freelance Website

Site vitrine React/Vite pour présenter les services, réalisations et points de contact de Joachim Miens.

## Stack

- `React 19`
- `Vite`
- `SCSS Modules`
- `Leaflet` via `react-leaflet`
- `Font Awesome`

## Scripts

- `npm run dev` lance le serveur de développement
- `npm run build` génère le build de production
- `npm run lint` exécute ESLint
- `npm run preview` prévisualise le build localement

## Variable d'environnement

Créer un fichier `.env` avec:

```bash
VITE_METEOFRANCE_API_KEY=your_api_key
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
VITE_GITHUB_URL=https://github.com/your-profile
VITE_BEHANCE_URL=https://www.behance.net/your-profile
VITE_BENTO_URL=https://bento.me/your-profile
VITE_INSTAGRAM_URL=https://www.instagram.com/your-profile
VITE_YOUTUBE_URL=https://www.youtube.com/@your-profile
```

- `VITE_METEOFRANCE_API_KEY` est utilisée par l'en-tête pour récupérer la météo de Nevers via l'API Météo Concept.
- Les URLs sociales alimentent les liens de profil visibles par les recruteurs et les crawlers.

## SEO et ATS

Le projet embarque maintenant:

- des métadonnées Open Graph, Twitter et canonical dans [index.html](index.html)
- des données structurées Schema.org pour `Person`, `ProfilePage` et `ProfessionalService`
- `robots.txt`, `sitemap.xml`, `llms.txt` et `site.webmanifest` dans [public](public)
- une version texte ATS dans [public/joachim-miens-resume.txt](public/joachim-miens-resume.txt)
- une version machine-readable dans [public/joachim-miens-profile.json](public/joachim-miens-profile.json)

Si le domaine final n'est pas `https://joachim-miens.com`, il faut mettre à jour les URLs absolues dans `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt` et `public/joachim-miens-profile.json`.

## Structure

```text
src/
  components/   Composants réutilisables
  sections/     Grandes sections de la landing page
  data/         Contenu éditorial et listes réutilisées
  styles/       Mixins SCSS partagés
  assets/       Images, icônes météo et police
```

## Architecture

- `src/App.jsx` orchestre la page et gère les comportements globaux:
  thème, animation des titres, parallax, copie d'email et bouton de retour en haut.
- `src/components/` contient les briques réutilisables comme la navigation, l'en-tête, la carte et les liens sociaux.
- `src/sections/` contient les sections métier de la page.
- `src/data/` évite de mélanger contenu et logique de rendu.

Une documentation plus détaillée est disponible dans [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) décrit la structure technique du projet
- [docs/SEO.md](docs/SEO.md) détaille le socle SEO/ATS et les points à mettre à jour avant mise en production
- [docs/CONTENT.md](docs/CONTENT.md) explique où modifier le contenu, les liens sociaux et les signaux de recrutement
