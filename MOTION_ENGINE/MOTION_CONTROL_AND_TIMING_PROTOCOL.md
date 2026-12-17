# MOTION ENGINE — CONTRÔLE DU MOUVEMENT ET DU TIMING

## Objectif
Obtenir des mouvements intentionnels, fluides, lisibles et précisément synchronisés. La qualité ne se mesure pas au nombre de mouvements, mais à leur maîtrise.

## Fiche de mouvement obligatoire
Pour chaque mouvement significatif du storyboard, définir :
- élément animé et état de départ/arrivée ;
- timecode d'entrée, durée et sortie ;
- position, trajectoire, échelle, rotation et profondeur ;
- vitesse, accélération et décélération ;
- courbe d'interpolation/easing ;
- anticipation, inertie, overshoot et settle, uniquement si justifiés ;
- mouvement de caméra et relation avec le sujet ;
- synchronisation avec voix, musique, bruitage ou accent narratif ;
- intention émotionnelle et critère de réussite.

## Principes de maîtrise
- Éviter les départs/arrêts brusques non intentionnels.
- Utiliser des transitions de vitesse cohérentes ; préserver la continuité de position, vitesse et accélération lorsque le mouvement le demande.
- Contrôler le rythme, les espacements, les trajectoires et les hiérarchies de mouvement.
- Réserver les accélérations fortes, impacts, rotations et zooms aux moments qui les justifient.
- Stabiliser les éléments qui doivent rester lisibles ; ne pas animer simultanément tout ce qui est à l'écran.
- Synchroniser les mouvements aux accents sonores sans sacrifier la narration ni la lisibilité.
- Vérifier les mouvements aux points de transition et à vitesse normale, pas uniquement image par image.

## Caméra et profondeur
Préciser si le mouvement vient de la caméra, de l'objet ou des deux. Éviter les mouvements contradictoires. Maintenir des repères spatiaux cohérents et protéger les zones de lecture des textes, du portrait et du logo.

## Contrôle technique
Sur le rendu, rechercher :
- saccades, jitter, tremblements et changements de vitesse involontaires ;
- glissements, téléportations, collisions et chevauchements non prévus ;
- clipping, déformations, scintillement, halos ou artefacts ;
- mouvements qui rendent un texte ou un logo illisible ;
- désynchronisation avec le son ;
- incohérences de perspective ou de profondeur.

## Validation
Corriger chaque défaut perceptible qui nuit à la compréhension ou à la finition. Après correction, revoir le passage concerné et ses raccords. Si les outils ne permettent pas un contrôle visuel complet, déclarer exactement ce qui reste non vérifié.
