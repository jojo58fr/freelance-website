---
slug: frvbento
title: FRVBento
category: Outil créateur & fork open-source
excerpt: Implémentation d'une solution Bento pour FRVTubers à partir d'OpenBento, avec comptes utilisateurs, publication via URL publique et base évolutive pour des fonctionnalités dédiées aux créateurs.
cover: /projects/frvbento/cover.png
alt: Visuel du projet FRVBento
featured: true
order: 4
client: FRVTubers
year: 2026
tags:
  - Next.js
  - React
  - Prisma
  - Open Source
  - Creator Tools
  - Bento
---

## Contexte

FRVTubers souhaitait mettre en place un **système de Bento** avec plusieurs fonctionnalités spécifiques aux créateurs et à l'écosystème communautaire. Pour rester cohérent avec une démarche **open-source** et éviter de repartir de zéro, le projet s'est appuyé sur **OpenBento** comme moteur de base.

L'objectif n'était pas simplement de forker un outil existant, mais de le transformer en une solution réellement exploitable côté communauté : comptes utilisateurs, publication en ligne, mise à jour sans redéploiement manuel et base de travail capable d'accueillir des évolutions propres aux VTubers.

Le dépôt principal est disponible ici :

- [FRVBento](https://github.com/jojo58fr/FRVBento)

![Visuel du projet FRVBento](/projects/frvbento/cover.png "FRVBento")

## Mon intervention

Projet structuré et développé autour d'un fork d'**OpenBento** :

- Adaptation du moteur open-source à un besoin client concret
- Mise en place d'une version **hébergée** du Bento, avec URL publique partageable
- Ajout d'une logique de comptes utilisateurs et de publication persistante
- Intégration d'une base **Next.js + Prisma + SQLite** pour gérer la sauvegarde et la mise en ligne
- Préparation d'une base évolutive pour accueillir des blocs et usages spécifiques aux VTubers
- Volonté de rester compatible avec l'esprit du projet original et de soutenir l'écosystème open-source

## Ce qui a été réalisé

- Un fork d'OpenBento orienté **créateurs** et **communauté**
- Une publication automatique des pages via une URL publique du type `bento.frvtubers.com/<username>`
- Une solution qui évite au créateur de gérer lui-même le déploiement technique
- La conservation de l'export pour celles et ceux qui souhaitent malgré tout auto-héberger leur Bento
- Une base de comptes, de publication et de personnalisation plus adaptée à un usage réel et continu
- Une structure suffisamment propre pour envisager des fonctionnalités uniques autour de l'univers VTuber

## Résultat

FRVBento a permis de transformer un builder local en une solution plus complète, réellement exploitable dans un cadre communautaire. Le projet garde la souplesse et l'esprit d'OpenBento, tout en ajoutant la couche produit nécessaire pour proposer un outil plus accessible, plus durable et plus simple à utiliser pour les créateurs.
