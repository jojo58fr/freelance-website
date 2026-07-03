---
slug: frvtubers-platform
title: Plateforme FRVTubers
category: Plateforme communautaire & fort trafic
excerpt: Conception et développement de la plateforme principale FRVTubers, avec site Next.js, authentification Discord, onboarding créateur et couche cœur pour la synchronisation de session.
cover: /projects/frvtubers-platform/cover.svg
alt: Couverture éditoriale de la plateforme FRVTubers
featured: true
order: 2
client: FRVTubers
year: 2026
tags:
  - Next.js
  - React
  - TypeScript
  - NextAuth
  - Prisma
  - Discord OAuth
---

## Contexte

FRVTubers avait besoin de son **site principal**, pensé comme une vraie plateforme communautaire capable de porter la visibilité du projet dans la durée. Le périmètre allait bien au-delà d'un simple site vitrine : il fallait structurer l'ensemble de façon cohérente, concevoir les différentes briques de **A à Z** et soutenir une activité importante autour de la communauté.

Le site recense aujourd'hui **plus de 1000 créateurs** et s'inscrit dans un contexte de **trafic soutenu**, avec une forte activité liée aux membres, au Discord, à l'onboarding et aux différentes ressources communautaires.

Le projet repose sur deux dépôts complémentaires :

- le site principal : [FRVtubers-website](https://github.com/jojo58fr/FRVtubers-website)
- la couche cœur / API d'intégration : [frvtubers-core](https://github.com/jojo58fr/frvtubers-core)

![Présentation éditoriale de la plateforme FRVTubers](/projects/frvtubers-platform/cover.svg "Plateforme FRVTubers")

## Mon intervention

Projet structuré et réalisé **de A à Z** :

- Organisation de l'architecture globale du site et des différentes briques fonctionnelles
- Développement du front principal sous **Next.js** et **React**
- Mise en place de l'authentification **Discord OAuth / NextAuth**
- Conception du parcours d'**onboarding** pour les créateurs
- Intégration des données dynamiques liées à l'activité communautaire et au widget Discord
- Mise en place d'une couche cœur dédiée à la synchronisation de session et aux échanges d'authentification
- Travail sur une base suffisamment solide pour absorber le volume, l'activité et les futures évolutions

## Ce qui a été réalisé

- Une plateforme communautaire moderne avec **App Router**, authentification et données dynamiques
- Un système de connexion Discord avec récupération des rôles et vérification d'appartenance au serveur
- Un parcours d'onboarding permettant de candidater et de suivre le statut d'accès côté communauté
- Une mise en avant claire des ressources, événements, statistiques et points d'entrée du projet
- Une structure pensée pour gérer un nombre important de créateurs et une activité régulière
- Une séparation propre entre le site principal et la couche cœur liée à la session et à l'authentification

## Résultat

Le projet a permis de poser une base centrale pour FRVTubers, à la fois visible côté public et utile côté communauté. L'ensemble a été pensé pour rester lisible, maintenable et suffisamment robuste pour accompagner une communauté déjà importante, avec de vrais usages autour de la connexion, de l'onboarding et de l'activité quotidienne.
