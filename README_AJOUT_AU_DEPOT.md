# Extension du dépôt — Système autonome de production

Cette extension complète le guide Motion Design déjà présent.

## Fichiers à ajouter

- `PROMPT_DEMARRAGE_UNIQUE.md` : unique instruction à donner à un nouvel agent.
- `AI_SYSTEM/REGLES_PERMANENTES.md` : règles applicables à toutes les productions.
- `AI_SYSTEM/PROCEDURE_NOUVELLE_PRODUCTION.md` : déroulement standard d'une mission.
- `templates/BRIEF_PROJET.md` : brief facultatif.
- `workspace/PROJETS/README.md` : organisation de la mémoire de projet.

## Utilisation recommandée

1. Ajouter ces fichiers au dépôt sans supprimer les fichiers existants.
2. Au début d'une nouvelle session ou avec un nouvel agent, lui donner uniquement le lien du dépôt et le contenu de `PROMPT_DEMARRAGE_UNIQUE.md` si l'agent ne peut pas lire directement le dépôt.
3. Une fois les directives chargées, envoyer simplement la demande et les médias.
4. Remplir le brief uniquement si cela apporte un vrai gain de précision.

## Limite à connaître

Un dépôt GitHub conserve les règles, mais ne force pas tous les agents à les charger automatiquement. L'agent doit avoir accès au dépôt et être instruit de lire le prompt de démarrage. La mémoire entre sessions dépend de l'outil ou de l'environnement utilisé.
