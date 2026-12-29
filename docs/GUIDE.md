# Guide du dépôt

Résumé de l'ancien README. En cas d'écart, le [registre des règles](../AI_SYSTEM/REGISTRE_DES_REGLES.md) fait foi.

## Origine

`misterbabadesign/Baba` fait foi. `bkontao-crypto/Directive_MotionDesign` est l'amont historique.

## Principe

Un seul agent est responsable de chaque production, du brief à la livraison, sans équipe d'agents secondaires.

## Points d'entrée

Un seul point de départ : [`AGENTS.md`](../AGENTS.md). Il renvoie au reste.

- [Skill Master Motion Design](../.agents/skills/motion-design-master/SKILL.md)
- [Prompt général](../MASTER_MOTION_DESIGNER_PROMPT.md)
- [Démarrage](../PROMPT_DEMARRAGE_UNIQUE.md)
- [Secours, si l'environnement ne charge pas les règles](../PROMPT_AFFECTATION_AGENT.md)
- [Méthode universelle](../PROMPT_MAITRE_UNIVERSEL.md)

## Ressources que vous pouvez joindre

Briefs, images, logos, vidéos, voix, musiques, textes, storyboards, fichiers sources, consignes de diffusion. Voir [l'analyse des médias](../RESOURCE_SYSTEM/RESOURCE_INTAKE_AND_MEDIA_ANALYSIS.md). L'agent signale tout fichier inaccessible.

## Cycle d'une production

1. Charger les directives et les expériences.
2. Comprendre la demande et inventorier les ressources.
3. Explorer plusieurs directions si le projet est libre.
4. Choisir, puis storyboarder.
5. Produire.
6. Contrôler et vérifier les exports.
7. Livrer.
8. Noter l'expérience.

## Règles clés

Format (R-FMT), appels à l'action (R-CTA), identité du producteur (R-ID, R-REACT), contrôle d'export (R-EXP) : voir le registre. La signature par défaut est **MisterDesign**. Aucun logo tiers n'est inventé ([protocole](../BRAND_ASSET_SYSTEM/OFFICIAL_LOGO_AND_DEFAULT_FORMAT_PROTOCOL.md)).

Tout nouveau portrait ou logo personnel demande l'accord explicite du propriétaire avant publication.

## Domaines

- [Mouvement](../MOTION_ENGINE/MOTION_CONTROL_AND_TIMING_PROTOCOL.md)
- [Rétention](../STORYTELLING/RETENTION_ARCHITECTURE.md)
- [Originalité](../CREATIVE_ENGINE/CREATIVE_SURPRISE_ENGINE.md)
- [Brief interactif](../CREATIVE_ENGINE/INTERACTIVE_BRIEF_AND_CREATIVE_EXCELLENCE.md)
- [Analyse de vidéos de référence (MRI)](../MOTION_REFERENCE_INTELLIGENCE/README.md)
- [Évolution du référentiel](../EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md)

## Limites

Le dépôt donne des directives. La capacité à analyser et produire dépend des outils de l'agent.
