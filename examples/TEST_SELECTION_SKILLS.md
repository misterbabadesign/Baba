---
role: Test de lecture du système de sélection des Skills sur un brief fictif
quand_le_lire: pour comprendre la procédure de sélection par l'exemple ; à refaire avec un agent neuf
statut: SIMULATION DOCUMENTAIRE faite par l'agent auteur de la refonte, pas un test indépendant
---

# Test de sélection des Skills — brief fictif

**Brief fictif.** « Pub TikTok de 30 s pour une station-service de quartier. Voix off MP3 fournie (durée annoncée 30 s), six photos, un numéro de téléphone à afficher, pas de musique imposée. »

## Déroulé attendu d'un agent qui découvre le dépôt

| Étape de `SKILL.md` | Résultat |
| --- | --- |
| 1. Reformulation | Pub, 30 s, TikTok (R-FMT par défaut), voix fournie, 6 photos, téléphone, signature MisterDesign |
| 2. Besoins repérés | Récit court (rétention), textes et chiffres animés, calage sur voix, export |
| 3. Skills chargés | `retention-storytelling`, `animation-typographique`, `synchro-voix-animation`, `export-controle-technique` |
| 4. Conflits | Calage sur la voix et choix d'effets typographiques : la voix ancre le timing (colonne « Passe avant ») ; le rappel CTA ne coupe pas l'information du numéro de téléphone |
| 5. Contrôle | Sections « Contrôle qualité » des quatre Skills, puis porte d'export R-EXP |

## Éléments obligatoires dérivés du registre

Portrait et logo (R-ID) : à rechercher dans les pièces jointes et l'espace de production ; absence = conformité bloquée. CTA final (R-CTA) ; durée de 30 s, donc écran final sans rappels intermédiaires. Signature MisterDesign (R-SIG).

## Ce que ce test démontre et ne démontre pas

- Démontré : la procédure de sélection mène à quatre Skills cohérents entre eux, sans lire l'ensemble du dépôt.
- Non démontré : qu'un agent indépendant suive la procédure sans aide. À refaire avec un agent qui n'a pas participé à la rédaction.
- Aucun fichier vidéo n'a été produit ni exporté pour ce test.
