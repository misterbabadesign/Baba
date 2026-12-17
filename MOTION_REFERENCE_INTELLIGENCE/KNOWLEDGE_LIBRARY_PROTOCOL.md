# PROTOCOLE DE LA BIBLIOTHÈQUE DE CONNAISSANCES MRI

## 1. Objectif

La bibliothèque conserve des rapports de reconstruction et des techniques réutilisables. Elle ne conserve aucun média de référence.

Tous les agents du dépôt peuvent consulter les connaissances pertinentes pour leur mission. Aucun agent n'est obligé de charger toute la bibliothèque ni d'appliquer une technique sans rapport avec le besoin.

## 2. Structure

```text
MODEL_LIBRARY/
├── README.md
├── RECONSTRUCTION_REPORTS/
│   ├── README.md
│   └── REPORT_YYYYMMDD_HHMM/
│       ├── README.md
│       └── RECONSTRUCTION_GUIDE.md
└── REUSABLE_TECHNIQUES/
    ├── README.md
    └── TECHNIQUE_<slug>.md
```

Les dossiers `COMPLETE_MODELS` et `PARTIAL_MODELS` peuvent être ajoutés ultérieurement si des rapports validés justifient cette séparation. Ne pas créer de répertoires vides sans usage réel.

## 3. Recherche pour tous les agents

Avant de créer un guide, un agent doit :

1. Chercher les rapports proches du sujet, du style ou des techniques.
2. Identifier les rapports complets, partiels et les fiches techniques pertinentes.
3. Lire seulement les documents utiles.
4. Vérifier leur statut et leurs limites.
5. Citer les identifiants des rapports utilisés dans son propre plan ou livrable.

Un agent peut utiliser un rapport :
- sur demande explicite de l'utilisateur ;
- comme inspiration pertinente ;
- comme méthode technique à adapter.

L'agent doit signaler lorsqu'il s'inspire d'un rapport et ne doit pas présenter la technique comme s'il l'avait découverte lui-même.

## 4. Proposition automatique de techniques

Pour chaque nouvelle référence, l'agent examine si une technique mérite une fiche commune.

Si elle apporte une valeur nouvelle ou améliore substantiellement une fiche existante :

- créer ou enrichir une fiche Markdown dans `REUSABLE_TECHNIQUES/` ;
- décrire le principe, les conditions d'application, les étapes, les paramètres estimés, les variantes, les limites et le rapport source ;
- éviter les doublons ;
- conserver la fiche dans la branche de la référence ;
- ne pas propager la modification vers d'autres branches.

Si aucune technique n'apporte de valeur distincte, ne pas créer de fiche artificielle ; l'indiquer dans le bilan.

## 5. Statuts de connaissance

| Statut | Signification |
|---|---|
| Découverte | Repérée dans une référence ; interprétation initiale |
| Documentée | Décrite de façon exploitable, sans test de reconstruction |
| Testée | Mise en œuvre dans une production et testée |
| Validée | Résultat contrôlé selon des critères définis et satisfaisants |

Les statuts ne sont pas interchangeables. Une méthode visible dans une vidéo n'est pas automatiquement testée ou validée.

## 6. Traçabilité

Chaque fiche de technique indique :

- identifiant et titre ;
- rapport(s) source(s) ;
- description du résultat visuel ;
- principe technique observé ou estimé ;
- étapes de reconstruction ;
- paramètres et unités ;
- variantes possibles ;
- contexte d'utilisation ;
- limites et niveau de confiance ;
- statut de validation ;
- droits et conditions de réutilisation connus.

## 7. Protection des médias

Ne jamais archiver dans le dépôt :

- vidéo originale ;
- extrait vidéo ;
- photo ou image originale ;
- capture d'écran ;
- image-clé ou planche-contact ;
- miniature ou image annotée ;
- audio extrait.

Conserver uniquement les documents Markdown, les métadonnées textuelles nécessaires et les URL publiques fournies lorsque leur conservation est pertinente. Ne pas intégrer de lien privé, jeton ou donnée confidentielle.

## 8. Pas d'automatisme aveugle

L'accès de tous les agents signifie que la bibliothèque est consultable. Il ne signifie pas que chaque agent doit utiliser toutes les techniques, reproduire une référence sans autorisation ou considérer les rapports comme des règles supérieures au brief.
