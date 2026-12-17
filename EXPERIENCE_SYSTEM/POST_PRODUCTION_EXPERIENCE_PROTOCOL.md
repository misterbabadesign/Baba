# PROTOCOLE DE RETOUR D'EXPÉRIENCE POST-PRODUCTION

## Obligation

À la fin de chaque création, après les contrôles et avant de clôturer la mission, rédiger une fiche de nouvelle expérience. Elle accompagne la livraison et doit être ajoutée à `AI_SYSTEM/MEMOIRE_EXPERIENCES.md` si l'accès en écriture est disponible et autorisé.

## Modèle obligatoire

```markdown
### Entrée NNN — AAAA-MM-JJ — Agent / outils — Type de production
- **Contexte :** objectif, ressources, format et outils réellement utilisés.
- **Nouvelle expérience :** technique, méthode ou combinaison nouvellement expérimentée ; préciser si elle est réellement nouvelle ou seulement consolidée.
- **Difficulté rencontrée :** problème observé et étape concernée ; écrire « aucune difficulté notable » si applicable.
- **Cause identifiée :** cause vérifiée ou « hypothèse non confirmée ».
- **Solution appliquée :** étapes réellement exécutées pour résoudre le problème ; « sans objet » si aucun problème.
- **Résultat après correction :** contrôle effectué et résultat observé ; ne pas déclarer une réussite non vérifiée.
- **Mesures / preuves :** valeurs, captures, tests ou contrôles disponibles.
- **Limites / non vérifié :** éléments qui n'ont pas pu être contrôlés.
- **À réutiliser :** une à trois leçons concrètes et leurs conditions d'application.
- **Amélioration proposée :** idée à tester lors d'une prochaine production.
```

## Règles de fiabilité

- Ne jamais inventer une difficulté, une solution, une mesure, une expérience ou un résultat.
- Si aucune difficulté n'a été rencontrée, le dire explicitement.
- Distinguer une solution testée et vérifiée d'une piste proposée ou supposée.
- Documenter les limites et les conditions dans lesquelles la solution fonctionne.
- Préférer une leçon réutilisable à un récit détaillé de la production.
- Ne pas enregistrer de secrets, jetons, mots de passe, données personnelles ou informations confidentielles.
- Ne jamais écraser l'entrée d'un autre agent. Ajouter une nouvelle entrée ; corriger une leçon consolidée par une entrée de suivi.
- Une leçon n'est consolidée dans la mémoire que si elle est soutenue par une ou plusieurs entrées identifiées.

## Persistance

1. Lire la mémoire existante avant la production.
2. Après la livraison, préparer une nouvelle entrée avec le prochain numéro disponible.
3. Si l'accès en écriture est autorisé, ajouter l'entrée sans supprimer ni réécrire les entrées existantes.
4. Si l'écriture n'est pas disponible, remettre le bloc prêt à intégrer à l'utilisateur.
5. Ne jamais prétendre qu'une mémoire a été mise à jour si le commit ou l'écriture n'a pas réussi.

## Amélioration du référentiel

Une expérience peut révéler une amélioration utile des directives. Dans ce cas, créer une proposition séparée selon `EVOLUTION_SYSTEM/FEATURE_EXTENSION_PROTOCOL.md`. Ne pas transformer automatiquement une observation isolée en règle permanente.
