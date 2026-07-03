---
slug: nyassobi
title: Nyassobi
category: Site institutionnel & CMS headless
excerpt: Site React développé de A à Z pour Nyassobi, avec un back-office WordPress headless pensé pour permettre au client de maintenir facilement ses contenus dans la durée.
cover: /projects/nyassobi/cover.png
alt: Identité visuelle du projet Nyassobi
featured: true
order: 5
client: Nyassobi
year: 2026
tags:
  - React
  - WordPress
  - WPGraphQL
  - Headless CMS
  - Apollo GraphQL
  - Vite
---

## Contexte

Nyassobi avait besoin d'un site développé sur mesure avec un **front React** et un **backend WordPress** afin de garder une administration simple, lisible et maintenable à terme côté client.

L'enjeu n'était pas seulement de brancher un front sur un CMS, mais de construire une base capable de **faire cohabiter un site React statique avec des contenus WordPress dynamiques** : menus, pages, articles, flux d'actualités et contenus éditoriaux mis à jour dans le temps.

Le projet est visible sur [nyassobi.fr](https://www.nyassobi.fr) et son dépôt public est disponible sur [GitHub](https://github.com/jojo58fr/nyassobi-react).

![Identité graphique Nyassobi](/projects/nyassobi/cover.png "Univers visuel du projet Nyassobi")

## Mon intervention

Projet conçu et développé **de A à Z** :

- Participation à la conception d'une partie du design sous Figma
- Conception de l'architecture front sous React et Vite
- Mise en place d'un backend WordPress pensé pour la maintenance future
- Intégration de **WPGraphQL** pour interroger proprement les contenus
- Développement d'un système de parsing et de normalisation des menus WordPress vers le routeur React
- Gestion dynamique des pages, articles et actualités depuis WordPress dans le front
- Création d'une logique de rendu capable de convertir le contenu WordPress en composants React exploitables
- Adaptation du projet au fil de plusieurs retours client, ajustements fonctionnels et interventions croisées

## Ce qui a été réalisé

- Un front React sur mesure relié à un back-office WordPress headless
- Une base de travail capable d'absorber plusieurs itérations de contenu, de design et de structure
- Une récupération dynamique des **menus**, **pages**, **articles** et **flux d'actualités**
- Une normalisation des URLs WordPress pour conserver une navigation cohérente côté React
- Un système de fallback et de routage dynamique basé sur `nodeByUri` pour afficher les contenus non statiques
- Une couche de parsing du HTML WordPress permettant de transformer certains contenus et composants éditoriaux en rendu React exploitable
- Une base plus robuste pour faire évoluer le site sans devoir reconstruire tout le front à chaque modification de contenu

![Élément visuel issu du site Nyassobi](/projects/nyassobi/screen-01.svg "Direction visuelle et univers du site")

## Résultat

Le projet répond à un besoin très concret côté client : disposer d'un site moderne en React sans perdre la **souplesse de gestion de contenu** qu'offre WordPress. Le site a aussi évolué au fil des échanges, des retours et des ajustements, avec plusieurs intervenants, sans remettre en cause la base technique mise en place. C'est ce qui a permis de garder un projet à la fois vivant côté contenu et stable côté front.
