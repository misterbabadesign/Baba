# STANDARD DES RAPPORTS DE RECONSTRUCTION MRI

## 1. Emplacement

Chaque référence possède son propre dossier :

`MODEL_LIBRARY/RECONSTRUCTION_REPORTS/REPORT_YYYYMMDD_HHMM/`

Le dossier est ajouté dans la branche dédiée à cette référence.

## 2. Fichiers obligatoires

- `README.md`
- `RECONSTRUCTION_GUIDE.md`

## 3. Fichiers complémentaires possibles

Créer uniquement ceux qui apportent un contenu suffisamment détaillé et distinct :

- `SCENE_BREAKDOWN.md`
- `MOTION_SPECIFICATION.md`
- `VISUAL_STYLE_GUIDE.md`
- `EFFECTS_AND_TRANSITIONS.md`
- `TYPOGRAPHY_AND_GRAPHIC_ELEMENTS.md`
- `AUDIO_AND_SYNCHRONIZATION.md`
- `PRODUCTION_WORKFLOW.md`
- `ASSET_REQUIREMENTS.md`
- `QUALITY_CONTROL.md`
- `UNCERTAINTIES_AND_LIMITATIONS.md`
- `REUSE_INSTRUCTIONS.md`

Tous les livrables MRI de cette version sont en Markdown. Les paramètres structurés sont présentés dans des tableaux Markdown, pas dans des fichiers JSON.

## 4. Contenu de README.md

Inclure :

- identifiant et titre de la référence ;
- type de média analysé ;
- lien source si fourni ;
- date d'analyse et fuseau horaire ;
- branche Git de référence ;
- durée, ratio, résolution et fréquence d'images si connus ;
- méthode d'analyse et limites ;
- statut du rapport : Brouillon, Documenté, Testé ou Validé ;
- résumé des techniques principales ;
- liens relatifs vers les fichiers du dossier ;
- statut des droits et autorisations : fourni par l'utilisateur, source/licence identifiée, inconnu ou à vérifier.

Ne pas inclure de données personnelles non nécessaires.

## 5. Structure obligatoire de RECONSTRUCTION_GUIDE.md

1. Titre et identifiant.
2. Résumé exécutif.
3. Objectif visuel et narratif.
4. Présentation de la référence et limites des sources.
5. Direction artistique générale.
6. Composition et architecture visuelle.
7. Inventaire des éléments.
8. Décomposition scène par scène.
9. Chronologie et timestamps.
10. Apparitions et disparitions.
11. Mouvements des objets.
12. Mouvements de caméra.
13. Transitions.
14. Effets visuels.
15. Typographie et éléments graphiques.
16. Couleurs, lumières et textures.
17. Son et synchronisation, si disponible.
18. Méthodes de réalisation probables.
19. Paramètres techniques observés ou estimés.
20. Ressources nécessaires et alternatives autorisées.
21. Instructions de reconstruction étape par étape.
22. Contrôle qualité et comparaison.
23. Incertitudes, limites et niveau de confiance.
24. Conditions d'utilisation et droits connus.
25. Techniques réutilisables et liens vers la bibliothèque.
26. Guide de réutilisation par un futur agent.

## 6. Fiche de scène

Chaque scène doit préciser autant que les médias le permettent :

| Champ | Contenu |
|---|---|
| Scène | Identifiant |
| Temps | Début, fin, durée |
| Objectif | Fonction narrative/visuelle |
| Composition | Cadrage, positions, proportions |
| Éléments | Objets, textes, sujets |
| État initial/final | Apparence et position |
| Mouvement | Direction, trajectoire, amplitude |
| Timing | Durée et évolution de vitesse |
| Caméra | Mouvement, perspective, profondeur |
| Effets | Traitements et transitions |
| Audio | Événements synchronisés si disponibles |
| Reconstruction | Étapes et paramètres |
| Fiabilité | Observé, estimé, inconnu |
| Confiance | Élevée, moyenne ou faible, avec justification |

## 7. Niveaux de confiance

- **Élevé** : indices directs, répétés ou clairement mesurables.
- **Moyen** : interprétation plausible soutenue par plusieurs indices.
- **Faible** : information partielle, ambiguë ou déduite d'un seul indice.

Un niveau de confiance ne remplace pas les statuts OBSERVÉ, ESTIMÉ et INCONNU.

## 8. Règles de qualité rédactionnelle

- Instructions opérationnelles, pas de formulations vagues.
- Distinguer les valeurs mesurées des valeurs proposées.
- Donner les unités et les références temporelles.
- Éviter les répétitions entre guide principal et annexes.
- Lier les annexes depuis le guide principal.
- Un futur agent doit pouvoir comprendre le rapport sans accès au média original.
- Ne jamais prétendre qu'une reconstruction a été testée si elle n'a pas été exécutée.
