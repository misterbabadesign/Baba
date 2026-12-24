# MOTION REFERENCE INTELLIGENCE (MRI)

## Mission

MOTION REFERENCE INTELLIGENCE transforme une vidéo, une image ou un extrait de référence fourni par le propriétaire en un dossier de connaissances techniques et créatives permettant à de futurs agents IA de comprendre et de reconstruire aussi fidèlement que possible les principes visuels observés.

MRI produit une documentation réutilisable. Ce n'est pas, à lui seul, un moteur de rendu vidéo.

## Prompt permanent

Le prompt opérationnel à transmettre à un agent est :

- [MASTER_MRI_PROMPT.md](MASTER_MRI_PROMPT.md)

Lien direct : https://github.com/misterbabadesign/Baba/blob/main/MOTION_REFERENCE_INTELLIGENCE/MASTER_MRI_PROMPT.md

## Déclenchement sans répétition du brief

Lorsque l'utilisateur transmet un média de référence avec le lien du dépôt ou du prompt MRI et demande, par exemple :

> « Analyse cette vidéo et prépare sa reconstruction aussi fidèlement que possible. »

l'agent doit charger le prompt permanent et les protocoles MRI, puis exécuter la mission sans demander à l'utilisateur de répéter le brief.

Un lien GitHub ne force pas techniquement un agent externe à lire le dépôt : l'agent doit vérifier son accès réel. S'il ne peut pas lire le prompt, il doit le signaler et ne pas prétendre l'avoir chargé.

## Principes non négociables

- Un seul agent responsable de bout en bout.
- Une référence = une branche indépendante.
- Branche de référence nommée `Video_reference_DDMMYYYY_HHhMM`.
- Base de départ : la branche de base définie dans `AI_SYSTEM/REGISTRE_DES_REGLES.md` (R-GIT) ; aucune écriture directe sur `main`.
- Aucun merge automatique, aucune fusion par l'agent.
- Aucun stockage des vidéos, images, captures, miniatures ou images-clés originales/extraites dans le dépôt.
- Les livrables persistants sont des documents Markdown uniquement.
- Le guide principal obligatoire est `RECONSTRUCTION_GUIDE.md`.
- Les techniques réutilisables pertinentes sont proposées et documentées dans la bibliothèque commune, dans la branche de la référence.
- Tous les agents du dépôt peuvent consulter les rapports, mais ne les utilisent que lorsqu'ils sont pertinents ou explicitement demandés.
- Observations, estimations et inconnues sont distinguées.
- Aucune affirmation de lecture, d'analyse, de commit, de push ou de test sans vérification.

## Livrables

Chaque rapport est placé dans :

`MODEL_LIBRARY/RECONSTRUCTION_REPORTS/REPORT_YYYYMMDD_HHMM/`

Le dossier contient toujours `README.md` et `RECONSTRUCTION_GUIDE.md`. Des fichiers Markdown complémentaires sont créés seulement lorsqu'ils apportent une information distincte et utile.

Aucun fichier JSON, image ou vidéo n'est un livrable de cette version MRI.

## Documentation de référence

- [Protocole d'analyse](ANALYSIS_PROTOCOL.md)
- [Standard des rapports](RECONSTRUCTION_REPORT_STANDARD.md)
- [Workflow Git et branches](BRANCH_WORKFLOW.md)
- [Bibliothèque de connaissances](KNOWLEDGE_LIBRARY_PROTOCOL.md)
- [Contrôle qualité](QUALITY_CONTROL.md)
- [Bibliothèque commune](../MODEL_LIBRARY/README.md)

## Portée et droits

La fidélité visuelle est recherchée dans la mesure des médias, des outils, des droits et des autorisations disponibles. L'analyse de techniques et de principes ne confère pas automatiquement le droit de reproduire les éléments protégés d'une œuvre tierce. L'agent doit signaler les limites et privilégier les ressources originales ou autorisées.

## Statut

Statut : **validé et opérationnel selon confirmation explicite du propriétaire le 2026-12-24**. Cette validation confirme le statut fonctionnel retenu pour le référentiel ; elle ne constitue pas un rapport de tests indépendants. Les environnements d'agents et les cas pratiques peuvent continuer à faire l'objet de contrôles et d'améliorations.
