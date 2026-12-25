---
name: video-canvas-voix
description: Produire une vidéo motion design verticale par code (HTML canvas puis MP4), calée sur une voix off réelle. À activer quand aucun logiciel de montage n'est disponible.
---

# Vidéo par code : canvas, voix, export

## 1. Identité
Chaîne de production complète : animation canvas, recalage sur la voix, mixage, export, contrôle.

## 2. Objectif
Livrer d'abord un HTML autonome jouable, puis un MP4 1080 × 1920 (R-LIVR), sans repartir de zéro.

## 3. Quand l'utiliser
Explicatif, étapes, liste, CTA animé. Pas pour monter des rushes filmés.

## 4. Conditions préalables
Python (Pillow, NumPy, SciPy), Node avec Playwright et Chromium, FFmpeg, police Poppins (chemins dans `build.py`). Voix fournie (R-VOIX).

## 5. Méthode d'exécution
1. Lire les règles (registre) et `AI_SYSTEM/MEMOIRE_EXPERIENCES.md`.
2. Écrire les scènes dans `scenes.js` sur une chronologie provisoire (« temps animation »). Le contenu fourni est un exemple (sujet MCP) : le remplacer, sans supprimer les CTA. Lire d'abord `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` §8 (R-CTAV) et `AI_SYSTEM/DIRECTIVE_MISE_EN_PAGE_VIDEO.md` (R-PAGE, R-TEL), et adapter les positions de l'exemple.
3. Copier `scripts/` sous un nouveau nom dans le dépôt de travail avant de modifier, pour garder l'exemple.
4. Sans voix : livrer le HTML et le texte, puis attendre (R-VOIX). `build.py` exige un audio : pour ce premier HTML, lui donner un silence de la durée cible.
5. Voix reçue : mesurer la durée et les pauses (`silencedetect`, −35 dB, 0,12 s). Dans `timeline.js`, remplir `K` (paires [temps voix, temps animation]) et `CAP` (phrases mesurées). Déplacer aussi `BURST` et le repère `11.3` du flash.
6. Depuis un dossier de travail hors dépôt : `python3 build.py voix.mp3`, puis `node export.js still 0.1 9.8 …` et regarder les images.
7. `node export.js full` produit `video.mp4` (sans son) et `music.f32`.
8. Mixer et normaliser :
```
ffmpeg -i voix_n.wav -f f32le -ar 48000 -ac 1 -i music.f32 -filter_complex "[0:a]apad=whole_dur=60,asplit[v][k];[1:a]volume=0.3[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[d];[v][d]amix=inputs=2:normalize=0,afade=t=out:st=59.2:d=0.8[a]" -map "[a]" -t 60 -ar 48000 -ac 2 mix.wav
ffmpeg -i video.mp4 -i mix.wav -af loudnorm=I=-14:TP=-2:LRA=11 -ar 48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart -t 60 final.mp4
```
En E004, `loudnorm` a été fait en deux passes (mesure puis valeurs `measured_*`) : préférer cette forme.

9. Si l'envoi est limité en taille : réencoder (`-b:v 3300k -maxrate 4500k -bufsize 9000k`).

Durée : 60 s est codée dans `DUR`, `export.js` (1800 images) et les commandes.

## 6. Principes d'excellence
- Variété de transitions (iris, diagonale, bandes, zoom) avec la scène précédente dessous.
- Mouvement continu discret (caméra), coups de zoom au début des phrases.
- Éléments réactifs à l'enveloppe de la voix ; ondes et particules à l'arrivée d'une idée.
- Animations déterministes : `render(t)` ne dépend que de `t`, donc aperçu et export sont identiques.
- Signature, titres, illustration, sous-titres et médaillons ont chacun leur bande.

## 7. Erreurs à éviter
Afficher des sous-titres non comparés à la voix sans le dire. Utiliser les PNG de réactions sans vérifier l'alpha. Publier la voix ou un fichier personnel dans le dépôt.

## 8. Dépannage
- Yeux ou montre transparents : `build.py` rétablit l'alpha dans `cut/`, sans toucher aux originaux.
- Police absente : installer ou changer les chemins, puis vérifier les accents.

## 9. Contrôle qualité
`ffprobe` (format, nombre d'images), `ebur128` (R-SON), décodage complet, `blackdetect`, corrélation voix/MP4, images extraites du fichier final. Déclarer ce qui n'a pas été écouté ni vu en continu (R-HON).

## 10. Exemple pratique
« Comprendre les MCP en 5 étapes », 60 s (E004).

## 11. Compétences associées
`synchro-voix-animation`, `transitions`, `animation-typographique`, `export-controle-technique`, `identite-producteur-cta`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Recalage par correspondance linéaire entre pauses | Testée | E003, E004 |
| Flou de mouvement par sous-images sur les seules transitions | Testée | E004 |
| Alpha des réactions à réparer | Testée | E004 |
| Instants des mots estimés d'après la longueur, non vérifiés à l'écoute | Limite connue | E004 |

Retours du producteur sur la vidéo : pas encore recueillis.
