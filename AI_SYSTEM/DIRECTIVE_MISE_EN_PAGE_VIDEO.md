# Directive permanente : mise en page des vidéos (R-PAGE, R-TEL)

Demandée par le producteur le 2026-12-25. S'applique à toutes les futures vidéos, sauf demande explicite contraire pour une production. Statut : Documentée.

## 1. Rien ne se superpose (R-PAGE)

- Aucun texte, carte, icône, particule ou spectre ne passe sur un autre élément : ce n'est pas professionnel.
- Les sous-titres ont leur propre bande, sous les événements, et ne les barrent jamais. Si la place manque, réduire ou déplacer le contenu.
- Le téléphone reste entier : textes et cartes à côté, jamais dessus.
- Le spectre audio est tout en bas, sous les sous-titres.
- Les mouvements de caméra ne font pas entrer le contenu dans la bande des sous-titres.

## 2. Bandes de référence (1080 × 1920)

| Bande | Hauteur (y) |
| --- | --- |
| Signature (R-BADGE) et titres | 0 à 725 |
| Contenu : téléphone d'un côté, cartes de l'autre | 750 à 1400 |
| Sous-titres | 1440 à 1610 |
| Spectre et portrait de réaction | après 1620 |

TikTok pose son interface sur le bas de l'image : vérifier en essai privé que les sous-titres restent lisibles.

## 3. Vrais téléphones (R-TEL)

Toute illustration montrant un téléphone utilise un visuel d'appareil réel (photo autorisée ou image officielle), jamais un téléphone dessiné. Source employée le 2026-12-25 : dépôt public `fastlane/frameit-frames`, dossier `latest/`. Sa licence n'a pas été vérifiée : la contrôler avant une publicité payante.

## 4. Appel à l'abonnement (R-CTAV)

Le style est celui de `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` §8, à lire avant de coder.

- Il vaut pour chaque CTA, rappel intermédiaire compris. Une pastille, un bandeau ou un texte seul ne compte pas.
- Le rappel intermédiaire a son propre plan ou une bande libre réservée au storyboard.
- Base de code : `social()` et `medal()` dans `.agents/skills/video-canvas-voix/scripts/`. `social()` ouvre la barre sans la refermer : ajouter la fermeture.

## 5. Contrôle avant livraison

Extraire une image environ toutes les 1,5 s et à chaque CTA, puis les regarder : aucun chevauchement, téléphone entier, style du CTA présent. Noter les timecodes des CTA dans le rapport.
