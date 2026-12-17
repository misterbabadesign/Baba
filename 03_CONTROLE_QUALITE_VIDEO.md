# Contrôle qualité d'une vidéo exportée

**Règle d'or :** on ne déclare « vérifié » que ce qui a réellement été contrôlé, sur le **fichier exporté**, pas sur la source.

## 1. Contrôles techniques (outils)
- `ffprobe` : durée exacte, résolution, fréquence d'images, codec vidéo et audio, pixel format.
- Nombre d'images = durée × fréquence.
- Détection d'images noires (`blackdetect`) et d'images figées (`freezedetect`). Une image figée voulue (écran final) doit être identifiée comme telle.
- Niveau audio (`volumedetect`) : le son n'est ni muet ni saturé.
- Décodage complet sans erreur (`ffmpeg -i fichier -f null -`).

## 2. Contrôles visuels
- Extraire des images **du fichier exporté** : début, milieu et fin de chaque scène, et de part et d'autre de chaque transition.
- Vérifier : orthographe, texte coupé, chevauchements, marges de sécurité, lisibilité sur petit écran, position du logo.
- Les contrôles par échantillons sont annoncés comme tels, jamais comme un contrôle image par image.

## 3. Ce qu'un agent ne peut pas contrôler
- L'écoute (qualité de la voix, équilibre musique/voix).
- La fluidité sur l'appareil de l'utilisateur.
- La correspondance mot à mot voix/sous-titres sans transcription fiable.
À écrire explicitement dans le rapport comme « non vérifié ».

## 4. Après livraison
- Vérifier que chaque fichier annoncé existe dans le dossier de livraison, avec la bonne durée.
- Après une erreur ou une interruption d'outil, relister le dossier avant de dire que tout est livré.

## 5. Synchronisation voix et textes
- Mesurer la voix (durée, pauses) avant de caler les scènes.
- Afficher un numéro, un nom ou un chiffre **au moment où la voix commence à le dire**, jamais avant.
- Sans fichier de voix, ne pas annoncer de synchronisation.


## 6. Format de livraison par défaut

Pour toute production du dépôt Directive_MotionDesign, contrôler par défaut le master TikTok vertical 9:16 (1080 × 1920). Un autre format n'est conforme que si l'utilisateur l'a explicitement demandé pour cette production. Vérifier le ratio et les dimensions du fichier exporté avec les métadonnées réelles ; un écart non autorisé bloque la livraison.
