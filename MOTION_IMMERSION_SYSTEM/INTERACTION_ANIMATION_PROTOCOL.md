# INTERACTION & ANIMATION PROTOCOL

## Périmètre
Ce document concerne les interfaces réellement interactives, prototypes, expériences web et démonstrations manipulables. Pour une vidéo linéaire, appliquer uniquement la mise en scène audiovisuelle : ne pas prétendre qu'un clic simulé constitue une interaction réelle.

## Cycle d'une interaction
1. Déclencheur explicite : clic, survol, focus clavier, glissement, saisie ou changement d'état.
2. Réponse immédiate : état visuel lisible et retour sonore facultatif.
3. Transition : durée et easing cohérents avec la hiérarchie de l'action.
4. Résultat : confirmation, progression, erreur ou état inchangé clairement indiqué.
5. Retour : permettre l'annulation ou la répétition lorsque cela est pertinent.

## États à considérer
Normal, hover, focus visible, pressed, loading, success, error, disabled et empty. Ne créer que les états utiles au composant.

## Accessibilité et robustesse
- Toute action au pointeur doit avoir une alternative clavier pertinente.
- Ne pas utiliser la couleur ou le son comme seul indicateur.
- Respecter les préférences de réduction des animations.
- Éviter le clignotement rapide, les mouvements continus inutiles et les sons automatiques intrusifs.
- Maintenir une hiérarchie claire sur mobile et préserver les zones tactiles.
- Les contrôles doivent fonctionner réellement ; aucun bouton décoratif ne doit être présenté comme actif.

## Spécification par composant
Pour chaque interaction, définir : événement, état initial, état final, feedback visuel, feedback sonore éventuel, durée, easing, accessibilité clavier, comportement mobile, erreur et méthode de test.
