## 2026-12-29 — Présence du portrait : suppression des formulations contraires à R-REACT

- Procédure de nouvelle production, Skill master et directive des réactions alignés sur la décision D10 : portrait au moins une fois dans la vidéo et dans chaque CTA, sans fréquence ni régularité imposée en dehors.
- Statut : sur la branche `correction/presence-portrait`, non fusionné dans `main`.

## 2026-12-24 — Réconciliation globale des règles de l'identité producteur et validation des capacités

- Remplacement de la couleur fixe de l'arc du portrait par une adaptation automatique à la palette, au sujet et à l'ambiance de chaque vidéo ; cohérence conservée entre les apparitions, les CTA et la signature d'une même production, sans recoloration du logo officiel.
- Clarification de la présence du portrait : obligatoire au moins une fois dans chaque vidéo et dans chaque CTA (rappels intermédiaires compris) ; les apparitions supplémentaires sont laissées au choix de l'agent selon la composition.
- Harmonisation des protocoles de réaction, d'identité, de branding social, de signature permanente, de reconstruction de référence, des Skills, du README et des contrôles qualité.
- Clarification de la règle de publication : les photos et logos personnels déjà présents sont autorisés ; toute nouvelle ressource personnelle exige une approbation explicite avant publication.
- Réorganisation du registre des fonctionnalités : F-013, F-014 et F-015 (MRI) figurent une seule fois et sont marqués « validés et opérationnels selon confirmation du propriétaire ». Les tests indépendants non consignés ne sont pas présentés comme réalisés.
- Audit documentaire en lecture seule préalable ; aucune image, photo, logo, vidéo, planche de réactions ni autre média binaire n'a été modifié.

## 2026-12-17 — Refonte Skill Library (phases 1 et 2)

- Création de `AI_SYSTEM/REGISTRE_DES_REGLES.md` : une règle, une valeur, une source unique ; hiérarchie de priorité ; décisions de cohérence D1 à D8 ; statuts Découverte, Documentée, Testée, Validée.
- Réécriture de `.agents/skills/motion-design-master/SKILL.md` en point d'entrée à lecture par couches avec procédure de sélection des Skills ; les portes bloquantes d'origine sont conservées.
- Ajout de Skills réutilisables (structure en 12 points) dans `.agents/skills/` ; la liste à jour est le catalogue de `motion-design-master/SKILL.md`.
- Ajout de `Apprendre_MotionDesign_INDEX.md` : carte des sections de `Apprendre_MotionDesign.md` avec plages de lignes, Skill lié, doublon localisé (lignes 938 à 1406, à ignorer) ; le fichier d'origine n'est pas modifié.
- Corrections de cohérence : branches de base inexistantes remplacées par un renvoi à R-GIT, dépôt de référence unique (ce dépôt), CTA, polices et notation de la charte alignés sur le registre, trois rôles d'agents remplacés par trois passes d'un seul agent, doublon portrait/logo supprimé dans `REGLES_PERMANENTES`, journal d'expérience sur une branche `memoire/AAAA-MM-JJ`.
- Les entrées historiques ci-dessous qui citent `feature/master-motion-design-skill-v2` ou `feature/master-motion-designer-evolution` conservent leur formulation d'origine ; ces branches n'existent pas dans ce dépôt (décision D1).
- **Statut :** phases 1 et 2 fusionnées dans `main` (PR n°1 et n°2). Tests pratiques par un agent indépendant non réalisés.

## 2026-12-17 — Format de livraison TikTok par défaut rendu impératif

- Renforcement de la règle existante : chaque vidéo doit être livrée par défaut en vertical TikTok 9:16 (1080 × 1920), et non seulement lorsque le brief omet le format.
- Un autre format ou une autre plateforme exige une demande explicite de l'utilisateur pour la production concernée.
- Une référence horizontale/carrée, une supposition de l'agent ou une préférence technique ne constitue pas une dérogation.
- Ajout de la vérification bloquante du ratio et de la résolution sur le fichier exporté réel ; recomposition et zones de sécurité obligatoires.
- Harmonisation des points d'entrée, prompts, règles permanentes, procédure de production, ressources, contrôle qualité et modèles de brief.

# 2026-12-17 — MASTER MOTION DESIGN SKILL v2

- Création du skill opérationnel réutilisable .agents/skills/motion-design-master/SKILL.md.
- Ajout du Creative Surprise Engine pour exiger une idée distinctive, un moment signature et limiter les répétitions automatiques.
- Ajout du Motion Engine pour définir et contrôler les trajectoires, le timing, les courbes d'easing, les mouvements de caméra et la synchronisation.
- Ajout de la Retention Architecture pour structurer accroche, progression, relances, point culminant et conclusion.
- Ajout du protocole d'intégration cinématique du portrait réel et du logo Mister Design, avec mise en scène adaptée à chaque production.
- Ajout de l'Export Verification Gate : les défauts critiques et l'absence d'identité ou de CTA bloquent la conformité finale.
- Mise à jour des instructions AGENTS, prompts, règles permanentes, protocole central, ressources, README et registre.
- Les portraits et logos personnels restent dans l'espace privé ; aucun fichier personnel n'est ajouté au dépôt public.
- Signature conservée sans numéro.
- **Statut :** documenté sur feature/master-motion-design-skill-v2 ; tests pratiques des productions et de compatibilité avec les agents externes encore à réaliser. Aucune fusion dans main.

## 2026-12-16 — MOTION REFERENCE INTELLIGENCE (MRI)

- Ajout du prompt permanent et des protocoles MRI pour analyser les vidéos, extraits et images et produire des dossiers Markdown de reconstruction.
- Définition du mode FAITHFUL par défaut, du mode ASK pour les informations indispensables et de la distinction OBSERVÉ / ESTIMÉ / INCONNU.
- Définition d'une branche indépendante par référence, créée depuis `feature/master-motion-designer-evolution`, sans écriture sur `main`, fusion ou PR automatiques.
- Interdiction de stocker les vidéos, images, captures, miniatures, images-clés ou médias extraits dans le dépôt.
- Création de la bibliothèque `MODEL_LIBRARY/` : rapports Markdown et fiches de techniques réutilisables.
- Proposition automatique des techniques pertinentes dans la branche de référence, avec déduplication et statuts Découverte, Documentée, Testée ou Validée.
- Accès de tous les futurs agents aux rapports pertinents, sans obligation d'utilisation.
- Intégration de MRI dans les points d'entrée et protocoles de ressources et de référence.
- **Statut :** documenté sur `feature/master-motion-designer-evolution` ; tests pratiques à réaliser ; aucune fusion effectuée.

# JOURNAL DES ÉVOLUTIONS DU RÉFÉRENTIEL

## 2026-12-16 — Social Growth System obligatoire

- Ajout du dossier `SOCIAL_GROWTH_SYSTEM/` avec protocole maître, règles de timing, bibliothèque de textes, animation/branding, configuration des comptes et contrôle qualité.
- Définition d'une règle automatique : CTA final dans chaque vidéo et rappels intermédiaires environ toutes les 30 secondes lorsque la durée totale dépasse 30 secondes.
- Désactivation autorisée uniquement sur demande explicite de l'utilisateur pour la production concernée.
- Ajout de protections contre les faux identifiants, URLs, QR codes, nombres d'abonnés et logos non autorisés.
- Intégration dans les points d'entrée, prompts, protocole central, accueil des ressources, README et registre F-012.
- **Statut :** documenté sur la branche de travail ; non fusionné dans `main`, en attente de revue du propriétaire.


## 2026-12-16 — Référence vidéo et identité du producteur

- Ajout du protocole `REFERENCE_SYSTEM/REFERENCE_VIDEO_AND_PRODUCER_IDENTITY_PROTOCOL.md` pour analyser les vidéos de référence, relever les timecodes et les principes d'apparition du producteur.
- Formalisation de l'intégration facultative du portrait, du logo et de la signature de producteur, avec préservation de l'identité et de l'intégrité de marque.
- Ajout de règles de planification des apparitions progressives, de distinction entre inspiration et reproduction, et de déclinaisons verticales/horizontales avec recomposition adaptée.
- Mise à jour des points d'entrée, prompts, protocole de ressources, README et registre des fonctionnalités.
- **Statut :** documenté sur la branche de travail ; non fusionné dans `main`, en attente de revue du propriétaire.


Ce journal décrit les changements apportés aux directives. Il ne remplace pas le journal d'expérience des productions.

## 2026-12-16 — Prompt permanent et gestion des ressources

- Ajout de `MASTER_MOTION_DESIGNER_PROMPT.md` comme prompt général permanent stocké dans le dépôt.
- Mise à jour de `AGENTS.md` et des procédures de démarrage pour faire charger ce prompt sans demander à l'utilisateur de le recopier.
- Ajout du protocole d'accueil et d'analyse des briefs, images, photos, logos, vidéos, voix off, musiques, sons, textes, références, chartes, polices et fichiers de projet.
- Ajout d'un modèle facultatif d'inventaire des ressources.
- Mise à jour du README pour expliquer l'utilisation du lien du dépôt et les limites techniques d'accès des agents externes.
- Mise à jour du prompt maître universel et du registre des fonctionnalités.
- **Statut :** changements documentés sur la branche de travail ; non fusionnés dans `main` et en attente de revue du propriétaire.

## 2026-12-16 — Évolution Master Motion Designer

- Introduction d'un protocole de responsabilité par un seul agent, de la conception à la livraison.
- Ajout d'un protocole d'exploration créative et d'autocritique.
- Formalisation d'une fiche de retour d'expérience post-production avec difficultés, causes, solutions et résultats vérifiés.
- Ajout d'un processus de proposition et d'intégration contrôlée des nouvelles fonctionnalités.
- Ajout d'un registre initial des fonctionnalités.
- Mise à jour des points d'entrée et prompts afin de rendre ces protocoles découvrables par les agents.
- **Statut :** cette première évolution a été fusionnée dans `main` via la PR #2. La présente extension est une évolution distincte et demeure sur sa branche de travail.

## 2026-12-16 — Logos officiels et format TikTok par défaut

- Ajout de BRAND_ASSET_SYSTEM/OFFICIAL_LOGO_AND_DEFAULT_FORMAT_PROTOCOL.md comme règle impérative pour les logos d'entités existantes et le choix du format vidéo.
- Recherche prioritaire des logos officiels, traçabilité des sources et interdiction de fabriquer un logo tiers présenté comme authentique.
- En l'absence de logo officiel exploitable, obligation de demander si l'utilisateur possède déjà le fichier ou autorise explicitement un visuel original non officiel ; aucune invention sans accord.
- Définition du format par défaut TikTok vertical 9:16, 1080 × 1920, sauf instruction contraire, avec recomposition dédiée pour les autres plateformes.
- Mise à jour des instructions de démarrage, du prompt permanent, du protocole central, des documents de ressources et de l'identité sociale.
- Statut : documenté sur la branche de travail ; non fusionné dans main, en attente de revue du propriétaire.

## 2026-12-16 — Excellence créative, clarification interactive et dossiers producteur

- Ajout du protocole impératif `CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md`.
- Clarifications présentées sous forme de formulaires compacts à choix recommandés, avec champ libre pour la réponse personnelle de l'utilisateur.
- Exigence de recherche, d'expérimentation et d'innovation au-delà des seules connaissances déjà inscrites dans le dépôt.
- Standard créatif renforcé : accroche visuelle dès la première seconde, mouvements intentionnels, captivants et storyboard intégral, timecodé et sans omission.
- Création des dossiers `Photo du producteur ou  tu peux proposer/` et `Les Logos/`, avec règles d'inventaire, de sélection des variantes et de protection des fichiers personnels.
- Instructions permanentes et registre F-014 actualisés. Ces changements restent sur la branche de travail, non fusionnés dans `main`.

## 2026-12-17 — Renforcement obligatoire des CTA et de l'identité Mister Design

- Renforcement du Social Growth System : chaque vidéo doit demander explicitement de s'abonner/suivre Mister Design sur Facebook et TikTok ET de partager la vidéo.
- Obligation d'un écran final dédié affichant les deux actions ; rappels intermédiaires environ toutes les 30 secondes pour les vidéos de plus de 30 secondes.
- Ajout d'un contrôle bloquant sur le storyboard et sur le fichier vidéo exporté.
- Création de BRAND_ASSET_SYSTEM/PRODUCER_IDENTITY_MANDATORY_PROTOCOL.md : portrait réel validé du producteur obligatoire dans chaque vidéo et logo Mister Design obligatoire dans l'écran final.
- En cas de portrait ou logo inaccessible, l'agent doit demander le fichier et bloquer la validation finale au lieu de l'omettre ou de l'inventer.
- Protection des ressources personnelles : aucun portrait ni logo privé n'est ajouté au dépôt public sans autorisation.
- Mise à jour des points d'entrée, prompts, protocoles de production, README et contrôles qualité.
- Statut : documenté sur la branche fix/mandatory-social-cta-and-producer-branding ; non fusionné dans main.
