---
name: montage-rythme
description: Calculer les durées en images, construire la courbe de tempo, limiter la charge à l'écran et caler les coupes sur le tempo d'une musique. À activer au storyboard et au montage de toute vidéo.
---

# Montage et rythme

## 1. Identité
Durées, tempo, charge simultanée et coupes. Sources : charte qualité partie II §13 ; `Apprendre_MotionDesign.md` sections 18, 25 et 31 (voir `Apprendre_MotionDesign_INDEX.md`), dont les valeurs sont des **repères indicatifs**. Le calage sur la voix reste à `synchro-voix-animation`.

## 2. Objectif
Un rythme qui varie, une durée exacte, des éléments toujours lisibles et des coupes posées au bon moment.

## 3. Quand l'utiliser
Au storyboard (plan des durées), au montage, et dès qu'une musique impose un tempo.

## 4. Conditions préalables
Cadence d'images du master, durée cible (CTA compris, voir `identite-producteur-cta`), durée réelle des fichiers audio, texte à afficher, éventuel BPM.

## 5. Méthode d'exécution
1. **Convertir les durées en images** selon la cadence réelle. Repères de la référence à 30 i/s : mouvement standard 12 à 18 images, mouvement lourd ou premium 20 à 30, stabilisation après dépassement 6 à 12. À une autre cadence, garder les mêmes secondes et recalculer les images (60 i/s : doubler). Une confusion de cadence rend une pièce deux fois plus rapide ou lente que prévu.
2. **Estimer la durée d'un déplacement** avec la formule indicative `images ≈ 6 + 16 × (distance ÷ largeur du cadre)`, puis ajuster selon le poids perçu, pas selon le goût.
3. **Temps de lecture** d'un texte : environ mots ÷ 3 × 30 images à 30 i/s (lecture ≈ 3 mots par seconde), minimum 24 images.
4. **Construire la courbe de tempo** : lent (mise en place), moyen-rapide (contenu), rapide (résultats), lent (conclusion). Pour une vidéo courte, la comprimer sans supprimer la conclusion.
5. **Limiter la charge** : repère de la référence, 6 éléments activement visibles au maximum. Au-delà, atténuer les anciens, retirer ceux qui ont servi ou scinder la scène.
6. **Varier** : pas le même type d'animation sur deux scènes consécutives ; alterner couleurs d'emphase, dispositions et rythme.
7. **Coupes sur musique** : frames par temps = cadence ÷ (BPM ÷ 60) ; couper par 4 ou 8 mesures (une mesure = 4 temps en 4/4) ; placer les coupes sur les crêtes de la forme d'onde (grosse caisse). Quand le résultat n'est pas un entier (30 i/s à 140 BPM donne 12,86), placer chaque coupe au calcul `arrondi(n × cadence × 60 ÷ BPM)` plutôt que d'additionner une valeur tronquée (méthode proposée ici, à expérimenter).
8. **Vérifier** que la somme des plans égale la durée cible.

## 6. Principes d'excellence
Le rythme sert le message. Les temps forts de la musique s'alignent sur le montage quand cela le renforce, sans rendre tout prévisible. La conclusion n'est ni précipitée ni prolongée.

## 7. Erreurs à éviter
Tempo uniforme. Textes laissés moins longtemps qu'il n'en faut pour les lire. Plus de 6 éléments actifs sans atténuation. Reprendre sans réflexion les valeurs de la référence pour une vidéo verticale courte : elles viennent d'un cadre 16:9 et d'une publicité de 90 secondes.

## 8. Dépannage
- Pièce qui paraît deux fois trop rapide : vérifier la conversion secondes en images.
- Scène surchargée : atténuer les anciens éléments (repère : opacité 0,3), les retirer ou diviser la scène.
- La référence recommande de ne jamais faire de coupe dure ; le catalogue de `transitions` contient le Match Cut, qui est une coupe motivée. Dans ce dépôt, `transitions` prévaut : toute coupe doit avoir une raison écrite.

## 9. Contrôle qualité
Somme des durées de plans = durée cible ; cadence d'export = cadence prévue (`ffprobe`) ; temps de lecture suffisant pour chaque texte ; pas plus de 6 éléments actifs sans atténuation ; courbe de tempo identifiable ; pas de répétition d'animation entre scènes voisines ; coupes sur musique placées sur des crêtes vérifiées.

## 10. Exemple pratique
Un texte de 9 mots à 30 i/s : 9 ÷ 3 × 30 = 90 images, soit 3 secondes de maintien (conception, non produit). Sur le brief de `examples/TEST_SELECTION_SKILLS.md` : 30 secondes, CTA final réservé dans les dernières secondes.

## 11. Compétences associées
`retention-storytelling`, `synchro-voix-animation`, `transitions`, `animation-typographique`, `identite-producteur-cta`, `export-controle-technique`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Mesurer la durée réelle des fichiers fournis avant de planifier | Testée | E001 |
| Conversion images/secondes, formule de durée, courbe de tempo, limite de 6 éléments, coupes sur BPM | Documentée | `Apprendre_MotionDesign.md` §18, §25, §31 |
| Placement des coupes par `arrondi(n × cadence × 60 ÷ BPM)` | À expérimenter | Proposition de ce Skill |

Aucune production consignée n'a encore validé les repères de durée en images.
