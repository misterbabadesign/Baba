# Directive_MotionDesign

Référentiel évolutif pour guider un agent IA unique dans la conception, la réalisation, le contrôle et la livraison de productions Motion Design.

## Démarrer avec le lien du dépôt

L'utilisateur peut transmettre le lien du dépôt et sa demande en langage naturel, sans recopier le prompt général à chaque création :

**https://github.com/misterbabadesign/Baba**

L'agent doit commencer par lire [`AGENTS.md`](AGENTS.md), puis [`MASTER_MOTION_DESIGNER_PROMPT.md`](MASTER_MOTION_DESIGNER_PROMPT.md) et [`PROMPT_DEMARRAGE_UNIQUE.md`](PROMPT_DEMARRAGE_UNIQUE.md). Il doit confirmer les fichiers réellement consultés.

**Limite technique importante :** un lien GitHub ne force pas automatiquement tous les agents externes à lire le dépôt. L'environnement de l'agent doit pouvoir ouvrir le dépôt ou charger ses instructions de projet. Si ce n'est pas possible, l'agent doit le dire et demander l'accès ou les fichiers, sans prétendre avoir chargé les directives.

## Origine et source de vérité

Ce dépôt, `misterbabadesign/Baba`, fait foi. Le dépôt `bkontao-crypto/Directive_MotionDesign` est l'amont historique : les évolutions se font ici. Les règles et leur source unique sont listées dans [`AI_SYSTEM/REGISTRE_DES_REGLES.md`](AI_SYSTEM/REGISTRE_DES_REGLES.md). Pour lire le dépôt par couches, ouvrir d'abord [`.agents/skills/motion-design-master/SKILL.md`](.agents/skills/motion-design-master/SKILL.md).

## Un seul agent, de bout en bout

**Un seul agent est responsable de chaque production, du brief à la livraison finale.** Il peut employer plusieurs outils ou logiciels, mais ne doit pas créer une équipe d'agents secondaires ni déléguer la responsabilité du résultat.

## Ressources que l'utilisateur peut joindre

Le brief structuré est facultatif. Selon le projet, l'utilisateur peut transmettre tout ou partie de ces ressources :

- **Briefs et documents :** PDF, DOCX, notes, présentations et consignes.
- **Images et photos :** visuels, portraits, produits, illustrations et références.
- **Identité visuelle :** logos, chartes graphiques, guides de marque, couleurs et polices.
- **Vidéos :** rushes, séquences, références et anciennes productions.
- **Voix et paroles :** voix off, dialogues, scripts et transcriptions.
- **Audio :** musiques, bruitages, ambiances et pistes séparées.
- **Textes :** slogans, titres, sous-titres, CTA, textes à afficher et paroles.
- **Conception :** storyboards, moodboards, croquis et références de style.
- **Production :** fichiers sources, projets existants et éléments éditables.
- **Diffusion :** plateforme, durée, ratio, résolution, fréquence d'images et langue.

L'agent doit inventorier les fichiers accessibles, analyser leur contenu avec les outils disponibles, signaler les limites et préserver les originaux. Il ne doit jamais prétendre avoir analysé un fichier inaccessible.

Voir [`SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md`](SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md) pour la règle automatique des appels sociaux sur chaque vidéo.

Voir [`RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md`](RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md), le [protocole vidéo de référence et identité du producteur](REFERENCE_SYSTEM/REFERENCE_VIDEO_AND_PRODUCER_IDENTITY_PROTOCOL.md) et le [modèle facultatif d'inventaire](templates/INVENTAIRE_RESSOURCES.md).

### Référence vidéo et signature du producteur

Pour chaque vidéo, le portrait réel validé du producteur et le logo Mister Design sont obligatoires. Le portrait apparaît au moins une fois dans la vidéo et dans chaque CTA, y compris les rappels intermédiaires ; l'agent choisit les apparitions supplémentaires selon la composition. Le logo figure dans l'écran final. La couleur de l'arc du portrait s'adapte à la palette et à l'ambiance de chaque vidéo (R-ARC), sans recolorer le logo. Les fichiers personnels déjà présents dans ce dépôt ont été autorisés par le propriétaire ; toute nouvelle photo ou tout nouveau logo personnel nécessite son approbation explicite avant publication. Une ressource inaccessible bloque la validation finale. Les vidéos de référence servent à analyser les mouvements, le rythme et les principes d'apparition, sans copier les éléments protégés de tiers.

## Skill opérationnel et contrôle d'excellence

- [Skill Master Motion Design](.agents/skills/motion-design-master/SKILL.md) — point d'entrée opérationnel à charger pour chaque production.
- [Creative Surprise Engine](CREATIVE_ENGINE/CREATIVE_SURPRISE_ENGINE.md) — originalité, moment signature et anti-répétition.
- [Motion Engine](MOTION_ENGINE/MOTION_CONTROL_AND_TIMING_PROTOCOL.md) — mouvements, trajectoires, easing et synchronisation.
- [Retention Architecture](STORYTELLING/RETENTION_ARCHITECTURE.md) — accroche, progression, point culminant et conclusion.
- [Intégration cinématique du producteur](BRAND_ASSET_SYSTEM/PRODUCER_BRAND_CINEMATIC_INTEGRATION.md) — portrait et logo mis en scène selon chaque projet.
- [Export Verification Gate](QUALITY_SYSTEM/EXPORT_VERIFICATION_GATE.md) — contrôle bloquant du fichier final.

## Documents principaux

- [`AGENTS.md`](AGENTS.md) — point d'entrée obligatoire.
- [`MASTER_MOTION_DESIGNER_PROMPT.md`](MASTER_MOTION_DESIGNER_PROMPT.md) — prompt général permanent à stocker dans le dépôt.
- [`CORE_SYSTEM/MASTER_MOTION_DESIGNER_PROTOCOL.md`](CORE_SYSTEM/MASTER_MOTION_DESIGNER_PROTOCOL.md) — responsabilité unique de bout en bout.
- [`PROMPT_AFFECTATION_AGENT.md`](PROMPT_AFFECTATION_AGENT.md) — prompt de secours si l'environnement ne charge pas les règles du dépôt.
- [`PROMPT_DEMARRAGE_UNIQUE.md`](PROMPT_DEMARRAGE_UNIQUE.md) — procédure de chargement et de lancement.
- [`PROMPT_MAITRE_UNIVERSEL.md`](PROMPT_MAITRE_UNIVERSEL.md) — méthode universelle de production.
- [`RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md`](RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md) — analyse des pièces jointes et médias.
- [`REFERENCE_SYSTEM/REFERENCE_VIDEO_AND_PRODUCER_IDENTITY_PROTOCOL.md`](REFERENCE_SYSTEM/REFERENCE_VIDEO_AND_PRODUCER_IDENTITY_PROTOCOL.md) — vidéo de référence, portrait, logo, apparitions du producteur et ratios.
- [`SOCIAL_GROWTH_SYSTEM/`](SOCIAL_GROWTH_SYSTEM/) — CTA sociaux automatiques, cadence de 30 secondes, textes, branding, comptes et contrôle qualité.
- [`templates/INVENTAIRE_RESSOURCES.md`](templates/INVENTAIRE_RESSOURCES.md) — inventaire facultatif.
- [`AI_SYSTEM/REGLES_PERMANENTES.md`](AI_SYSTEM/REGLES_PERMANENTES.md) — règles permanentes.
- [`AI_SYSTEM/PROCEDURE_NOUVELLE_PRODUCTION.md`](AI_SYSTEM/PROCEDURE_NOUVELLE_PRODUCTION.md) — déroulement standard.
- [`CREATIVE_ENGINE/CREATIVE_EXPLORATION_PROTOCOL.md`](CREATIVE_ENGINE/CREATIVE_EXPLORATION_PROTOCOL.md) — exploration créative et autocritique.
- [`AI_SYSTEM/MEMOIRE_EXPERIENCES.md`](AI_SYSTEM/MEMOIRE_EXPERIENCES.md) — mémoire partagée des expériences.
- [`EXPERIENCE_SYSTEM/POST_PRODUCTION_EXPERIENCE_PROTOCOL.md`](EXPERIENCE_SYSTEM/POST_PRODUCTION_EXPERIENCE_PROTOCOL.md) — retour d'expérience obligatoire.
- [`EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md`](EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md) — évolution contrôlée du référentiel.
- [`EVOLUTION_SYSTEM/FEATURE_REGISTRY.md`](EVOLUTION_SYSTEM/FEATURE_REGISTRY.md) — registre des fonctionnalités.
- [`GUIDE_OPTIMISATION_TOKENS_MOTION_DESIGN.md`](GUIDE_OPTIMISATION_TOKENS_MOTION_DESIGN.md) — méthode et optimisation.
- [`templates/BRIEF_PROJET.md`](templates/BRIEF_PROJET.md) — modèle de brief facultatif.

## Social Growth System — règle générale

Chaque vidéo comprend automatiquement un appel final à suivre/s'abonner à Mister Design sur Facebook et TikTok. Si la durée totale dépasse 30 secondes, des rappels intermédiaires sont prévus à intervalles d'environ 30 secondes, avec adaptation aux respirations du récit. La règle n'est désactivée que si l'utilisateur le demande explicitement pour cette production. Le système ne fabrique jamais de faux identifiants, liens ou QR codes. Les CTA sont storyboardés et inclus dans la durée totale du master.

Les protocoles sont dans `SOCIAL_GROWTH_SYSTEM/` : protocole maître, timing, bibliothèque de textes, animation/branding, configuration des comptes et contrôle qualité.

## Cycle d'une production

1. Charger les directives et les expériences pertinentes.
2. Comprendre la demande et inventorier les ressources.
3. Explorer plusieurs directions créatives lorsque le projet est libre.
4. Choisir une direction artistique et préparer scénario/storyboard.
5. Produire avec les outils réellement disponibles.
6. Contrôler, corriger et vérifier les exports.
7. Livrer les fichiers réels et le compte rendu.
8. Ajouter une fiche d'expérience factuelle : découverte, difficulté, cause, solution, résultat vérifié et leçon réutilisable.

## Évolution du référentiel

Le dépôt peut être enrichi par son propriétaire avec de nouvelles fonctionnalités, méthodes et outils. L'agent peut suggérer des améliorations, mais ne doit pas modifier les règles fondamentales ou le dépôt sans autorisation. Les évolutions se font sur une branche dédiée et sont documentées dans le registre et le journal des changements.

## Signature de production

La signature par défaut existante est **MisterDesign**. Elle est conservée sans modification par cette évolution ; toute adaptation doit suivre les règles permanentes et les instructions de l'utilisateur.

## Limites techniques

Le dépôt centralise des directives, mais ne peut pas garantir leur chargement automatique dans un agent tiers. La disponibilité de l'analyse et de la production dépend des formats, tailles de fichiers et outils réellement accessibles. La mémoire entre sessions dépend également de l'environnement de l'agent.

## Logos officiels et format vidéo par défaut

Le protocole BRAND_ASSET_SYSTEM/OFFICIAL_LOGO_AND_DEFAULT_FORMAT_PROTOCOL.md impose une recherche prioritaire des logos officiels pour toute entité existante. Il est interdit d'inventer ou de générer un logo tiers présenté comme authentique. Si aucun logo officiel exploitable n'est trouvé, l'agent demande si l'utilisateur possède déjà le fichier ou autorise explicitement un visuel original non officiel ; aucune création n'est faite sans accord. Le format de livraison par défaut de toute vidéo est impérativement TikTok vertical 9:16 (1080 × 1920). Un autre format ou une autre plateforme n'est utilisé que sur demande explicite de l'utilisateur pour cette production. Une référence d'un autre ratio ne change pas cette règle. Les zones de sécurité et les dimensions réelles de l'export sont contrôlées.

## Excellence créative et clarification interactive

Le protocole `CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md` est impératif. En cas d'incompréhension ou d'ambiguïté essentielle, l'agent demande une clarification avec des recommandations sélectionnables et un champ libre permettant à l'utilisateur d'exprimer sa propre réponse. Le dépôt est un socle, jamais une limite : l'agent doit rechercher et expérimenter de nouvelles techniques et idées pertinentes. Chaque vidéo vise une accroche forte dès la première seconde, des mouvements intentionnels et captivants, et un storyboard précis couvrant toute la durée sans trous ni coupes essentielles.

## Dossiers permanents du producteur

- `Photo du producteur ou  tu peux proposer/` — portraits validés et propositions de références de portrait à faire approuver.
- `Les Logos/` — logos fournis par le propriétaire, avec leurs variantes de couleurs et versions adaptées aux différents fonds.

Ces dossiers contiennent un README et les fichiers dont le propriétaire a autorisé la publication (décision D8 du registre). Cette autorisation couvre les fichiers déjà présents ; tout nouveau fichier personnel ne peut être publié dans ce dépôt public qu'après approbation explicite du propriétaire.

Voir `CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md` pour les règles complètes.


## MOTION REFERENCE INTELLIGENCE (MRI)

MRI transforme les vidéos, extraits et images de référence en rapports Markdown techniques et réutilisables pour les futurs agents. L'utilisateur peut transmettre le média avec le lien du prompt permanent et la demande courte : « Analyse cette vidéo et prépare sa reconstruction aussi fidèlement que possible. »

- [Point d'entrée MRI](MOTION_REFERENCE_INTELLIGENCE/README.md)
- [Prompt permanent MRI](MOTION_REFERENCE_INTELLIGENCE/MASTER_MRI_PROMPT.md)
- [Protocole d'analyse](MOTION_REFERENCE_INTELLIGENCE/ANALYSIS_PROTOCOL.md)
- [Standard des rapports](MOTION_REFERENCE_INTELLIGENCE/RECONSTRUCTION_REPORT_STANDARD.md)
- [Workflow des branches](MOTION_REFERENCE_INTELLIGENCE/BRANCH_WORKFLOW.md)
- [Bibliothèque de connaissances](MOTION_REFERENCE_INTELLIGENCE/KNOWLEDGE_LIBRARY_PROTOCOL.md)
- [Contrôle qualité MRI](MOTION_REFERENCE_INTELLIGENCE/QUALITY_CONTROL.md)
- [Bibliothèque de rapports et techniques](MODEL_LIBRARY/README.md)

Chaque référence dispose de sa branche `Video_reference_DDMMYYYY_HHhMM`, créée depuis la branche de base définie dans le registre des règles (R-GIT). L'agent ne touche pas à `main` et ne fusionne jamais. Le propriétaire garde la décision de fusion.

La bibliothèque conserve uniquement des rapports Markdown et des fiches techniques. Aucune vidéo, image, capture ou image-clé de référence n'est stockée dans le dépôt. Tous les agents peuvent consulter les rapports pertinents, et les techniques utiles sont proposées dans la bibliothèque commune au sein de la branche de référence.

## Exigences obligatoires à chaque production vidéo

Le CTA social (R-CTA), le portrait et le logo du producteur (R-ID), le format 9:16 (R-FMT) et le contrôle d'export (R-EXP) sont définis une seule fois dans [`AI_SYSTEM/REGISTRE_DES_REGLES.md`](AI_SYSTEM/REGISTRE_DES_REGLES.md). Une absence bloque la validation finale, sauf demande explicite du propriétaire pour la vidéo concernée.

Protocoles de référence :
- SOCIAL_GROWTH_SYSTEM/SOCIAL_CTA_MASTER_PROTOCOL.md
- SOCIAL_GROWTH_SYSTEM/CTA_QUALITY_CONTROL.md
- BRAND_ASSET_SYSTEM/PRODUCER_IDENTITY_MANDATORY_PROTOCOL.md
