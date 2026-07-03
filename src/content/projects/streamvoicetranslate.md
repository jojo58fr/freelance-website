---
slug: streamvoicetranslate
title: StreamVoiceTranslate
category: Application desktop IA & sous-titrage live
excerpt: Produit desktop en cours de développement, conçu sous Tauri et React pour traduire, transcrire et sous-titrer des streams en temps réel avec sortie web ou texte, dans une logique pensée pour OBS et les créateurs live.
cover: /projects/streamvoicetranslate/cover.svg
alt: Couverture éditoriale du projet StreamVoiceTranslate
featured: true
order: 9
client: Produit personnel
year: 2026
tags:
  - Tauri
  - React
  - Rust
  - Whisper
  - LLM
  - OBS
---

## Contexte

**StreamVoiceTranslate** est un produit que je développe actuellement pour répondre à un besoin très concret côté streaming : **traduire et sous-titrer un live en temps réel**, sans imposer une stack fragile ou une multiplication d'outils difficiles à maintenir.

L'objectif est de proposer une **application desktop autonome**, pensée pour les créateurs, les streamers et les VTubers qui veulent rendre leurs contenus plus accessibles en plusieurs langues, avec une sortie exploitable directement en **overlay web** ou en **texte**.

Le dépôt principal est disponible ici :

- [StreamVoiceTranslate](https://github.com/jojo58fr/StreamVoiceTranslate)

![Présentation éditoriale de StreamVoiceTranslate](/projects/streamvoicetranslate/cover.svg "StreamVoiceTranslate")

## Mon intervention

Produit structuré et développé **de A à Z**, avec une approche à la fois **produit**, **technique** et **commerciale** :

- Conception d'une application desktop cross-platform sous **Tauri**, avec interface **React**
- Développement d'une architecture locale orientée **temps réel**, pensée pour rester légère dans un setup de stream
- Intégration d'un pipeline de **transcription live** basé sur **Whisper**
- Mise en place d'une couche de **traduction multi-fournisseurs** avec **LLM local**, **OpenAI** et **DeepL**
- Conception d'une sortie **overlay compatible OBS** et d'un affichage texte exploitable en direct
- Travail sur la gestion des modèles, la configuration utilisateur, les diagnostics et la logique de licence

## Ce qui a été réalisé

- Une base produit desktop solide en **Tauri / React / Rust**
- Une capture micro locale avec transcription en direct
- Une logique de traduction temps réel vers une ou plusieurs langues selon le scénario d'usage
- Un **overlay local** pensé pour l'intégration dans OBS
- Une architecture capable de s'adapter à plusieurs moteurs de transcription et de traduction
- Une logique plus résiliente que les montages habituels basés sur plusieurs plugins ou services dispersés
- Une base monétisable avec réflexion sur l'activation, le support et l'évolution produit

## Résultat

StreamVoiceTranslate est encore **en cours de développement**, avec une **date de sortie TBA**, mais la direction produit est déjà claire : proposer un outil fiable, moderne et réellement utile pour les créateurs live qui veulent rendre leurs streams plus accessibles sans complexifier leur régie technique. C'est aussi un projet qui montre ma capacité à concevoir un produit complet, de l'expérience utilisateur jusqu'au runtime desktop, avec une vraie maîtrise des sujets **IA appliquée**, **temps réel**, **UX outil** et **intégration streaming**.
