# CONTRÔLE QUALITÉ — MRI

## A. Analyse du média

- [ ] Le type de média et les fichiers accessibles sont identifiés.
- [ ] Les limites de lecture et d'analyse sont signalées.
- [ ] Les métadonnées disponibles sont relevées.
- [ ] Les scènes et événements sont couverts selon les capacités disponibles.
- [ ] Les timestamps sont cohérents ou clairement estimés.
- [ ] Les images fixes ne donnent pas lieu à des mouvements inventés.

## B. Fiabilité

- [ ] Les observations sont identifiées comme OBSERVÉ.
- [ ] Les déductions sont identifiées comme ESTIMÉ.
- [ ] Les informations impossibles à déterminer sont identifiées comme INCONNU.
- [ ] Les niveaux de confiance sont justifiés.
- [ ] Aucun logiciel, paramètre ou fichier source n'est prétendu certain sans preuve.

## C. Reconstruction

- [ ] Le guide décrit la composition et les éléments.
- [ ] Les mouvements sont décrits avec trajectoires et timing lorsque visibles.
- [ ] Les transitions et effets sont décrits.
- [ ] Les paramètres sont accompagnés d'unités et d'un statut de fiabilité.
- [ ] Les instructions sont séquencées et opérationnelles.
- [ ] Les ressources nécessaires et alternatives sont documentées.
- [ ] Un futur agent peut comprendre le rapport sans le média original.

## D. Documentation

- [ ] README.md et RECONSTRUCTION_GUIDE.md existent.
- [ ] Les annexes apportent une information distincte.
- [ ] Les liens relatifs fonctionnent.
- [ ] Les fichiers ne se contredisent pas.
- [ ] Les fichiers sont en Markdown uniquement.
- [ ] Aucun média original ou extrait n'est inclus.

## E. Bibliothèque commune

- [ ] Les fiches existantes ont été recherchées.
- [ ] Les doublons ont été évités.
- [ ] Les nouvelles techniques utiles ont été proposées dans la branche.
- [ ] Les techniques sans intérêt distinct n'ont pas été artificiellement ajoutées.
- [ ] Les statuts Découverte, Documentée, Testée et Validée sont exacts.

## F. Git et livraison

- [ ] La branche est nommée selon la convention.
- [ ] La branche est créée depuis la branche de base définie dans `AI_SYSTEM/REGISTRE_DES_REGLES.md` (R-GIT, décision D1).
- [ ] Aucun commit n'a été effectué sur main.
- [ ] Aucun merge n'a été effectué.
- [ ] Le commit et le push sont confirmés.
- [ ] Les fichiers publiés ont été relus.
- [ ] Les liens de livraison ouvrent les bons fichiers.

## Règle de décision

Un contrôle non réalisé est indiqué « non vérifié », jamais coché comme réussi. Une limite qui empêche une analyse fidèle doit être expliquée. Le dossier peut être livré comme documenté avec réserves, mais ne doit pas être présenté comme une reconstruction testée ou validée si aucun test n'a été exécuté.
