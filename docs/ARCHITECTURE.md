# Architecture

## Vue d'ensemble

Le projet est organisé comme une landing page React découpée en deux niveaux:

- `components/` pour les éléments réutilisables
- `sections/` pour les blocs métier qui composent la page

`App.jsx` assemble l'ensemble et garde uniquement les comportements transverses.

## Flux principal

1. `main.jsx` monte l'application React.
2. `App.jsx` charge les données statiques et l'état global de page.
3. Les sections consomment des props simples et délèguent leur style à un `module.scss` local.

## Responsabilités de `App.jsx`

- Gestion du thème clair/sombre avec persistance dans `localStorage`
- Révélation des titres avec `IntersectionObserver`
- Parallax léger piloté par le pointeur
- Copie de l'adresse email dans le presse-papiers
- Affichage conditionnel du bouton de retour en haut

## Composants réutilisables

### `Navbar`

Navigation principale et bascule de thème. Le menu mobile est autonome et se ferme sur `Escape` ou lors d'un retour en largeur desktop.

### `Header`

Affiche le profil, l'heure locale et la météo. La météo dépend de `VITE_METEOFRANCE_API_KEY`.

### `SocialLinks`

Composant purement présentiel, alimenté par `src/data/socialLinks.js`. Utilisé dans l'en-tête et dans la section contact.

### `MapLeaflet`

Carte Leaflet centrée sur Nevers. L'icône par défaut est recréée explicitement pour éviter les problèmes de bundling fréquents avec Leaflet.

### `ScrollToTopButton`

Bouton flottant piloté par `App.jsx`, sans logique métier propre.

## Sections

### `IntroSection`

Texte d'introduction.

### `BrandsSection`

Affiche des logos de collaboration à partir de `brandLogos`.

### `ServicesSection`

Contient le hero "Je transforme vos idées..." puis la grille de services. Les cartes simples sont définies dans un tableau local pour éviter la duplication de JSX.

### `PortfolioSection`

Affiche les projets mis en avant via `featuredProjects`.

### `ContactSection`

Expose l'email de contact, l'action de copie et les liens sociaux.

## Styles

- Chaque composant ou section possède son propre `*.module.scss`
- `src/index.css` contient uniquement les styles globaux: reset, variables CSS, police, thème
- `src/styles/_mixins.scss` centralise les breakpoints et l'animation commune des titres

## SEO public

Le dossier `public/` contient les ressources de crawl et de découverte:

- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- `site.webmanifest`
- `joachim-miens-resume.txt`
- `joachim-miens-profile.json`
- les icônes et l'image Open Graph

Les signaux SEO/ATS non visuels sont injectés directement dans `App.jsx` via un bloc sémantique masqué visuellement, afin de ne pas ajouter de section visible dédiée.

## Conventions utiles

- Ajouter une nouvelle section dans `src/sections/<NomSection>/`
- Garder les données éditoriales hors du JSX dès qu'elles sont réutilisables
- Réserver les commentaires aux intentions et comportements non triviaux
