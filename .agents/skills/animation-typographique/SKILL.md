---
name: animation-typographique
description: Choisir, timer et contrôler l'animation des titres, chiffres et textes à l'écran. À activer dès que des textes sont mis en scène.
---

# Animation typographique

## 1. Identité
Typographie animée pour vidéos verticales et horizontales. Les valeurs normatives (nombre de familles, liste des polices) sont dans R-FONT ; les techniques viennent de la charte qualité, parties II §5 et §6.

## 2. Objectif
Que chaque texte important soit lisible, exact et mis en scène en rapport avec son sens.

## 3. Quand l'utiliser
Titres, accroches, chiffres clés, sous-titres, paroles, numéro de téléphone, CTA.

## 4. Conditions préalables
Textes validés (reproduire exactement), langue, polices disponibles et autorisées, zones de sécurité du format (R-FMT), audio si le texte suit une voix.

## 5. Méthode d'exécution
1. Définir la hiérarchie : titre, sous-titre, information, annotation.
2. Choisir 2 familles (3 au maximum, R-FONT) et vérifier qu'elles affichent capitales, accents et ponctuation de la langue.
3. Pour chaque texte important, choisir **une** technique selon le sens du mot : Scale Pop, Stagger Reveal, Mask Reveal, Kinetic Typography, Tracking Animation, Elastic Bounce, Slide In, Blur to Sharp, 3D Rotation, Morphing, Text on Path.
4. Remplir la fiche de mouvement de `MOTION_ENGINE/MOTION_CONTROL_AND_TIMING_PROTOCOL.md` : timecode, durée, easing, synchro.
5. Régler le temps de lecture, puis caler sur la voix si besoin (`synchro-voix-animation`).
6. Relire l'orthographe de chaque texte sur le rendu.

## 6. Principes d'excellence
L'effet sert le sens (par exemple « VITESSE » entre en accélérant, « CONFIANCE » avec un mouvement posé). Varier les techniques sans en faire une démonstration. Contraste du texte d'au moins 4,5:1 (3:1 pour le grand texte), repère WCAG cité dans la charte.

## 7. Erreurs à éviter
Déformer les caractères. Superposer deux titres pendant une transition. Placer un texte hors zone de sécurité. Utiliser une police qui n'affiche pas les capitales latines.

## 8. Dépannage
- Glyphes manquants : changer de police, ne pas contourner par des images.
- Texte illisible sur fond chargé : ajouter une protection (voile, ombre) ou changer le fond.
- Texte trop rapide : allonger l'apparition avant d'ajouter des effets.

## 9. Contrôle qualité
Orthographe exacte, accents présents, lisibilité sur smartphone, aucune collision ni coupure, temps de lecture suffisant, une seule définition des polices appliquée (R-FONT).

## 10. Exemple pratique
Chaque bloc d'un numéro de téléphone apparaît sur sa pause dans la voix (entrée E001).

## 11. Compétences associées
`synchro-voix-animation`, `retention-storytelling`, `export-controle-technique`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Vérifier capitales et accents de chaque police avant usage (une serif système les ratait) | Testée | E001 |
| Sortie de l'ancien titre avant l'entrée du nouveau | Testée | E001 |
| Catalogue des techniques et des effets par type de mot | Documentée | Charte qualité §6 |

Aucune technique du catalogue n'a encore de mesure de rendu consignée au journal.
