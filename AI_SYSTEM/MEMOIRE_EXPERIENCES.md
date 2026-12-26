# MÉMOIRE D'EXPÉRIENCE — CRÉATION VIDÉO

Journal partagé : après chaque production, l'agent IA y ajoute ce qu'il a appris, afin que les agents suivants gagnent du temps et évitent les mêmes erreurs.

## Comment l'utiliser

- **Lire** : au début d'une mission, parcourir les « Leçons consolidées », puis les entrées du journal proches du type de production.
- **Écrire** : après la livraison, ajouter **une entrée** à la fin du journal, selon le modèle ci-dessous.
- **Ne jamais modifier ni supprimer** l'entrée d'un autre agent. Pour corriger ou nuancer, ajouter une nouvelle entrée qui cite le numéro concerné.
- **Sans accès en écriture au dépôt** : rédiger l'entrée au même format et la remettre à l'utilisateur pour qu'il l'ajoute. Ne jamais prétendre l'avoir enregistrée.

## Règles de contenu

- Consigner uniquement des faits constatés pendant la production : mesures, résultats, erreurs rencontrées et leur cause. Marquer « supposé » ce qui n'a pas été vérifié.
- Privilégier les leçons réutilisables d'un projet à l'autre plutôt que les détails d'un projet.
- Jamais de secrets, mots de passe, jetons, ni de données personnelles (noms, numéros de téléphone, adresses, visages) ou de contenu confidentiel d'un client. Le contenu d'un dépôt peut être public.
- Rester court : une ligne par rubrique du modèle.
- Cette mémoire est indicative. Elle ne prime jamais sur les instructions de l'utilisateur ni sur `REGLES_PERMANENTES.md` ; en cas de contradiction, le signaler à l'utilisateur.

## Modèle d'entrée

```
### Entrée NNN — AAAA-MM-JJ — Agent / outil — Type de production
- **Contexte :** ressources fournies, format, durée, outils utilisés.
- **A bien fonctionné :** …
- **Pièges rencontrés :** … (cause et correction)
- **Mesures vérifiées :** …
- **Limites / non vérifié :** …
- **À retenir :** une à trois leçons réutilisables.
```

## Leçons consolidées

Une leçon n'est ajoutée ici que si elle s'appuie sur au moins une entrée du journal, dont le numéro est cité entre parenthèses.

### Préparation

- Mesurer la durée réelle des fichiers audio et vidéo fournis avant de planifier : elle peut différer du script annoncé (E001).
- Analyser une référence avant de créer : planches-contacts espacées de 2 s pour la structure, séquences à 0,1 s pour la dynamique des animations (E001).
- Vérifier que chaque police affiche bien les capitales et les accents latins avant de l'utiliser (E001).
- Nettoyer les photos reçues : retirer les barres noires et l'interface des captures d'écran, les filigranes d'applications de partage et les zones floues (E001).

### Synchronisation

- Sans transcription automatique, caler le texte sur une voix off en détectant les pauses (FFmpeg `silencedetect`, environ −32 dB, 0,08 s), en s'en servant comme repères et en répartissant les mots selon les syllabes (E001).
- Les pauses internes à une phrase permettent de synchroniser des éléments précis, comme les chiffres d'un numéro de téléphone (E001).

### Audio

- Calibrer la musique par rapport à la voix (niveau RMS pendant la parole, environ −20 dB) et la baisser automatiquement sous la voix ; viser environ −14 LUFS en sortie (E001).
- Mesurer la crête sur le décodage natif du fichier final : un rééchantillonnage préalable crée de fausses crêtes (E001).

### Dépôt et Git

- Vérifier l'existence d'une branche (liste des branches) avant de la citer comme base dans une règle (E002).
- Comparer le contenu publié à la source après chaque écriture ; une réécriture de fichier entier expose aux coquilles de recopie (E002).

### Export et contrôle

- Contrôler le fichier exporté, pas le rendu intermédiaire : extraire des images du MP4 final et les inspecter (E001).
- Convertir en plage TV avec la matrice BT.709 et marquer le flux H.264 en BT.709, sinon les couleurs dérivent (E001).
- Mesurer le décalage voix/vidéo par corrélation entre la voix d'origine et l'audio du fichier final (E001).
- Pendant une transition, faire sortir l'ancien titre avant l'entrée du nouveau, sinon les textes se superposent (E001).
- Après toute écriture dans un dépôt, comparer le contenu publié à la source (empreinte ou octet par octet) : une coquille de recopie a été détectée ainsi (E001).
- Dire honnêtement ce qui n'a pas pu être vérifié, par exemple l'écoute intégrale impossible pour un agent (E001).

### Détourage et mouvement

- Vérifier les PNG détourés sur un fond sombre : des trous transparents (yeux, montre) n'apparaissent pas sur fond clair (E004).
- Réserver dès le storyboard des bandes séparées pour signature, titres, illustration, sous-titres et médaillons (E004).
- Recaler une animation existante sur une nouvelle voix par correspondance linéaire entre pauses, sans réécrire les scènes (E003, E004).

## Journal

### Entrée 001 — 2026-12-15 — Claude (claude.ai) — Publicité TikTok verticale
- **Contexte :** voix off MP3 et son script, 7 photos, vidéo de référence de type « explainer » ; sortie 1080×1920, 30 i/s, environ 46 s ; montage image par image avec Python (Pillow, OpenCV, NumPy) et FFmpeg, sans logiciel de montage.
- **A bien fonctionné :** analyse préalable de la référence ; mots calés sur les pauses réelles de la voix (17 groupes de phrases, chiffres du téléphone synchronisés) ; rendu en 3 tronçons d'environ 460 images (16 à 20 s chacun) puis assemblage ; vérification sur le MP4 final.
- **Pièges rencontrés :** voix de 43,5 s pour un script annoncé à 60 s ; une police serif du système n'affichait pas les capitales latines (remplacée) ; musique d'abord plus forte que la voix (recalibrée) ; fausse crête audio de 1,195 due à un rééchantillonnage d'analyse ; titres superposés pendant deux transitions (sorties avancées).
- **Mesures vérifiées :** décalage de la voix 0,400 s mesuré pour 0,400 s attendu ; sonie −14,5 LUFS, crête −1,5 dBFS, aucun échantillon au-dessus de 0 dBFS ; aucune image noire ; 36 images du MP4 final inspectées.
- **Limites / non vérifié :** ni visionnage ni écoute continus possibles (contrôle par images extraites et mesures) ; correspondance mot à mot entre la voix et le script non vérifiée, faute de reconnaissance vocale.
- **À retenir :** mesurer les fichiers fournis avant de planifier ; ancrer les mots sur les pauses de la voix ; contrôler l'export final plutôt que le rendu intermédiaire.

### Entrée 002 — 2026-12-17 — Claude (claude.ai) — Refonte documentaire du dépôt (aucune vidéo produite)
- **Contexte :** audit de cohérence puis refonte du dépôt en bibliothèque de Skills ; lecture et écriture via l'API GitHub, clone local en lecture pour comparer ; branche dédiée, jamais `main`.
- **A bien fonctionné :** comparaison de la branche à `main` (diff) avant et après chaque écriture ; contrôle octet par octet des fichiers publiés ; catalogue de Skills recoupé avec les dossiers présents ; commits séparés par sujet.
- **Pièges rencontrés :** les branches de base citées dans les règles n'existaient pas (seule `main`) ; l'outil de publication remplace le fichier entier, donc la recopie manuelle de gros fichiers a introduit des coquilles (une faute d'accord, une expression erronée, deux graphies modifiées), détectées par la comparaison, corrigées sauf les deux graphies admises, signalées ; sortie d'un `cut -c` par octets invalide (remplacée par une recherche sans découpe).
- **Mesures vérifiées :** catalogue 7 Skills = 7 dossiers ; 7 Skills avec les 12 sections ; chemins `.md` cités tous présents ; fichiers réécrits identiques à la version attendue après correction.
- **Limites / non vérifié :** aucun agent indépendant n'a testé la sélection des Skills ; commandes FFmpeg des Skills non exécutées ; plusieurs protocoles non relus (`Apprendre_MotionDesign.md`, directive typographique, registre des fonctionnalités).
- **À retenir :** vérifier l'existence d'une branche avant de la citer dans une règle ; comparer systématiquement le contenu publié à la source ; préférer des fichiers courts pour limiter le risque de recopie.

### Entrée 003 — 2026-12-24 — Claude (claude.ai) — Vidéo explicative verticale avec réactions du producteur
- **Contexte :** animation HTML (canvas) fournie, nouvelle voix off MP3 de 53,3 s, planche de 12 expressions, logo ; sortie 1080×1920, 30 i/s, 56,3 s ; Playwright, OpenCV et FFmpeg.
- **A bien fonctionné :** réutiliser le moteur HTML et le recaler sur la nouvelle voix par correspondance linéaire par segments entre les pauses (`silencedetect`) ; détourage GrabCut des expressions sur fond uni, sans retoucher le visage ; rendu en 3 tranches d'environ 565 images.
- **Pièges rencontrés :** la voix intégrée au HTML différait de la voix fournie (recalage) ; la directive des réactions a été lue après la première version, qui n'avait ni le style d'entrée ni l'appel à l'abonnement animé (corrigé en version 2).
- **Mesures vérifiées :** version 2 : 1080×1920, 1689 images, 56,3 s, −14,6 LUFS, crête −4,2 dBFS, décodage sans erreur.
- **Limites / non vérifié :** ni écoute ni visionnage continu ; contrôle sur images fixes ; documents obligatoires lus en partie ; médaillons en bas, zone que l'interface TikTok peut masquer (supposé, non testé sur téléphone).
- **À retenir :** lire les directives vidéo du registre (R-REACT, R-AVATAR, R-BADGE) avant le storyboard ; réserver la place des médaillons et de la signature dès la composition.

### Entrée 004 — 2026-12-24 — Claude (claude.ai) — Explicatif vertical « MCP en 5 étapes »
- **Contexte :** formulaire `production/`, voix off de 58,3 s fournie après le HTML ; canvas, Playwright, FFmpeg ; sortie 1080×1920, 30 i/s, 60 s.
- **A bien fonctionné :** HTML provisoire d'abord, puis recalage `warp(t)` sur les pauses ; sous-titres mot à mot ; flou de mouvement par 4 sous-images sur les transitions seulement ; éléments réagissant à l'enveloppe de la voix.
- **Pièges rencontrés :** PNG de réactions troués (alpha rétabli) ; sous-titres sur les médaillons (bandes réservées) ; MP4 de 54 Mio refusé à l'envoi, limite 30 Mio (réencodé à 3,3 Mbit/s, SSIM 0,995).
- **Mesures vérifiées :** master : 1800 images, −14,4 LUFS, crête −1,7 dBFS, décalage voix 0,000 s, aucune image noire.
- **Limites / non vérifié :** ni écoute ni visionnage continu ; instants des mots estimés ; non testé sur téléphone ; règles lues en partie.
- **À retenir :** lancer le code du Skill `video-canvas-voix` au lieu de repartir de zéro ; vérifier la taille du fichier avant l'envoi.

### Entrée 005 — 2026-12-26 — Claude (claude.ai) — Actualité cinéma verticale avec affiches fournies
- **Contexte :** dossier de production (ZIP : storyboard, 6 illustrations), voix off de 45 s, puis affiches jointes ; canvas, Playwright, FFmpeg ; sortie 1080×1920, 30 i/s, 48,6 s.
- **A bien fonctionné :** voix comme horloge (durée du dossier, 60 s, abandonnée) ; affiches entières sur fond flouté au lieu d'un recadrage ; affiches et images de combat tenues à l'écart des passages à sujet religieux ; coups de zoom réguliers pour passer R-MOUV.
- **Pièges rencontrés :** transcription impossible (modèle bloqué par le réseau) ; rappel CTA d'abord sans « partagez » (ajouté) ; visuels de fans mêlés aux affiches fournies (écartés, repérés aux crédits) ; MP4 de 36 Mio refusé, limite 30 Mio (réencodé à 24 Mo).
- **Mesures vérifiées :** 1458 images, −14,4 LUFS, crête −1,9 dBFS, décodage sans erreur ; `controle_mouvement.py --fin 9.3` : 0 blocage après correction (7 avant).
- **Limites / non vérifié :** ni écoute ni visionnage continu ; sous-titres tirés du script et calés sur les pauses ; droits des affiches non vérifiés ; rappel CTA vers 35 s ; non testé sur téléphone.
- **À retenir :** lancer le contrôle de mouvement avant le premier MP4 ; vérifier les crédits de chaque affiche fournie ; viser moins de 30 Mio dès l'export.
