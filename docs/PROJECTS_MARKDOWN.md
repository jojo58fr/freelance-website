# Projects Markdown

Chaque projet portfolio peut maintenant etre ecrit dans `src/content/projects/*.md`.

## Structure

Le bloc de tete sert de front matter pour la fiche projet.

```md
---
slug: mon-projet
title: Mon projet
category: Produit web
excerpt: Resume court pour la carte
cover: /projects/mon-projet/cover.png
alt: Description de l'image de couverture
featured: true
order: 1
client: Nom du client
year: 2025
tags:
  - React
  - UI/UX
  - API
---
```

## Contenu

Le corps du fichier sert a decrire le projet.

Texte:

```md
## Contexte

Paragraphe normal avec **gras**, *italique*, un terme mis en avant et [lien](https://example.com).
```

Liste:

```md
- Point 1
- Point 2
- Point 3
```

Image:

```md
![Alt de l'image](/projects/mon-projet/screen-01.png "Legende optionnelle")
```

Video:

```md
@[video](/projects/mon-projet/demo.mp4 "Legende optionnelle")
@[video](https://www.youtube.com/embed/VIDEO_ID "Embed YouTube")
@[video](https://vimeo.com/VIDEO_ID "Embed Vimeo")
```

## Medias

Pour garder les chemins simples, place les images/videos dans `public/projects/<slug>/...` puis reference-les avec des chemins absolus comme `/projects/mon-projet/cover.png`.
