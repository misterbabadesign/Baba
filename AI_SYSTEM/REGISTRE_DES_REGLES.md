---
role: Carte des sources de vérité, hiérarchie de priorité, décisions de cohérence
quand_le_lire: toujours (couche 2, avec SKILL.md) ; en cas de doute sur la valeur d'une règle
remplace: les définitions concurrentes de ces règles dans les autres fichiers (qui doivent y renvoyer)
statut: fusionné dans main (PR n°1 et n°2) ; D2 et D8 validées explicitement le 2026-12-17 ; D9 à D11 validées explicitement le 2026-12-24 ; D1, D3 à D7 proposées en phase 1 et fusionnées sans validation distincte
---

# Registre des règles — une règle, une valeur, une source

Une règle s'écrit à un seul endroit. Tout autre fichier la cite par son identifiant (ex. « voir R-FMT ») sans en recopier la valeur. Si deux fichiers donnent des valeurs différentes, la source indiquée ci-dessous fait foi et l'autre fichier doit être corrigé.

## 1. Hiérarchie de priorité (R-PRIO)

En cas de conflit, le niveau le plus haut gagne. Un conflit détecté est signalé au producteur, jamais tranché en silence.

| Niveau | Contenu | Où |
| --- | --- | --- |
| 1 | Consigne explicite du producteur pour cette production, y compris les dérogations nommées | Demande courante |
| 2 | Règles permanentes et ce registre | `AI_SYSTEM/REGLES_PERMANENTES.md`, ce fichier |
| 3 | Protocoles spécialisés (portes bloquantes) | `QUALITY_SYSTEM/`, `BRAND_ASSET_SYSTEM/`, `SOCIAL_GROWTH_SYSTEM/`, `REFERENCE_SYSTEM/` |
| 4 | Skills : méthodes réutilisables | `.agents/skills/` |
| 5 | Références de savoir et valeurs indicatives | `Apprendre_MotionDesign.md`, `charte_qualite_motion_design_agents_IA.md`, `MODEL_LIBRARY/` |
| 6 | Mémoire d'expériences (indicative) | `AI_SYSTEM/MEMOIRE_EXPERIENCES.md` |

Le niveau 1 de `REGLES_PERMANENTES` §1 (demande, brief, format demandé, référence, choix libres) reste valable à l'intérieur du niveau 1 ci-dessus.

## 2. Règles et leur source unique

| ID | Règle (valeur) | Source unique | Vérification |
| --- | --- | --- | --- |
| R-AGT | Un seul agent responsable de bout en bout, sans sous-agents. Le contrôle se fait en passes successives (voir D5). | `REGLES_PERMANENTES` §2 | Le rapport final nomme les trois passes |
| R-FMT | Format par défaut : TikTok vertical 9:16, 1080 × 1920, sauf demande explicite pour cette production | `REGLES_PERMANENTES` §4 et §23 | `ffprobe` sur le fichier exporté |
| R-CTA | CTA final (suivre Mister Design sur Facebook et TikTok ET partager) sur écran dédié ; rappels environ toutes les 30 s au-delà de 30 s ; désactivable seulement par demande explicite pour la production ; style visuel : R-CTAV | `SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md` | Timecodes dans le rapport |
| R-CTAV | Style visuel obligatoire de chaque CTA, rappels intermédiaires compris ; une pastille ou un texte seul ne compte pas | `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` §8 | Images de chaque CTA et sons synchronisés |
| R-PAGE | Aucun élément superposé ; sous-titres dans leur bande, sous les événements ; téléphone jamais masqué ; spectre tout en bas | `AI_SYSTEM/DIRECTIVE_MISE_EN_PAGE_VIDEO.md` | Images toutes les 1,5 s environ et à chaque CTA |
| R-TEL | Toute illustration de téléphone utilise un visuel d'appareil réel | `AI_SYSTEM/DIRECTIVE_MISE_EN_PAGE_VIDEO.md` §3 | Appareils et source cités dans le rapport |
| R-ID | Portrait réel validé du producteur visible à plusieurs reprises ET logo officiel dans l'écran final ; ressource manquante = conformité bloquée. La fréquence des apparitions est fixée par R-REACT. | `BRAND_ASSET_SYSTEM/PRODUCER_IDENTITY_MANDATORY_PROTOCOL.md` | Fichiers et timecodes dans le rapport |
| R-RESS | Logo : variante choisie par l'agent parmi celles de `Les Logos/` ; portrait : fichier nommé `producteur` du dossier Photo, à défaut le screenshot validé ; lecture directe dans le dépôt, sans pièce jointe à chaque demande | `REGLES_PERMANENTES` §25 | Fichiers de logo et de portrait utilisés cités dans le rapport |
| R-REACT | Apparitions multiples du portrait : à chaque action (nouvelle idée, scène ou temps fort) et à chaque appel à l'action (D12) ; cercle clair et tête qui dépasse ; identité préservée | `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` | Storyboard et images de la vidéo exportée |
| R-AVATAR | Photo du producteur obligatoire dans chaque CTA : abonnement/suivi, partage, rappels intermédiaires et écran final ; cercle clair, arc adaptatif (R-ARC), tête qui dépasse | `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` §8 | Images de chaque CTA |
| R-BADGE | Signature d'en-tête permanente en haut à gauche ou à droite, du début à la fin : profil (photo en priorité, sinon logo) et texte « Mister Design production » ; son arc et ses accents associés suivent R-ARC | `AI_SYSTEM/DIRECTIVE_SIGNATURE_PERMANENTE.md` | Images au début, au milieu et à la fin de l'export |
| R-ARC | Couleur de l'arc du cadre portrait choisie automatiquement pour chaque vidéo selon sa palette, son sujet et son ambiance ; une même couleur cohérente est conservée dans les apparitions, CTA et signature de cette production ; aucun orange ou cyan imposé ; le logo officiel conserve ses couleurs d'origine | `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` | Comparaison des palettes et des images de chaque apparition/CTA |
| R-VOIX | Voix fournie : utiliser l'audio tel quel comme horloge maîtresse, sans le remplacer. Voix non fournie : livrer directement le HTML complet et le texte intégral à enregistrer, puis attendre la réponse ; générer la voix uniquement sur demande explicite. | `REGLES_PERMANENTES` §24 | Origine de la voix et durée audio dans le rapport final |
| R-HOOK | Accroche vocale dès la première seconde (silence initial ≤ 0,2 s), environ 3 s et 12 mots maximum, sans salutation ni présentation ; ouverture visuelle et animée immédiatement percutante ; proposer deux variantes dans le texte remis ; ne jamais remplacer l'audio fourni et signaler une accroche faible. | `REGLES_PERMANENTES` §26 | Phrase d'accroche et timecode dans le rapport final |
| R-LIVR | Livrer d'abord un HTML jouable, puis le MP4 après validation du producteur ; MP4 direct seulement s'il le demande | Ce registre | Fichiers livrés et validation citée dans le rapport |
| R-SON | Sonie du fichier exporté d'environ -14 LUFS, pic <= -1,5 dBFS | Ce registre | `ffmpeg ebur128` sur le fichier exporté |
| R-VIRAL | Création virale obligatoire : recherche de tendances, caméra vivante, transitions, typographie cinétique, illustration animée par idée | `AGENTS.md`, section R-VIRAL | Sources et techniques citées dans le rapport |
| R-MOUV | Mouvement mesuré sur le MP4 : mouvement dès 0,3 s ; pas d'image quasi fixe de plus de 1,5 s ni de plus de 3 s sans changement fort, écran final exclu. Seuils de départ, à ajuster | `QUALITY_SYSTEM/controle_mouvement.py` | Sortie du script jointe au rapport |
| R-VARIE | Trois accroches imaginées avant de coder ; au moins 2 éléments sur 3 (accroche, transitions, moment signature) changés depuis la production précédente ; une technique nouvelle par production | `AI_SYSTEM/fiches_creatives/README.md` | Fiche JSON et sortie du script |
| R-SIG | Signature de producteur par défaut : « MisterDesign » (écriture exacte). Le nom de marque dans les CTA et le logo reste « Mister Design » (voir D7). | `REGLES_PERMANENTES` §12 | Relecture du rendu |
| R-EXP | Contrôle bloquant du fichier exporté ; auto-évaluation 1 à 5 par domaine, tout domaine sous 4/5 exige correction ou réserve acceptée | `QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md` | Rapport final obligatoire |
| R-HON | Ne jamais prétendre avoir lu, vu, écouté, exporté, testé ou livré sans preuve ; lister les contrôles non réalisés | `REGLES_PERMANENTES` §11 | Section « non vérifié » du rapport |
| R-FONT | 2 familles typographiques par défaut, 3 au maximum si la 3e a un rôle distinct noté dans le brief. Liste des polices : une seule, dans la directive typographique | `DIRECTIVE TYPOGRAPHIQUE ET CHROMATIQUE — MOTION DESIGN.md` | Contrôle typographique de la passe qualité |
| R-GIT | Jamais d'écriture ni de fusion sur `main` sans autorisation ; toute évolution sur une branche dédiée ; branches MRI créées depuis la branche de base (voir D1) | Ce registre | `list_branches`, absence de commit sur `main` |
| R-MEM | Journal d'expérience : une entrée par production, sur la branche `memoire/AAAA-MM-JJ`, ou remise au producteur si l'écriture est impossible (voir D6) | `REGLES_PERMANENTES` §14 | Numéro d'entrée cité dans le rapport |
| R-STAT | Statuts des connaissances : Découverte, Documentée, Testée, Validée (voir §4) | Ce registre | Statut présent sur chaque leçon de Skill |
| R-PROD | Quand le producteur renvoie vers `production/` (ex. « lis misterbabadesign/Baba/production »), l'agent affiche d'abord le formulaire de ce dossier, avec options recommandées ✅ ; « parfait » = option recommandée ; puis il lance la production sans autre question | `production/README.md` | Récapitulatif des choix (dont ceux pris par défaut) dans la réponse |
| R-IMMERS | Réactivité sensorielle maîtrisée : réponses visuelles/sonores pertinentes aux événements majeurs, son non systématique, silence autorisé, anti-répétition et accessibilité prioritaires, distinction simulation/interaction réelle | `MOTION_IMMERSION_SYSTEM/` | `IMMERSION_QUALITY_GATE.md` et rapport final |
| R-REEL | Rien d'inventé : faits vérifiés et attribués, cartes et dessins réalistes | `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md` | Sources dans le rapport |
| R-DRAP | Pays représentés par leur drapeau, entreprises par leur logo officiel | `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md` | Images de la vidéo exportée |
| R-PERM | Animation et son (bip, cloche, clic) à chaque apparition et temps fort (D13) | `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md` | Storyboard des sons et images |
| R-ECLAT | Réactions du producteur partout sur l'écran, de façon imprévisible, sans superposition | `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md` | Images de la vidéo exportée |
| R-TIRAGE | Création libre : tirer métaphore, style et transition avant le storyboard ; la demande, la référence et les autres règles passent avant | `CREATIVE_ENGINE/TIRAGE_DE_CONTRAINTES.md` | Tirage retenu ou écarté, avec raison, dans le rapport |
| R-SIGNOTE | Moment signature noté de 1 à 5 avant l'export final ; sous 4, correction ou réserve signalée | `CREATIVE_ENGINE/TIRAGE_DE_CONTRAINTES.md` | Note dans le rapport |

## 3. Décisions de cohérence

Chaque décision résout une contradiction constatée à l'audit. Celles marquées **validée** ont été confirmées explicitement par le propriétaire ; les autres sont des **propositions** de la phase 1, fusionnées sans validation distincte et modifiables à tout moment.

- **D1 — Branche de base** *(proposition)*. Constat : `feature/master-motion-design-skill-v2` et `feature/master-motion-designer-evolution` citées, aucune n'existe ; seule `main` existait. Décision : « branche de base » = `main`, utilisée en lecture seule comme point de départ. À faire par le propriétaire dans GitHub : protéger `main` (modification par Pull Request uniquement).
- **D2 — Dépôt qui fait foi** *(validée le 2026-12-17)*. Ce dépôt, `misterbabadesign/Baba`, fait foi. Le dépôt `bkontao-crypto/Directive_MotionDesign` est l'amont historique ; les instructions de démarrage ne doivent plus y renvoyer. Les évolutions se font ici. Appliquée au README, aux prompts de démarrage et à MRI (PR n°2) : l'amont n'est plus cité que dans la section « Origine et source de vérité » du README et dans cette décision.
- **D3 — Polices** *(proposition)*. 2 par défaut, 3 au maximum (R-FONT). La charte renvoie à R-FONT (PR n°2) ; la directive typographique reste à aligner (non relue).
- **D4 — CTA** *(proposition)*. Deux niveaux : obligatoires par défaut, désactivables par demande explicite (R-CTA). La phrase de la charte « uniquement lorsqu'il sert le projet » a été remplacée par un renvoi à R-CTA (PR n°2). Une analyse MRI qui ne produit que du Markdown n'est pas une vidéo : pas de CTA (AGENTS règle 25, inchangée).
- **D5 — Un agent, trois passes** *(proposition)*. Les trois rôles de la charte (direction artistique, production, contrôle qualité) deviennent trois passes successives du même agent : « je conçois », « je produis », puis « je contrôle comme si je n'avais pas produit ». Pas de livraison sans passe de contrôle réussie (R-EXP). Appliquée à la charte (partie VII) et à `REGLES_PERMANENTES` §2.
- **D6 — Journal d'expérience** *(proposition)*. Branche `memoire/AAAA-MM-JJ`, jamais `main`.
- **D7 — Notation et marque** *(proposition)*. Deux échelles coexistaient : grille de 100 points (charte) et notes 1 à 5 par domaine (porte d'export). La porte d'export fait foi (R-EXP) ; la grille de 100 points reste un détail facultatif, jamais un substitut. Écriture de marque : « MisterDesign » pour la signature, « Mister Design » pour le nom de marque dans les textes et CTA.
- **D8 — Dossiers du producteur dans le dépôt public** *(validée le 2026-12-17)*. Les dossiers `Les Logos/` et `Photo du producteur ou  tu peux proposer/` restent tels quels dans le dépôt public : le propriétaire en autorise la publication. Cette autorisation vaut pour les fichiers présents à cette date. Tout nouveau fichier personnel (portrait, document) nécessite une autorisation distincte (R-ID). Un doublon exact de `Screenshot_20261216_060208_Gallery.jpg` est confirmé dans les deux dossiers (même blob Git SHA `706f8f329a1a5e6acb7134c39398fb4d73c53582`, 518 645 octets). Il est conservé dans les deux emplacements ; aucun média n'a été supprimé ni modifié.
- **D9 — Couleur de l'arc** *(validée le 2026-12-24)*. La couleur de l'arc du cadre portrait n'est pas fixe : elle est choisie automatiquement selon la palette, le sujet et l'ambiance de chaque vidéo. La même couleur est conservée sur les apparitions du portrait, tous les CTA et la signature d'en-tête d'une même production ; les couleurs du logo officiel ne sont jamais modifiées.
- **D10 — Présence du portrait** *(validée le 2026-12-24, remplacée par D12)*. Le portrait du producteur apparaît au moins une fois dans chaque vidéo et obligatoirement dans chaque CTA, y compris les rappels intermédiaires. L'agent choisit librement les apparitions supplémentaires selon la composition et la narration.
- **D11 — Statut opérationnel F-013, F-014 et MRI** *(validée le 2026-12-24)*. Le propriétaire confirme explicitement que F-013, F-014 et MRI (F-015) sont validés et opérationnels. Le registre indique cette validation du propriétaire sans prétendre que des tests indépendants non consignés ont été réalisés.
- **D12 — Apparitions multiples** *(demandée par le propriétaire le 2026-12-29)*. Le portrait apparaît plusieurs fois dans chaque vidéo : à chaque action (nouvelle idée, scène ou temps fort) et à chaque appel à l'action. Remplace D10 pour la fréquence ; la couleur de l'arc (D9) et l'intégrité du logo sont inchangées.
- **D13 — Réactivité permanente** *(demandée par le propriétaire les 2026-12-24 et 2026-12-29)*. Pour les vidéos, R-PERM l'emporte sur la clause de R-IMMERS selon laquelle les bips et clochettes ne sont pas systématiques : animation et son accompagnent chaque apparition et temps fort. Confort, lisibilité et intelligibilité de la voix restent prioritaires.
- **D14 — Tirage et note du moment signature** *(demandée par le propriétaire le 2026-12-29)*. Ajout de R-TIRAGE et R-SIGNOTE.

## 4. Statuts des connaissances (R-STAT)

Reprend le vocabulaire existant de `MODEL_LIBRARY`.

- **Découverte** : idée ou technique repérée, non écrite en méthode.
- **Documentée** : décrite avec méthode, jamais appliquée dans une production du dépôt.
- **Testée** : appliquée dans au moins une production, avec mesure ou contrôle consigné dans une entrée du journal.
- **Validée** : confirmée par au moins deux productions distinctes (seuil proposé).

Une hypothèse ne se présente jamais comme Testée.

## 5. Contrôle à chaque évolution

Avant de fusionner, rechercher dans tout le dépôt : noms de branche, nombres de familles de polices, mentions de CTA, valeurs de format. Chacun ne doit avoir qu'une définition, celle de la source ci-dessus. Les copies restantes se remplacent par un renvoi à l'identifiant R-xxx.
