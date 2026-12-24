# REGISTRE DES FONCTIONNALITÉS

Ce registre suit les capacités du référentiel. Il distingue les règles déjà présentes, les nouvelles capacités documentées dans la branche en cours et les propositions futures.

## Statuts

- **Documenté** : décrit dans le dépôt, mais pas nécessairement testé dans tous les environnements.
- **À tester** : protocole défini, validation pratique encore nécessaire.
- **Proposé** : idée en attente de décision du propriétaire.
- **Validé** : accepté explicitement par le propriétaire après revue.
- **Retiré** : désactivé avec historique conservé.

## Capacités existantes repérées

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-001 | Démarrage et lecture des directives | `AGENTS.md`, prompts de démarrage | Documenté |
| F-002 | Production Motion Design de bout en bout | `PROMPT_MAITRE_UNIVERSEL.md`, procédure de production | Documenté |
| F-003 | Mémoire partagée d'expérience | `AI_SYSTEM/MEMOIRE_EXPERIENCES.md` | Documenté |

## Capacités ajoutées dans cette évolution

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-004 | Un seul agent responsable de bout en bout, sans équipe d'agents obligatoire | `CORE_SYSTEM/MASTER_MOTION_DESIGNER_PROTOCOL.md` | Documenté |
| F-005 | Exploration de plusieurs directions et autocritique | `CREATIVE_ENGINE/CREATIVE_EXPLORATION_PROTOCOL.md` | Documenté |
| F-006 | Retour d'expérience obligatoire après chaque livraison | `EXPERIENCE_SYSTEM/POST_PRODUCTION_EXPERIENCE_PROTOCOL.md` | Documenté |
| F-007 | Propositions et intégration contrôlée de nouvelles fonctionnalités | `EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md` | Documenté |
| F-008 | Prompt général permanent stocké dans le dépôt, sans recopie systématique | `MASTER_MOTION_DESIGNER_PROMPT.md`, `AGENTS.md` | Documenté |
| F-009 | Accueil, inventaire et analyse des ressources multimédias | `RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md` | Documenté |
| F-010 | Modèle facultatif d'inventaire des ressources | `templates/INVENTAIRE_RESSOURCES.md` | Documenté |
| F-011 | Analyse des vidéos de référence et intégration progressive du portrait/logo du producteur, avec planification multi-ratios | `REFERENCE_SYSTEM/REFERENCE_VIDEO_AND_PRODUCER_IDENTITY_PROTOCOL.md` | Documenté |
| F-012 | Social Growth System obligatoire par défaut : CTA final sur chaque vidéo, rappels environ toutes les 30 secondes au-delà de 30 secondes, textes adaptatifs, identité sociale et contrôle qualité ; désactivation uniquement sur demande explicite | `SOCIAL_GROWTH_SYSTEM/` | Documenté |


## Propositions futures

Ajouter ici uniquement les propositions réellement formulées. Ne pas inventer de capacité ni marquer une fonctionnalité comme validée sans décision explicite du propriétaire.

| ID | Proposition | Bénéfice | Statut |
|---|---|---|---|
| — | Aucune proposition enregistrée pour le moment | — | — |


 
## Capacité MRI ajoutée

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-015 | MOTION REFERENCE INTELLIGENCE : analyse détaillée de vidéos/images de référence, rapports Markdown de reconstruction, une branche par référence, propositions de techniques réutilisables et bibliothèque consultable par tous les agents | `MOTION_REFERENCE_INTELLIGENCE/`, `MODEL_LIBRARY/` | Documenté — tests pratiques à réaliser |

## Capacités explicitement validées par le propriétaire (2026-12-24)

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-013 | Recherche obligatoire des logos officiels des entités existantes, interdiction d'inventer un logo tiers présenté comme authentique, création de remplacement uniquement après autorisation explicite ; format vidéo par défaut TikTok vertical 9:16 sauf avis contraire | `BRAND_ASSET_SYSTEM/OFFICIAL_LOGO_AND_DEFAULT_FORMAT_PROTOCOL.md` | Validé et opérationnel selon confirmation du propriétaire ; tests indépendants non consignés |
| F-014 | Clarification interactive avec recommandations et champ libre ; innovation au-delà du dépôt ; accroche impérative dès la première seconde ; animation intentionnelle et storyboard intégral précis ; dossiers permanents pour portrait du producteur et variantes de logos | `CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md`, `Photo du producteur ou  tu peux proposer/`, `Les Logos/` | Validé et opérationnel selon confirmation du propriétaire ; tests indépendants non consignés |
| F-015 | MOTION REFERENCE INTELLIGENCE : analyse détaillée des vidéos/images de référence, rapports Markdown de reconstruction, une branche par référence, propositions de techniques réutilisables et bibliothèque consultable par tous les agents | `MOTION_REFERENCE_INTELLIGENCE/`, `MODEL_LIBRARY/` | Validé et opérationnel selon confirmation du propriétaire ; tests indépendants non consignés |

## Capacités ajoutées — correction CTA et identité du producteur

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-016 | CTA obligatoire dans chaque vidéo : demande explicite d'abonnement/suivi sur Facebook et TikTok ET de partage, écran final dédié, rappels environ toutes les 30 secondes au-delà de 30 secondes, validation bloquante sur l'export | SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md, SOCIAL_GROWTH_SYSTEM/CTA_QUALITY_CONTROL.md | Documenté — tests pratiques à réaliser |
| F-017 | Portrait réel validé du producteur obligatoire dans chaque vidéo et logo Mister Design obligatoire dans l'écran final ; recherche des ressources privées et blocage de conformité si un fichier manque | BRAND_ASSET_SYSTEM/PRODUCER_IDENTITY_MANDATORY_PROTOCOL.md | Documenté — tests pratiques à réaliser |


## Capacités ajoutées — Master Motion Design Skill v2

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-018 | Skill opérationnel réutilisable pour guider un agent unique du brief à la livraison | .agents/skills/motion-design-master/SKILL.md | Documenté — compatibilité à tester selon l'agent |
| F-019 | Creative Surprise Engine : concept distinctif, moment signature et prévention des répétitions | CREATIVE_ENGINE/CREATIVE_SURPRISE_ENGINE.md | Documenté — tests pratiques à réaliser |
| F-020 | Motion Engine : contrôle détaillé des trajectoires, easing, vitesse, caméra et synchronisation | MOTION_ENGINE/MOTION_CONTROL_AND_TIMING_PROTOCOL.md | Documenté — tests pratiques à réaliser |
| F-021 | Retention Architecture : accroche, progression, relances, point culminant et récompense finale | STORYTELLING/RETENTION_ARCHITECTURE.md | Documenté — tests pratiques à réaliser |
| F-022 | Intégration cinématique obligatoire et contextualisée du portrait et du logo du producteur | BRAND_ASSET_SYSTEM/PRODUCER_BRAND_CINEMATIC_INTEGRATION.md | Documenté — tests pratiques à réaliser |
| F-023 | Export Verification Gate : contrôle bloquant du fichier final, de l'identité, des CTA, du mouvement, du son et des paramètres techniques | QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md | Documenté — tests pratiques à réaliser |


## Capacité ajoutée — format de livraison par défaut renforcé

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-024 | Livraison vidéo obligatoirement en TikTok vertical 9:16 (1080 × 1920) par défaut ; autre format uniquement sur demande explicite ; vérification bloquante sur l'export réel | `BRAND_ASSET_SYSTEM/OFFICIAL_LOGO_AND_DEFAULT_FORMAT_PROTOCOL.md`, `QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md` | Documenté — tests pratiques à réaliser |

## Capacité ajoutée — production vidéo par code

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-025 | Skill et scripts : animation canvas, recalage sur la voix réelle, export MP4 et contrôles | `.agents/skills/video-canvas-voix/` | Testé sur une production (E004) — en attente de validation du propriétaire |

## Capacité ajoutée — mouvement mesuré et variété

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-026 | Contrôle automatique du mouvement du MP4, fiches créatives anti-répétition, fiches techniques réutilisables | `QUALITY_SYSTEM/controle_mouvement.py`, `AI_SYSTEM/fiches_creatives/`, `MODEL_LIBRARY/REUSABLE_TECHNIQUES/` | Seuils calibrés sur une seule vidéo — à ajuster |


## Capacité ajoutée — Motion Immersion System

| ID | Capacité | Source | Statut |
|---|---|---|---|
| F-027 | Motion Immersion System : cartographie des événements, réponses visuelles et sonores, conception audio réactive, protocole d'interactions réelles, anti-répétition et porte qualité dédiée | `MOTION_IMMERSION_SYSTEM/` | Documenté — validation pratique à réaliser |
