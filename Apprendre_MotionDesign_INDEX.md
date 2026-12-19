---
role: Index de Apprendre_MotionDesign.md : où lire quoi, quelles parties ignorer, quel Skill s'en sert
quand_le_lire: avant d'ouvrir Apprendre_MotionDesign.md (couche 5), pour ne charger que la section utile
remplace: la lecture intégrale de Apprendre_MotionDesign.md (146 593 octets, 2 565 lignes)
statut: index de lecture ; le fichier d'origine n'est pas modifié
---

# Index de `Apprendre_MotionDesign.md`

## Ce que contient ce fichier

Un recueil de connaissances sur le motion design, compilé par une IA à partir de recherches web (la requête d'origine et un marqueur « 15 pages Web trouvées » sont restés dans le texte, vers la ligne 238). Il se lit comme une succession de guides ajoutés les uns aux autres, d'où la numérotation à plusieurs reprises de 1 à 25, puis de 26 à 58, et de nombreuses check-lists « finales ».

## Statut des valeurs (R-PRIO, niveau 5)

Toutes les valeurs chiffrées de ce fichier sont des **repères indicatifs**, sauf si une règle du registre (R-xxx) ou un Skill les reprend avec un statut. Plusieurs viennent de contextes particulières : cadre 16:9 en unités de la bibliothèque Manim (par exemple les coordonnées de la section 25, « FadeOut en 0.5 s »), publicité de 90 secondes (section 4). Ne pas les appliquer telles quelles à une vidéo TikTok de 30 à 60 secondes.

## Anomalies constatées

| Anomalie | Lignes | Traitement |
| --- | --- | --- |
| Bloc dupliqué : les sections 11 à 25 apparaissent deux fois. La seconde copie ne contient aucune ligne absente de la première (comparaison après normalisation de la mise en forme). | 938–1406 | **Ignorer.** Suppression recommandée (voir ci-dessous) |
| Numérotation répétée (1–9, puis 1–25, puis 26–58) et check-lists cumulatives | tout le fichier | Utiliser le tableau ci-dessous plutôt que les numéros |
| Restes de conversation (requête d'origine, marqueur de pages web) | autour de 238 | Ignorer |
| Vocabulaire propre à Manim (4 occurrences de `wait(`, `FadeOut`, `Manim`) | section 25 | Repères indicatifs uniquement |
| Aucune source sur l'éclairage et les volumes au-delà de quelques mots de vocabulaire de prompt (lignes 481, 498) | — | Pas de Skill d'éclairage tant qu'une source réelle n'existe pas |

**Suppression du doublon (non appliquée dans cette branche, car elle exigerait de réécrire 146 Ko par l'outil de publication).** Pour retirer le bloc dupliqué en local : `sed -i '938,1406d' Apprendre_MotionDesign.md`. Les lignes 936 (résumé) et 937 (vide) restent, puis la section 26 suit. Environ 470 lignes en moins sur 2 565.

## Carte des sections

Le rattachement aux Skills est établi **d'après les titres**. Seules les sections 4 (guide 2), 12, 18, 25, 31 et 36 ont été lues en détail pour cette refonte ; les autres sont rattachées sans relecture complète.

| Lignes | Section (titre d'origine) | Skill lié |
| --- | --- | --- |
| 5–38 | 1. Principes fondamentaux de l'animation (obligatoires) | — |
| 39–82 | 2. Animation d'objets : keyframes et interpolation | — |
| 83–113 | 3. Animation de formes (Shape Layers) | — |
| 114–147 | 4. Animation de texte (Motion Typography) | animation-typographique |
| 148–177 | 5. Arc narratif et hiérarchie visuelle | retention-storytelling |
| 178–194 | 6. Design audio (couche obligatoire pour l'agent IA) | sound-design-musique |
| 195–208 | 7. Anti-patterns (liste d'interdictions pour l'agent IA) | contrôle (tous) |
| 209–224 | 8. Check-list de production (auto-vérification pour l'agent IA) | contrôle (tous) |
| 225–244 | 9. Conseils pratiques (pour l'auto-formation de l'agent IA) | — |
| 245–265 | 1. Les 12 principes fondamentaux de l'animation | — |
| 266–298 | 2. Timing et easing : les règles chiffrées | transitions, montage-rythme |
| 299–339 | 3. Hiérarchie visuelle et charge cognitive | direction-artistique |
| 340–352 | 4. Arc narratif publicitaire | retention-storytelling |
| 353–376 | 5. Animation de formes (Shape Layers) | — |
| 377–404 | 6. Animation de texte (Motion Typography) | animation-typographique |
| 405–421 | 7. Design audio (couche obligatoire) | sound-design-musique |
| 422–441 | 8. Anti-patterns (interdictions pour l'agent IA) | contrôle (tous) |
| 442–460 | 9. Check-list de production (auto-vérification) | contrôle (tous) |
| 461–469 | 10. Règles de préservation produit (rappel) | direction-artistique |
| 470–499 | 11. Anatomie d'un prompt vidéo efficace (structure universelle) | — (génération par IA) |
| 500–529 | 12. Composition caméra : vocabulaire universel | composition-profondeur |
| 530–545 | 13. Typographie cinétique : techniques avancées (sans primitives CSS) | animation-typographique |
| 546–566 | 14. Animation audio-réactive (synchronisation au beat) | synchro-voix-animation |
| 567–585 | 15. Cohérence multi-plans : stratégies de production | direction-artistique |
| 586–636 | 16. Check-list complète (fusion des deux guides) | contrôle (tous) |
| 637–658 | 17. Physique implicite : poids, masse et inertie | transitions |
| 659–681 | 18. Gestion des frames et de la durée | montage-rythme |
| 682–720 | 19. Spacing : la distribution des valeurs entre keyframes | transitions |
| 721–763 | 20. Shape Layers : path operations non destructives | — |
| 764–791 | 21. Psychologie cognitive de l'attention en motion design | retention-storytelling |
| 792–830 | 22. Design sonore synchronisé : la synchrèse audio-image | sound-design-musique |
| 831–858 | 23. Typographie cinétique pour le son coupé (sound-off design) | animation-typographique |
| 859–890 | 24. Conception pour mobile et UI : timing par type d'interaction | — |
| 891–937 | 25. Charge cognitive et limites de production | montage-rythme |
| **938–1406** | **Doublon des sections 11 à 25 — à ignorer** | — |
| 1407–1437 | 26. Parentage et hiérarchie modulaire | composition-profondeur |
| 1438–1469 | 27. Expressions et automatisation | — |
| 1470–1518 | 28. Techniques de révélation avancées | animation-typographique |
| 1519–1547 | 29. Physique des ressorts (springs) et overshoot | transitions |
| 1548–1577 | 30. Check-list complète (fusion finale) | contrôle (tous) |
| 1578–1609 | 31. Synchronisation BPM-frames : le calcul mathématique | synchro-voix-animation, montage-rythme |
| 1610–1633 | 32. Typographie modale : animation par modes de vibration | animation-typographique |
| 1634–1667 | 33. Cohérence multi-plans : vérification déterministe des contraintes | direction-artistique |
| 1668–1716 | 34. Check-list finale (fusion de tous les guides) | contrôle (tous) |
| 1717–1749 | 35. Gouvernance de marque en motion : verrouillage et cohérence | identite-producteur-cta |
| 1750–1793 | 36. Composition dynamique en profondeur : parallaxe et foreground | composition-profondeur |
| 1794–1830 | 37. Production procédurale : animation algorithmique et IA | — |
| 1831–1860 | 38. Check-list finale « premium » (fusion ultime) | contrôle (tous) |
| 1861–1911 | 39. Sound design dérivé du mouvement : le mapping mathématique | sound-design-musique |
| 1912–1948 | 40. Gouvernance de marque par style guide : documenter l'ADN visuel | direction-artistique, identite-producteur-cta |
| 1949–1990 | 41. Charge visuelle et textuelle : design pour l'accessibilité cognitive | animation-typographique |
| 1991–2021 | 42. Check-list finale « premium » (fusion ultime) | contrôle (tous) |
| 2022–2055 | 43. Théorie du vecteur de mouvement : la hiérarchie énergétique | transitions |
| 2056–2095 | 44. Synchrèse : le « weld » perceptif audio-image | sound-design-musique |
| 2096–2138 | 45. Structuration drill-down : réduction de la charge cognitive par segmentation hiérarchique | retention-storytelling |
| 2139–2174 | 46. Check-list finale « premium » (fusion ultime) | contrôle (tous) |
| 2175–2206 | 47. La théorie du spacing : la maîtrise absolue du mouvement | transitions |
| 2207–2232 | 48. Gouvernance de marque par actifs récurrents : les 5 principes de cohérence en vidéo IA | direction-artistique, identite-producteur-cta |
| 2233–2258 | 49. Typographie cinétique : ergonomie, accessibilité et charge cognitive | animation-typographique |
| 2259–2292 | 50. Check-list finale « premium » (fusion ultime) | contrôle (tous) |
| 2293–2341 | 51. Framework motion : le comportement de marque comme contrat | identite-producteur-cta |
| 2342–2367 | 52. Génération sonore guidée par le mouvement : le guide sound | sound-design-musique |
| 2368–2400 | 53. Mise en scène générative contrôlée : la continuité spatiale | composition-profondeur |
| 2401–2432 | 54. Check-list finale « premium » (fusion ultime) | contrôle (tous) |
| 2433–2457 | 55. Brand DNA programmatique : la contrainte déterministe | direction-artistique, identite-producteur-cta |
| 2458–2496 | 56. Stabilité par verrouillage d'identité : identity lock et negative cues | direction-artistique |
| 2497–2528 | 57. Master Reference Assets : l'ancrage multimodal | direction-artistique, identite-producteur-cta |
| 2529–2565 | 58. Check-list finale « premium » (fusion ultime) | contrôle (tous) |

Les numéros de ligne correspondent à `Apprendre_MotionDesign.md` tel qu'il est aujourd'hui. Si le doublon est supprimé ou si le fichier est modifié, régénérer cette carte.
