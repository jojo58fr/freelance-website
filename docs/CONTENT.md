# Maintenance du contenu

## Où modifier quoi

### Informations globales

Le fichier [src/data/profileData.js](../src/data/profileData.js) contient:

- les métadonnées du site
- l'email de contact
- la localisation
- les signaux ATS non visuels

### Projets et marques

Le fichier [src/data/siteContent.js](../src/data/siteContent.js) contient:

- les logos de collaboration
- les projets mis en avant dans le portfolio

### Liens sociaux

Le fichier [src/data/socialLinks.js](../src/data/socialLinks.js) lit les URLs depuis les variables d'environnement Vite.

## Modifier le contenu visible

### Hero et en-tête

Le composant [src/components/Header/Header.jsx](../src/components/Header/Header.jsx) contient:

- l'introduction principale
- le sous-titre métier
- la météo et l'heure

### Introduction

Le composant [src/sections/IntroSection/IntroSection.jsx](../src/sections/IntroSection/IntroSection.jsx) contient le texte de présentation.

### Services

Le composant [src/sections/ServicesSection/ServicesSection.jsx](../src/sections/ServicesSection/ServicesSection.jsx) contient:

- la phrase hero secondaire
- la liste des cartes de service
- le bloc Startingames

### Portfolio

Le composant [src/sections/PortfolioSection/PortfolioSection.jsx](../src/sections/PortfolioSection/PortfolioSection.jsx) affiche les projets définis dans `siteContent.js`.

### Contact

Le composant [src/sections/ContactSection/ContactSection.jsx](../src/sections/ContactSection/ContactSection.jsx) gère:

- l'email
- le bouton de copie
- les liens sociaux

## Modifier le contenu non visuel SEO/ATS

Le bloc non visuel est dans [src/App.jsx](../src/App.jsx). Il sert à exposer:

- les intitulés de poste
- les compétences clés
- les modes de collaboration
- les mots-clés de recherche

Si ce bloc est modifié, garder un contenu lisible et cohérent. Le but n'est pas de spammer des mots-clés, mais de fournir un contexte structuré.

## Bonnes pratiques de mise à jour

- Garder des intitulés de projets explicites
- Garder des `alt` d'images descriptifs
- Éviter les placeholders `#` en production
- Conserver une cohérence entre contenu visible, JSON-LD et fichiers publics SEO
