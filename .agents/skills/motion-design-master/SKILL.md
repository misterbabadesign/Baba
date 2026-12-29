---
name: motion-design-master
description: Point d'entrée du dépôt. À charger pour toute production motion design (vidéo, pub, clip, explainer), toute analyse de vidéo de référence (MRI) ou toute évolution du dépôt. Indique quoi lire, quels Skills activer et comment contribuer.
---

# Master Motion Design — point d'entrée

**Ce que c'est.** Un référentiel pour un agent IA unique qui conçoit, produit, contrôle et livre des vidéos motion design, et qui laisse après chaque production ce qu'il a appris pour le suivant.

**Principe.** Lire peu au départ, charger le reste selon la tâche. Une règle n'a qu'une définition : `AI_SYSTEM/REGISTRE_DES_REGLES.md`.

## 1. Lecture en couches

| Couche | Fichiers | Quand |
| --- | --- | --- |
| 1. Entrée | Ce fichier | Toujours |
| 2. Règles | `AI_SYSTEM/REGISTRE_DES_REGLES.md` puis `AI_SYSTEM/REGLES_PERMANENTES.md` | Toujours |
| 3. Protocoles de tâche | Voir tableau §3 | Selon la tâche |
| 4. Skills | `.agents/skills/<nom>/SKILL.md` | Selon le brief |
| 5. Références, gabarits, journal | `Apprendre_MotionDesign_INDEX.md` puis la section utile de `Apprendre_MotionDesign.md`, `MODEL_LIBRARY/`, `templates/`, `AI_SYSTEM/MEMOIRE_EXPERIENCES.md` | À la demande |

Confirmer au producteur uniquement les fichiers réellement ouverts (R-HON).

**Obligatoire pour toute vidéo, avant le storyboard :** lire R-VIRAL (`AGENTS.md`), la dernière fiche de `AI_SYSTEM/fiches_creatives/` et `MODEL_LIBRARY/REUSABLE_TECHNIQUES/`. **Avant livraison :** `python3 QUALITY_SYSTEM/controle_mouvement.py video.mp4 AI_SYSTEM/fiches_creatives/NNN.json` (R-MOUV, R-VARIE).

**Obligatoire aussi (R-REEL, R-DRAP, R-PERM, R-ECLAT) :** `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md`.

## 2. Choisir les Skills (procédure en 5 temps)

1. Reformuler le brief en une phrase : objectif, public, plateforme, durée, ressources reçues.
2. Repérer les besoins avec le catalogue ci-dessous.
3. Charger seulement les Skills retenus et leurs « Compétences associées ».
4. En cas de conflit entre deux Skills, appliquer R-PRIO ; entre deux Skills de même niveau, suivre la colonne « Passe avant » du catalogue.
5. Après la production, contrôler avec la section « Contrôle qualité » de chaque Skill utilisé.

### Catalogue

| Skill | À activer quand | Passe avant | Statut dominant |
| --- | --- | --- | --- |
| `direction-artistique` | Création libre ou semi-libre, avant le storyboard | Tous les autres Skills de conception | Documentée |
| `retention-storytelling` | Tout récit : accroche, progression, fin, CTA | `animation-typographique` et `transitions` sur le choix des effets | Documentée |
| `identite-producteur-cta` | Toute vidéo : portrait, logo, signature, CTA, écran final | — ; les valeurs restent dans R-ID, R-CTA, R-SIG | Documentée |
| `composition-profondeur` | Plans avec caméra, photos animées, plusieurs éléments mobiles | — ; la lisibilité du texte l'emporte sur la parallaxe | Documentée |
| `montage-rythme` | Plan des durées, tempo, coupes, musique à tempo marqué | `transitions` sur la nature des coupes | Documentée (une leçon testée) |
| `animation-typographique` | Titres, chiffres, textes animés | — | Documentée |
| `transitions` | Plusieurs scènes enchaînées | — | Documentée |
| `synchro-voix-animation` | Voix off ou chanson fournie, texte à caler sur l'audio | `animation-typographique`, `transitions` et `montage-rythme` (la voix ancre le timing) | Testée (E001) |
| `sound-design-musique` | Tout projet avec son : voix, musique, effets | — ; le calage reste à `synchro-voix-animation` | Testée et documentée |
| `video-canvas-voix` | Produire réellement une vidéo (HTML puis MP4) par code, sans logiciel de montage | — ; applique les autres Skills | Testée (E004) |
| `export-controle-technique` | Toute vidéo, avant livraison | — (dernier maillon) | Testée (E001) |

Ordre habituel d'une production : conception (`direction-artistique`, `retention-storytelling`, `identite-producteur-cta`, `composition-profondeur`), réalisation (`montage-rythme`, `animation-typographique`, `transitions`, `synchro-voix-animation`, `sound-design-musique`), contrôle (`export-controle-technique`, puis le contrôle d'identité et de CTA de `identite-producteur-cta`).

Compétences encore à construire (voir le rapport de la branche) : compositing et animation 3D, éclairage et volumes (aucune source dans le dépôt à ce jour), publicité et communication, écriture de scripts et voix off.

## 3. Protocoles de tâche (couche 3)

| Tâche | À lire |
| --- | --- |
| Toute production vidéo | `AI_SYSTEM/PROCEDURE_NOUVELLE_PRODUCTION.md`, `RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md`, `BRAND_ASSET_SYSTEM/PRODUCER_IDENTITY_MANDATORY_PROTOCOL.md`, `BRAND_ASSET_SYSTEM/PRODUCER_BRAND_CINEMATIC_INTEGRATION.md`, `SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md`, `QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md` |
| Création libre | `CREATIVE_ENGINE/CREATIVE_SURPRISE_ENGINE.md`, `CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md` |
| Mouvement et timing | `MOTION_ENGINE/MOTION_CONTROL_AND_TIMING_PROTOCOL.md` |
| Narration | `STORYTELLING/RETENTION_ARCHITECTURE.md` |
| Vidéo de référence à reconstruire | `MOTION_REFERENCE_INTELLIGENCE/README.md` |
| Évolution du dépôt | `EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md`, R-GIT |

Correspondance avec l'ancienne liste de lecture obligatoire de ce fichier : tous les documents qui y figuraient sont repris ci-dessus ou dans les couches 2 et 5 ; seul l'ordre change (lecture à la demande au lieu de lecture intégrale).

## 4. Trois passes, un seul agent (D5)

1. **Je conçois** : brief, direction artistique, storyboard.
2. **Je produis** : animation, montage, son, export.
3. **Je contrôle comme si je n'avais pas produit** : porte d'export (R-EXP), contrôles des Skills utilisés. Aucune livraison sans passe 3 réussie.

## 5. Contribuer

Après chaque production : ajouter une entrée au journal (R-MEM), puis, si une leçon est réutilisable, l'ajouter à la section « Expériences acquises » du Skill concerné avec le numéro d'entrée et son statut (R-STAT). Ne jamais présenter une hypothèse comme une expérience testée. Proposer un nouveau Skill seulement si aucun Skill existant ne couvre le besoin.

---

## Portes bloquantes (texte d'origine conservé)

**Réactions du producteur (R-REACT, R-AVATAR).** Pour chaque vidéo, lire et appliquer `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` avant le storyboard : apparitions multiples du portrait, à chaque action (nouvelle idée, scène ou temps fort) et à chaque appel à l'action, chacune inscrite au storyboard. Seule une demande explicite pour la production concernée suspend cette règle.

Cette section reprend le texte antérieur de ce fichier, sans changement de sens. Les valeurs de référence sont dans le registre (R-ID, R-CTA, R-FMT, R-HON).

- Every delivered video contains the real approved producer portrait visibly at least once and the official Mister Design logo in the final brand/signature frame. A second, contextual logo appearance may be used when it improves the design.
- Portrait identity, facial traits and body proportions must remain faithful. No fabricated speech, gestures or realistic facial performance.
- Logo artwork, spelling, colors and proportions remain intact. Animate its reveal or surrounding environment, not the logo geometry itself.
- If either approved asset is unavailable, request it and mark final compliance BLOCKED. Do not invent substitutes. An explicit user exception applies only to the named production.
- Every video includes the approved social CTA for following Mister Design on Facebook and TikTok and sharing the video, plus timed reminders for videos longer than 30 seconds, unless the user explicitly disables them for that video.
- Do not deliver as fully verified if export playback, visual inspection or audio review could not be performed. State the exact limitation.
- Unless the user explicitly requests another platform or aspect ratio for the specific production, the final video master MUST be delivered in TikTok-native vertical 9:16 at 1080 × 1920. Apply mobile/TikTok safe areas and verify the exported file's actual dimensions and ratio. If another format is explicitly requested, recompose the layout rather than stretching or cropping the TikTok master.

## Standard créatif et rapport final (texte d'origine conservé)

Create a distinctive visual idea and at least one memorable signature moment. Avoid repeating the same visual formula across projects. Surprise must come from relevance, craft and storytelling, not random effects. Make the first second compelling, maintain purposeful progression, and reward the viewer at the end.

Final report: list deliverables and formats; actual portrait/logo assets and timecodes; CTA placements; checks performed; corrections; remaining limitations; and the experience note. Never claim an export, playback, test or delivery without evidence.


## 6. Immersion sensorielle et réactivité (R-IMMERS)

Pour chaque production, lire `MOTION_IMMERSION_SYSTEM/README.md` et `MOTION_IMMERSION_SYSTEM/MOTION_IMMERSION_MASTER_PROTOCOL.md`. Charger `AUDIO_REACTION_ENGINE.md` dès qu'un son ou une musique est conçu ; charger `INTERACTION_ANIMATION_PROTOCOL.md` pour une interface ou un prototype réellement manipulable. Appliquer `ANTI_REPETITION_PROTOCOL.md` avant chaque nouvelle production et `IMMERSION_QUALITY_GATE.md` avant livraison.

Cartographier les événements majeurs et leurs réponses visuelles/sonores. Utiliser les sons (clics, bips, clochettes, impacts, whooshes, textures ou silences) selon leur fonction et non comme décoration automatique. Distinguer une simulation vidéo d'une interaction fonctionnelle. Préserver lisibilité, accessibilité, confort et cohérence avec R-SON, R-MOUV et R-EXP.
