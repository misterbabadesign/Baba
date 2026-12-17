---
name: synchro-voix-animation
description: Caler textes, animations et musique sur une voix off ou une chanson fournie, sans transcription automatique. À activer dès qu'un fichier audio parlé ou chanté doit piloter le timing.
---

# Synchro voix / animation

## 1. Identité
Synchronisation de la narration, de la musique et de l'animation. Domaine : montage audio-vidéo, caler des mots, des chiffres et des transitions sur l'audio réel.

## 2. Objectif
Que chaque mot ou information apparaisse au moment où il est dit, que la musique laisse la voix intelligible, et que le décalage mesuré sur l'export soit celui qui était prévu.

## 3. Quand l'utiliser
Voix off MP3 fournie, chanson avec paroles, script à afficher en sous-titres ou en titres animés, numéro de téléphone ou chiffres lus à l'écran.

## 4. Conditions préalables
Fichier audio réel, script ou paroles validés (ne pas inventer de transcription), cadence d'images cible, outil de mesure audio disponible (FFmpeg ou équivalent).

## 5. Méthode d'exécution
1. **Mesurer la durée réelle** de chaque fichier fourni avant de planifier. Elle peut différer du script annoncé.
2. **Détecter les pauses** de la voix pour obtenir des repères : `ffmpeg -i voix.mp3 -af silencedetect=noise=-32dB:d=0.08 -f null -`.
3. **Découper le script en groupes de phrases** correspondant aux pauses ; répartir les mots d'un groupe selon le nombre de syllabes.
4. **Utiliser les pauses internes** d'une phrase pour ancrer des éléments précis (par exemple chaque bloc d'un numéro de téléphone).
5. **Planifier les entrées** de texte juste avant le mot dit ; faire **sortir l'ancien titre avant l'entrée du nouveau**.
6. **Régler la musique** : environ −20 dB RMS pendant la parole, baisse automatique sous la voix.
7. **Exporter, puis mesurer** le décalage voix/vidéo sur le fichier final (voir `export-controle-technique`).

## 6. Principes d'excellence
Le texte arrive sur l'accent de la voix, jamais après. Une information essentielle n'est pas coupée par un autre élément. Le temps de lecture reste suffisant (règle générale de la charte qualité, partie II, §17).

## 7. Erreurs à éviter
Planifier sur la durée du script plutôt que sur celle de la voix. Se fier au rendu intermédiaire. Afficher des mots que la voix ne dit pas, sans le signaler.

## 8. Dépannage
- Voix plus courte que prévu : replanifier toute la timeline sur la durée réelle, ne pas étirer artificiellement l'audio.
- Titres superposés pendant une transition : avancer la sortie de l'ancien titre.
- Musique qui couvre la voix : recalibrer le niveau RMS par rapport à la parole.

## 9. Contrôle qualité
Décalage mesuré = décalage attendu ; aucune superposition de titres ; voix intelligible sur toute la durée ; chiffres lus alignés sur l'audio. Mention explicite de ce qui n'a pas pu être écouté ou comparé mot à mot (R-HON).

## 10. Exemple pratique
Pub TikTok verticale d'environ 46 s : 17 groupes de phrases calés sur les pauses réelles, chiffres du téléphone synchronisés (entrée E001 du journal).

## 11. Compétences associées
`animation-typographique`, `export-controle-technique`, `retention-storytelling`.

## 12. Expériences acquises

| Leçon | Statut | Source |
| --- | --- | --- |
| Voix de 43,5 s pour un script annoncé à 60 s : mesurer avant de planifier | Testée | E001 |
| Calage sur pauses détectées (environ −32 dB, 0,08 s) et répartition par syllabes | Testée | E001 |
| Musique recalée à environ −20 dB RMS sous la voix, sortie environ −14 LUFS | Testée | E001 |
| Sortie de l'ancien titre avant l'entrée du nouveau | Testée | E001 |
| Correspondance mot à mot voix/script non vérifiée faute de reconnaissance vocale | Limite connue | E001 |

Une seule production : aucune leçon n'est encore Validée (R-STAT).
