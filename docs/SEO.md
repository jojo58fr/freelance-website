# SEO et ATS

## Objectif

Le site est préparé pour être compris à la fois par:

- les moteurs de recherche classiques
- les crawlers sociaux
- les assistants IA
- les recruteurs et ATS qui analysent du contenu textuel

## Ce qui est déjà en place

### Métadonnées HTML

Le fichier [index.html](../index.html) contient:

- `title`
- `description`
- `keywords`
- `canonical`
- balises Open Graph
- balises Twitter Card
- directives `robots`
- métadonnées géographiques

### Données structurées

Toujours dans [index.html](../index.html), un bloc JSON-LD expose:

- `WebSite`
- `ProfilePage`
- `Person`
- `ProfessionalService`
- `ItemList`

Cela aide les moteurs à comprendre qu'il s'agit d'un profil professionnel orienté prestations freelance.

### Fichiers publics de crawl

Le dossier [public](../public) contient:

- [robots.txt](../public/robots.txt)
- [sitemap.xml](../public/sitemap.xml)
- [llms.txt](../public/llms.txt)
- [site.webmanifest](../public/site.webmanifest)
- [joachim-miens-resume.txt](../public/joachim-miens-resume.txt)
- [joachim-miens-profile.json](../public/joachim-miens-profile.json)

### Signaux ATS non visuels

Des mots-clés de postes, compétences et modes de collaboration sont présents dans le DOM via un bloc sémantique masqué visuellement dans [src/App.jsx](../src/App.jsx).

## Variables et URLs à mettre à jour

Avant mise en production, vérifier:

1. Le domaine final dans [index.html](../index.html)
2. Les URLs absolues dans:
   - [public/robots.txt](../public/robots.txt)
   - [public/sitemap.xml](../public/sitemap.xml)
   - [public/llms.txt](../public/llms.txt)
   - [public/joachim-miens-profile.json](../public/joachim-miens-profile.json)
3. Les liens sociaux dans `.env`

Variables disponibles:

```bash
VITE_METEOFRANCE_API_KEY=your_api_key
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
VITE_GITHUB_URL=https://github.com/your-profile
VITE_BEHANCE_URL=https://www.behance.net/your-profile
VITE_BENTO_URL=https://bento.me/your-profile
VITE_INSTAGRAM_URL=https://www.instagram.com/your-profile
VITE_YOUTUBE_URL=https://www.youtube.com/@your-profile
```

## Checklist de mise en ligne

### Technique

- Déployer le site sur le domaine final
- Vérifier que `https` est actif
- Vérifier que `robots.txt` répond bien
- Vérifier que `sitemap.xml` est accessible
- Vérifier que l'image [og-image.png](../public/og-image.png) est servie correctement

### Référencement

- Déclarer le site dans Google Search Console
- Déclarer le site dans Bing Webmaster Tools
- Soumettre le sitemap
- Demander une indexation de la home

### Réseaux et autorité

- Remplacer tous les liens sociaux placeholder par les vrais liens
- Ajouter le site dans LinkedIn, GitHub, Behance et autres profils
- Si possible, obtenir quelques backlinks réels depuis profils sociaux ou annuaires pertinents

## Maintenance

Quand le positionnement doit être amélioré, privilégier:

- la qualité du contenu visible
- des cas clients ou réalisations détaillées
- des titres de mission plus précis
- des liens sociaux et profils réellement renseignés

Éviter d'ajouter du texte artificiel ou trop "SEO visible" qui dégrade la perception humaine du site.
