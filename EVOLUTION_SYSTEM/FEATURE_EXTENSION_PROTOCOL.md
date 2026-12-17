# PROTOCOLE D'ÉVOLUTION ET D'EXTENSION DU RÉFÉRENTIEL

## Principe

`Directive_MotionDesign` est un référentiel évolutif. Son propriétaire peut ajouter, remplacer ou retirer des fonctionnalités et directives. L'agent doit savoir intégrer ces évolutions sans traiter le dépôt comme un système figé.

## Rôle de l'agent

L'agent peut :
- repérer une limite récurrente ou une opportunité d'amélioration ;
- proposer une nouvelle fonctionnalité, méthode, outil ou contrôle ;
- expliquer le besoin, les bénéfices, les dépendances et les risques ;
- préparer une documentation ou une implémentation sur demande ;
- vérifier la compatibilité avec les règles, la mémoire et les procédures existantes ;
- mettre à jour le registre et le journal des changements après autorisation.

L'agent ne peut pas :
- modifier de sa propre initiative les règles permanentes ;
- activer une fonctionnalité non testée comme si elle était validée ;
- supprimer ou remplacer une décision du propriétaire sans autorisation ;
- modifier `main`, fusionner une PR, publier ou déployer sans autorisation explicite ;
- inscrire des secrets ou données personnelles dans le dépôt.

## Cycle d'une fonctionnalité

1. **Détection** — décrire le besoin observé et son contexte.
2. **Proposition** — rédiger le but, le périmètre, les bénéfices, les limites, les dépendances et les critères d'acceptation.
3. **Décision du propriétaire** — attendre l'accord avant toute modification du dépôt.
4. **Conception** — choisir l'emplacement documentaire et identifier les fichiers impactés.
5. **Implémentation isolée** — travailler sur une branche dédiée, jamais directement sur `main`.
6. **Vérification** — contrôler cohérence, liens, doublons, conflits, sécurité et faisabilité.
7. **Documentation** — mettre à jour le registre et le journal des changements.
8. **Revue** — présenter les changements et les limites ; ouvrir une PR si demandé ou autorisé.
9. **Validation** — seule une approbation explicite du propriétaire permet de considérer la fonctionnalité comme adoptée. La fusion reste une action distincte nécessitant son autorisation.

## Format de proposition

- **Identifiant / nom :**
- **Problème ou opportunité :**
- **Fonctionnalité proposée :**
- **Bénéfices attendus :**
- **Fichiers et systèmes concernés :**
- **Dépendances / outils nécessaires :**
- **Risques et limites :**
- **Critères d'acceptation :**
- **Méthode de test :**
- **Décision du propriétaire :** en attente / approuvée / refusée.

## Évolutions du dépôt

Après toute mise à jour du référentiel, l'agent doit :
- relire les fichiers modifiés et leurs dépendances ;
- vérifier que les instructions ne se contredisent pas ;
- respecter la priorité des instructions et les règles de sécurité ;
- déclarer les versions ou documents effectivement consultés ;
- appliquer les nouveautés pertinentes aux productions suivantes.

Le dépôt ne peut pas forcer techniquement un agent tiers à se mettre à jour : son environnement doit lui donner accès au dépôt et lui demander de lire les directives.

## Séparation des mémoires

- La mémoire d'expérience conserve les observations factuelles des productions.
- Le registre des fonctionnalités suit les propositions, leur statut et leur validation.
- Le journal des changements décrit les modifications effectivement apportées au référentiel.

Ne pas confondre expérience observée, proposition, expérimentation et fonctionnalité validée.
