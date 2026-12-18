# WORKFLOW GIT — UNE RÉFÉRENCE, UNE BRANCHE

## 1. Branche de base

Toutes les branches d'analyse MRI sont créées depuis la branche de base définie dans `AI_SYSTEM/REGISTRE_DES_REGLES.md` (R-GIT).

Cette branche doit contenir les protocoles MRI et la bibliothèque de connaissances de référence. Ne jamais écrire directement sur `main`.

Si la branche de base est absente, inaccessible ou ne contient pas la version requise de MRI, arrêter les écritures et demander une décision au propriétaire.

## 2. Nommage

Format :

`Video_reference_DDMMYYYY_HHhMM`

Exemple :

`Video_reference_16112026_18h30`

Utiliser l'heure de démarrage de l'analyse et le fuseau horaire connu. Utiliser les caractères ASCII dans le nom réel de la branche. En cas de collision, ajouter un suffixe unique court, par exemple `_a7f2`.

Pour une image fixe, conserver le format générique `Video_reference` afin de respecter la convention demandée, même si le média analysé est une image.

## 3. Séquence obligatoire

1. Vérifier les permissions GitHub et l'existence de la branche de base.
2. Lire les directives et le registre.
3. Rechercher les rapports et techniques existants.
4. Générer les documents dans l'espace de travail.
5. Effectuer les contrôles qualité.
6. Vérifier que seuls des fichiers Markdown autorisés sont destinés au dépôt.
7. Créer une branche unique depuis la branche de base.
8. Commit les documents de la référence et les éventuelles propositions de techniques communes.
9. Pousser la branche.
10. Relire les fichiers publiés et vérifier le commit et la branche.
11. Livrer les liens à l'utilisateur.

## 4. Isolation

- Une seule référence par branche.
- Ne pas ajouter une seconde référence à une branche existante.
- Ne jamais écraser ou supprimer une branche antérieure.
- Ne jamais modifier `main`.
- Ne jamais fusionner une branche.
- Ne pas créer de pull request sauf demande explicite.
- Ne pas modifier une branche d'une autre référence.
- Ne pas supprimer ou remplacer les rapports existants.

## 5. Bibliothèque commune et branches indépendantes

Les techniques nouvelles ou enrichies sont documentées dans `MODEL_LIBRARY/REUSABLE_TECHNIQUES/` au sein de la branche de la référence.

Cela constitue une proposition versionnée, pas une modification des autres branches. Lorsque le propriétaire fusionne une branche de référence dans la branche de base, ses rapports et techniques deviennent disponibles pour les analyses suivantes.

Si plusieurs branches de référence ont été créées depuis une base ancienne, leurs changements ne se combinent pas automatiquement. Le propriétaire choisit l'ordre et les branches à fusionner. L'agent ne doit pas tenter de fusionner les branches entre elles.

## 6. Vérification et échec

Ne déclare pas une branche créée, poussée ou vérifiée sans réponse GitHub positive et vérification de son contenu.

Si le nom est déjà utilisé, choisir un suffixe unique plutôt que réutiliser la branche.

Si la création de branche, le commit ou le push échoue, conserver les livrables localement si possible et expliquer précisément le blocage.

## 7. Livraison Git

Fournir le nom de branche, son URL, le lien du dossier du rapport, le lien du guide principal, le commit, les fichiers changés et le statut de vérification.

La fusion reste exclusivement sous le contrôle du propriétaire.
