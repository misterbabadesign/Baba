# Directive permanente : réactions visuelles du producteur (R-REACT) et avatar des CTA (R-AVATAR)

S'applique à toutes les productions vidéo, sauf demande explicite contraire pour une production particulière.

## 1. Apparitions multiples du portrait
Le portrait validé du producteur apparaît plusieurs fois dans chaque vidéo : à chaque action (nouvelle idée, scène ou temps fort) et à chaque appel à l'action (rappel intermédiaire comme CTA final). Une seule apparition ne suffit jamais. L'agent choisit l'expression, la position et l'animation selon la narration, la composition et les émotions de la voix off. Le portrait est le fil conducteur de la vidéo.

## 2. Choix des expressions
La planche de références est la bibliothèque gestuelle officielle. Aucune réaction au hasard : chaque apparition a une justification narrative.

| Situation | Expression |
|---|---|
| Révélation inattendue | Surprise |
| Information impressionnante | Étonnement |
| Explication complexe | Réflexion |
| Bonne nouvelle | Satisfaction |
| Erreur ou incohérence | Désapprobation |
| Question importante | Interrogation |
| Conclusion positive | Confiance |

## 3. Identité physique (non négociable)
Préserver le visage réel, les traits, la morphologie, la couleur de peau, les proportions et les caractéristiques distinctives. Interdit : déformer, modifier le physique, créer des expressions ou des gestes réalistes absents des références approuvées. Méthode : images originales, détourage, animations de composition.

## 4. Position
À gauche, à droite, en bas à gauche ou à droite, dans un espace libre ou un encadrement graphique adapté. Ne jamais recouvrir interfaces, démonstrations, textes, sous-titres, graphiques, chiffres ou informations essentielles. Si la place manque : réduire, déplacer ou choisir un autre moment. Jamais de filigrane permanent, à la seule exception de la signature d'en-tête R-BADGE (`AI_SYSTEM/DIRECTIVE_SIGNATURE_PERMANENTE.md`).

### Style des apparitions
- Portrait détouré proprement, sans liseré.
- Cercle clair derrière le portrait ; arc dont la couleur est choisie automatiquement pour chaque vidéo selon sa palette, son sujet et son ambiance (R-ARC). La couleur retenue reste cohérente sur les apparitions du portrait et les CTA de cette même vidéo.
- La tête (casquette comprise) dépasse du haut du cercle ; le bas du buste reste dans le cercle.
- Entrée animée : le cercle apparaît, l'arc se dessine, puis le portrait monte.

## 5. Rythme
Une apparition à chaque action, du début à la fin, synchronisée avec la narration. Varier l'expression, la position et l'entrée pour éviter la répétition mécanique.

## 6. Logo
Élément indépendant du portrait : dessin, couleurs, proportions et orthographe intacts ; présent sur l'écran final.

## 7. Storyboard obligatoire avant production
Pour chaque apparition : timecode, expression, image de référence, raison, position, taille, durée, transitions d'entrée et de sortie.

## 8. Avatar des appels à l'action (R-AVATAR)
Dans chaque CTA social, sans exception (abonnement/suivi, partage, rappel intermédiaire et écran final) : photo réelle validée du producteur en profil, dans le même style que les apparitions (cercle clair, arc adaptatif selon R-ARC, tête qui dépasse), sans retouche. Le CTA ne peut pas être dépourvu du portrait, qui reste visible pendant chaque action de l'appel (J'aime, S'abonner, cloche, partage). L'agent adapte sa taille et sa position pour préserver la lisibilité et le contenu essentiel.

Animation de l'appel à l'abonnement, d'après le modèle fourni par le producteur (non versionné) :

1. Barre sombre inclinée en perspective, avec contour fin décalé, qui s'ouvre puis se referme.
2. Profil du producteur et nom « Mister Design ».
3. Un curseur clique sur « J'aime » (l'icône devient bleue).
4. Il clique sur « S'abonner », qui devient « Abonné ».
5. Il clique sur la cloche, qui sonne.
6. Sons de clic et de cloche synchronisés.

Les exigences de R-CTA restent applicables. Aucun faux compteur et aucun logo de plateforme recréé.

## 9. Bibliothèque de réactions versionnée dans le dépôt
La bibliothèque officielle existe dans `Reactions_producteur/` et doit être utilisée directement, sans demander au producteur de renvoyer les fichiers à chaque mission :
- `Reactions_producteur/planche_reactions.png` : planche originale, à préserver sans l'écraser ;
- `Reactions_producteur/01_…` à `12_…` : douze expressions détourées ;
- `Reactions_producteur/rond/` : recadrages ronds, version par défaut pour les apparitions en cercle ;
- `Reactions_producteur/reactions.json` : correspondance entre chaque expression et son contexte narratif.

À chaque production :
1. Lire `Reactions_producteur/README.md` et `Reactions_producteur/reactions.json`, puis sélectionner les images réellement présentes dans le dépôt.
2. Analyser le scénario et la voix off.
3. Choisir les expressions selon leur contexte narratif.
4. Planifier les apparitions et les documenter dans le storyboard.
5. Positionner le portrait sans masquer le contenu.
6. Vérifier le respect du visage et du physique.
7. Contrôler la vidéo exportée.

Si un fichier précis de cette bibliothèque est absent ou inaccessible, le signaler et ne pas inventer d'image de remplacement. La planche et les douze réactions sont déjà versionnées dans le dépôt : ne pas les redemander au producteur. Tout nouveau portrait ou toute nouvelle réaction ajoutée au dépôt public demande une autorisation distincte (voir D8 et R-ID du registre).
