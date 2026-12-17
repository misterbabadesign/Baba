---
name: export-controle-technique
description: Vérifier le fichier vidéo réellement exporté (format, couleur, audio, synchro, intégrité) avant toute livraison. À activer à la fin de chaque production vidéo.
---

# Export et contrôle technique

## 1. Identité
Contrôle qualité de l'export. Ce Skill donne la **méthode** ; les critères bloquants et le rapport final sont définis dans `QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md` (R-EXP), qui fait foi.

## 2. Objectif
Prouver que le fichier livré est conforme, au lieu de supposer que le projet ou le rendu intermédiaire l'est.

## 3. Quand l'utiliser
Avant toute livraison, et après chaque correction (revérifier les passages modifiés et leurs raccords).

## 4. Conditions préalables
Le fichier exporté réel, un outil de mesure disponible (FFmpeg/ffprobe ou équivalent), la liste des éléments obligatoires du brief (portrait, logo, CTA, durée, format).

## 5. Méthode d'exécution
1. **Métadonnées** : `ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,color_space,duration -of default=nw=1 fichier.mp4`. Comparer à R-FMT (1080 × 1920 par défaut), à la cadence et à la durée demandées.
2. **Images** : extraire des images du MP4 final (début, transitions, apparitions portrait/logo, CTA, fin) et les inspecter ; chercher images noires, textes coupés, chevauchements.
3. **Couleur** : pour un H.264 SDR, convertir avec la matrice BT.709 en plage TV et marquer le flux en BT.709, sinon les couleurs dérivent.
4. **Audio** : mesurer sonie et crête sur le décodage natif du fichier final (cible utilisée en E001 : environ −14 LUFS, crête inférieure à 0 dBFS). Ne pas mesurer après rééchantillonnage : il crée de fausses crêtes.
5. **Synchro** : mesurer le décalage voix/vidéo par corrélation entre la voix d'origine et l'audio du fichier final.
6. **Publication** : après toute écriture dans un dépôt, comparer le contenu publié à la source (empreinte ou comparaison octet par octet).
7. **Rapport** : remplir le rapport final de R-EXP, avec une liste exacte des contrôles non réalisés.

## 6. Principes d'excellence
Contrôler le livrable, pas le projet. Nommer précisément chaque blocage. Un score élevé ne masque jamais un critère bloquant.

## 7. Erreurs à éviter
Déclarer « visionné » ou « écouté en entier » quand seules des images extraites ont été vues. Valider un format d'après les réglages du projet plutôt que d'après les métadonnées. Mesurer la crête sur un audio rééchantillonné.

## 8. Dépannage
- Couleurs ternes ou décalées : revoir la conversion BT.709 et le marquage du flux.
- Fausse crête audio : refaire la mesure sur le décodage natif.
- Décalage constant voix/vidéo : le corriger au montage puis réexporter et remesurer.

## 9. Contrôle qualité
Toutes les lignes du rapport final de R-EXP sont renseignées ; chaque contrôle est marqué « réalisé » avec sa preuve ou « non réalisé » avec sa raison.

## 10. Exemple pratique
Entrée E001 : 36 images du MP4 final inspectées, décalage de voix 0,400 s mesuré pour 0,400 s attendu, aucune image noire, aucun échantillon audio au-dessus de 0 dBFS.

## 11. Compétences associées
`synchro-voix-animation`, `retention-storytelling`, `animation-typographique`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Inspecter des images extraites du MP4 final, pas le rendu intermédiaire | Testée | E001 |
| BT.709, plage TV, flux marqué BT.709 | Testée | E001 |
| Mesure de crête sur décodage natif | Testée | E001 |
| Décalage voix/vidéo par corrélation | Testée | E001 |
| Comparaison contenu publié / source après écriture dans un dépôt | Testée | E001 |
| Les commandes FFmpeg ci-dessus sont de la syntaxe standard, non réexécutées lors de la rédaction de ce Skill | À vérifier à la prochaine production | — |

Visionnage et écoute continus impossibles pour l'agent en E001 : contrôle par images extraites et mesures. Une telle limite se déclare (R-HON).
