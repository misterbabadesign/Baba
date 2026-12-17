---
name: sound-design-musique
description: Concevoir et régler la bande sonore d'une vidéo : effets, musique, voix off, équilibre des niveaux. À activer dès que le projet comporte du son.
---

# Sound design et musique

## 1. Identité
Choix et mixage des sons. Sources : charte qualité partie II §14, §15 et §16, `REGLES_PERMANENTES` §9. Le **calage** du texte sur la voix est traité par `synchro-voix-animation`, la **mesure** du fichier final par `export-controle-technique`.

## 2. Objectif
Une bande sonore cohérente avec l'univers, où la voix reste intelligible et où les effets soulignent les mouvements importants.

## 3. Quand l'utiliser
Tout projet avec voix off, musique, bruitages ou ambiance. S'il n'y a pas de son, le dire dans le rapport.

## 4. Conditions préalables
Demande du producteur sur voix off et musique (respecter exactement : présente, absente ou facultative), droits des sons utilisés, storyboard avec accents narratifs.

## 5. Méthode d'exécution
1. **Lire la demande audio** : ne jamais ajouter de voix off automatiquement ; ne produire aucune voix si elle est interdite.
2. Choisir une musique cohérente avec le sujet et le public ; construire une progression émotionnelle et prévoir une fin musicale propre.
3. Choisir les effets (whooshes, impacts, clics, textures, ambiances) en les rattachant aux mouvements importants du storyboard ; éviter les effets répétitifs ou agressifs.
4. Régler l'équilibre voix / musique / effets : musique sous la voix (valeurs de référence dans `synchro-voix-animation` §12), effets qui ne masquent jamais la voix.
5. Soigner fondus et transitions audio ; pas de coupure brutale.
6. Vérifier les droits d'utilisation de chaque son.
7. Mesurer le fichier final selon `export-controle-technique`.

## 6. Principes d'excellence
Le son sert la narration. Les temps forts musicaux s'alignent sur le montage quand cela le renforce, sans tout rendre prévisible.

## 7. Erreurs à éviter
Transposer sans réflexion une cible de sonie de diffusion télévisée (la charte cite −23 LUFS EBU R128) aux réseaux sociaux, dont la cible utilisée en E001 était environ −14 LUFS. Laisser la musique couvrir la voix. Utiliser des sons sans droits.

## 8. Dépannage
- Voix peu intelligible : baisser la musique sous la voix avant de toucher à la voix.
- Saturation ou fausse crête : refaire la mesure sur le décodage natif du fichier final.
- Fin abrupte : allonger le fondu ou composer une clôture musicale.

## 9. Contrôle qualité
Demande audio respectée ; voix intelligible sur toute la durée ; niveaux, crêtes et fondus mesurés ; synchro des effets contrôlée ; droits vérifiés. Écoute intégrale impossible pour l'agent : le déclarer et lister les mesures faites (R-HON).

## 10. Exemple pratique
Entrée E001 : musique recalée sous la voix, sortie ≈ −14,5 LUFS, crête − 1,5 dBFS, aucun échantillon au-dessus de 0 dBFS.

## 11. Compétences associées
`synchro-voix-animation`, `export-controle-technique`, `transitions`, `retention-storytelling`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Musique recalée sous la voix, sortie proche de −14 LUFS pour un format social | Testée | E001 |
| Mesure de crête sur décodage natif, pas après rééchantillonnage | Testée | E001 |
| Règles de choix des effets et de la musique | Documentée | Charte §14-§15 |

Une seule production : rien n'est encore Validée. Aucune bibliothèque d'effets sonores n'est répertoriée dans le dépôt.
