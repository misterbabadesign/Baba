# Procédure : de l'animation web à un MP4

Valable quand l'animation est dessinée dans une page web (canvas) et qu'il faut un fichier vidéo.

## 1. Principe

Pour les productions du dépôt Directive_MotionDesign, le format final par défaut est TikTok vertical 9:16 (1080 × 1920). Un autre format n'est utilisé que sur demande explicite de l'utilisateur. Vérifier les dimensions réelles après encodage.
Rendre chaque image à partir d'un temps précis (`temps = numéro_image / 30`), pas en temps réel. Le résultat est identique à chaque exécution et ne dépend pas de la puissance de la machine.

## 2. Étapes
1. **Image par image :** un navigateur sans interface (Chromium piloté par Playwright) appelle la fonction de dessin, puis exporte le canvas en JPEG de haute qualité.
2. **Encodage :** envoyer les images à FFmpeg (entrée `image2pipe`), H.264, 30 i/s, `yuv420p`.
3. **Couleurs :** convertir explicitement en BT.709 (`scale=out_color_matrix=bt709:out_range=tv`) et étiqueter le flux (`-colorspace`, `-color_primaries`, `-color_trc`).
4. **Son :** rendre la bande-son hors ligne (`OfflineAudioContext`) en WAV stéréo, puis normaliser (par exemple −14 LUFS, pic ≤ −1,5 dB).
5. **Assemblage :** `-movflags +faststart`, durée forcée (`-t`) à la durée du brief.

## 3. Limites de temps
- Une commande est stoppée après 300 s : découper le rendu en tranches (de l'ordre de 300 à 800 images chacune), une tranche par commande, avec `timeout`.
- Mesure indicative : environ 6 images par seconde de calcul en 1080 × 1920 sur une machine modeste.
- Assembler ensuite les tranches avec le concat de FFmpeg (`-c copy`).

## 4. Pièges rencontrés
- Un paramètre de filtre mal écrit (`d=.3` au lieu de `d=0.3`) fait échouer toute la commande.
- L'environnement peut imposer ses propres réglages x264 : ne pas compter sur un `-crf` précis, vérifier la taille obtenue.
- Un ré-encodage interrompu laisse un fichier **incomplet mais lisible** (ex. 54 s au lieu de 60 s). Toujours revérifier la durée après toute copie ou ré-encodage.
