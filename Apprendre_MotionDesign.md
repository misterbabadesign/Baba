# Guide d'apprentissage des compétences clés en motion design pour agents IA

Conclusion : Pour qu'un agent IA produise du motion design de qualité, il doit maîtriser trois piliers de compétences : les principes fondamentaux de l'animation (les 12 principes + timing/easing), la maîtrise technique des objets/formes/texte (shape layers, keyframes, expressions) et la conscience de la cohérence de production (arc narratif, hiérarchie visuelle, qualité audio). Vous trouverez ci-dessous un guide structuré directement intégrable dans le system prompt ou la base de connaissances d'un agent IA.

## 1. Principes fondamentaux de l'animation (obligatoires)

Les 12 principes de l'animation de Disney sont la pierre angulaire du motion design et doivent être compris et appliqués par l'agent IA.

| Principe | Implémentation en motion design | Points clés pour l'agent IA |
| --- | --- | --- |
| Squash & Stretch | Utiliser la propriété Scale avec des valeurs X/Y différentes ; les shape layers se déforment plus naturellement que les precomps | Les objets ont du poids et de l'élasticité, pas de rigidité |
| Anticipation | Ajouter 2-4 frames de mouvement inverse avant l'action principale | Les révélations commencent par un léger rétrécissement puis s'agrandissent |
| Staging | Utiliser la profondeur de champ pour guider le regard ; les vignettes encadrent le contenu clé | Le spectateur doit savoir où regarder à chaque instant |
| Straight Ahead vs Pose to Pose | Le graphique utilise principalement Pose-to-Pose (keyframes) | L'animation de personnages peut utiliser frame-by-frame |
| Follow Through & Overlapping | valueAtTime() crée un délai ; les éléments secondaires continuent 4-8 frames après l'arrêt du principal | Tout ne s'arrête pas en même temps |
| Slow In / Slow Out | Interdiction d'utiliser des keyframes linéaires, utiliser le Graph Editor pour personnaliser les courbes de Bézier | Ease par défaut, puis ajuster selon le besoin |
| Arc | Activer l'édition du motion path, auto-orient pour suivre la trajectoire | Le mouvement naturel n'est jamais une ligne droite |
| Secondary Action | Les particules répondent au mouvement principal ; ombres et reflets suivent ; la parallaxe du fond | Les détails ajoutent de la vie |
| Timing | 24fps cinéma / 30fps broadcast / 60fps numérique ; Hold frames (2s, 3s) créent un rythme stylisé | La vitesse crée la personnalité et l'humeur |
| Exaggeration | Scale overshoot 120-150% ; la rotation dépasse la position finale | Poussez la réalité pour l'impact |
| Solid Drawing | Les 3D layers maintiennent la cohérence spatiale ; la parallaxe crée la hiérarchie de profondeur | Direction de lumière cohérente |
| Appeal | Interpolation fluide, pas de coupes brusques ; l'étalonnage unifie la composition | Le design est attrayant et agréable |

### Règles de timing (directement intégrables dans les paramètres par défaut de l'agent)

| Élément | Durée | Easing |
| --- | --- | --- |
| Révélation de texte | 15-25 frames | Ease out |
| Animation de logo | 30-60 frames | Courbe personnalisée |
| Transition | 10-20 frames | Ease in-out |
| Lower third entrée | 12-18 frames | Ease out |
| Lower third sortie | 8-12 frames | Ease in |

- Règle des 2 frames : moins de 2 frames, le spectateur ne peut pas percevoir le changement.
- 0.3s (9 frames) : durée minimale pour une lecture confortable.
- 0.5s (15 frames) : moment optimal pour les micro-interactions UI.
- 8-12s : durée maximale d'attention sans changement.

## 2. Animation d'objets : keyframes et interpolation

### 2.1 Types d'interpolation (essentiel pour l'agent)

Après Effects propose plusieurs méthodes d'interpolation, l'agent IA doit savoir laquelle choisir :

| Interpolation | Effet | Scénario d'utilisation |
| --- | --- | --- |
| Linear | Vitesse constante, changement brusque | Rotation mécanique, mouvement uniforme |
| Bezier | Contrôle manuel des poignées de direction | Contrôle précis de la vitesse |
| Auto Bezier | Transition fluide automatique | Mouvement général |
| Continuous Bezier | Fluide à travers plusieurs keyframes | Trajectoires complexes |
| Hold | Aucune interpolation, saut | Style, changement d'état |

Principe clé : les keyframes linéaires rendent le mouvement mécanique et rigide ; les courbes de Bézier créent un mouvement naturel. L'agent IA doit par défaut utiliser Bézier/Auto Bezier, et personnaliser les poignées de direction dans le Graph Editor.

### 2.2 Contrôle de la vitesse

La vitesse est déterminée par trois facteurs :

- Intervalle de temps entre keyframes : plus l'intervalle est court, plus la vitesse est rapide
- Différence de valeur entre keyframes : plus la différence est grande, plus la vitesse est rapide
- Type d'interpolation : Linear produit des changements brusques, Bezier produit des transitions fluides
- Ease (Ease in / Ease out) : définir automatiquement la vitesse à 0 aux keyframes, l'influence des deux côtés à 33.33%. C'est le point de départ pour créer un mouvement naturel.

### 2.3 Expressions (automatisation avancée)

L'agent IA peut maîtriser les deux expressions suivantes pour améliorer l'efficacité de production :

Overshoot (dépassement élastique) :

```javascript
freq = 3; decay = 5;
if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }
if (n > 0) { t = time - key(n).time; amp = velocityAtTime(key(n).time - .001); w = freq * Math.PI * 2;
value + amp * (Math.sin(t * w) / Math.exp(decay * t) / w); }
```

Stagger (animation en cascade) :

```javascript
delay = 0.1; d = delay * (index - 1); time - d;
```

## 3. Animation de formes (Shape Layers)

### 3.1 Path Operations (essentiel pour l'agent)

Les shape layers d'After Effects offrent des path operations non destructives :

| Opération | Fonction | Scénario d'utilisation |
| --- | --- | --- |
| Trim Paths | Animer Start/End/Offset pour couper le chemin | Effet d'écriture, tracé de lignes |
| Repeater | Créer plusieurs copies de la forme | Motifs, effets de foule, géométries répétées |
| Offset Paths | Étendre ou contracter le chemin | Expansion/contraction de contours |
| Wiggle Paths | Déformation automatique du chemin | Organique, effet de main libre |
| Wiggle Transform | Randomiser position/ancre/scale/rotation | Randomisation de formes répétées |
| Zig Zag | Ajouter des ondulations au chemin | Effets de ligne dynamiques |
| Pucker & Bloat | Contracter/expandre le chemin | Déformation organique |

Astuce clé : Wiggle Transform est particulièrement utile après Repeater, permettant de randomiser chaque forme répétée indépendamment (définir Correlation à 0%).

### 3.2 Règles d'ordre des Path Operations

L'agent IA doit comprendre les règles d'ordre d'insertion des path operations :

- Les nouveaux paths sont ajoutés sous les paths et groupes existants
- Les nouvelles path operations sont ajoutées sous les path operations existantes
- Les nouvelles paint operations (Stroke/Fill) sont ajoutées sous les paths existants, au-dessus des Stroke/Fill existants
- Repeater est toujours ajouté à la fin du groupe

### 3.3 Shape Layers vs Pre-comps

Pour le Squash & Stretch, les shape layers se déforment plus naturellement que les pre-comps. L'agent IA doit préférer les shape layers lors du traitement de déformations organiques.

## 4. Animation de texte (Motion Typography)

### 4.1 Processus de base

La création d'effets de typographie animée suit un flux de travail clair :

- Text → Particle → Appearance → Transition → Timing → Refinement
- Text : déterminer le message central
- Particle : créer le comportement énergétique (décomposition en particules, etc.)
- Appearance : définir les caractéristiques visuelles (couleur, taille, graisse)
- Transition : contrôler le rythme de révélation de l'information
- Timing : organiser le rythme de perception
- Refinement : ajuster les détails pour rendre l'image complète

### 4.2 Conception du Timing

Le timing est plus important que le mouvement lui-même. L'agent IA doit comprendre :

- Position (X, Y) est la base du mouvement 2D
- Order : l'ordre d'apparition des caractères
- Timing : le moment d'apparition, de mouvement et de disparition des caractères
- Combinaisons courantes : apparition progressive (Fade In + Scale Up lent) → mouvement rapide vers la position principale → ralentissement pour mettre en valeur le texte clé.

### 4.3 Text Animation dans After Effects

L'agent IA peut utiliser les fonctionnalités suivantes :

- Text Animators : animer par caractère, mot ou ligne
- Range Selectors : contrôler quels caractères sont affectés
- Wiggle Selector : randomiser le mouvement des caractères
- Variable Fonts : ajuster dynamiquement la graisse et la largeur

Attention : l'utilisation de 3D Layer ou l'ajustement de la dimension des caractères peut affecter le fonctionnement de Track Matte, nécessitant une sélection technique appropriée.

## 5. Arc narratif et hiérarchie visuelle

### 5.1 Structure de l'arc narratif (règle par défaut pour l'agent IA)

Toute publicité efficace suit un arc émotionnel :

| Phase | Temps | Tâche |
| --- | --- | --- |
| Hook | 0-5s | Attirer immédiatement l'attention |
| Build | 5-30s | Établir le contexte, susciter l'intérêt |
| Peak | 30-70s | Délivrer le message principal avec un impact maximal |
| Resolve | 70-90s | Conclusion satisfaisante + CTA |

Pour les publicités courtes (15-30s), la phase Peak doit être avancée.

### 5.2 Hiérarchie visuelle

L'agent IA doit s'assurer que :

- Chaque instant a un point focal clair
- La profondeur de champ, les vignettes, le motion blur guident le regard
- Le spectateur n'a pas à deviner où regarder

### 5.3 Théorie du timing

- Règle du tiers : 1/3 anticipation, 1/3 action, 1/3 follow-through
- Stagger : animations de groupe décalées de 5-10 frames pour la fluidité
- Ratio entrée/sortie : les animations de sortie doivent être plus rapides que celles d'entrée (3:2)
- Spring animations : damping 200 pour fluide, 20 pour élastique

## 6. Design audio (couche obligatoire pour l'agent IA)

Le motion design professionnel utilise un audio en couches :

| Couche | Contenu |
| --- | --- |
| Voix off | Piste maître, le montage s'aligne sur la voix |
| Musique | Électronique corporate / uplifting tech |
| SFX | Whoosh, pop, clics UI, logo reveal |
| Ambiance | Son environnemental (optionnel) |

Règles de mixage :

- Ducking : musique baissée de -6 dB sous la voix off
- Voix compressée + EQ, réverbération courte
- Normalisation : -14 LUFS (réseaux sociaux) / -23 LUFS (TV)

## 7. Anti-patterns (liste d'interdictions pour l'agent IA)

Les erreurs suivantes doivent être évitées :

| Anti-pattern | Explication |
| --- | --- |
| Random easing | Chaque animation doit avoir un timing intentionnel, pas de courbes aléatoires |
| Over-animation | Tout n'a pas besoin de rebondir |
| Unclear hierarchy | Le spectateur ne doit pas deviner où regarder |
| Mismatched audio | Le son doit renforcer le visuel |
| No breathing room | Les scènes ont besoin d'espace pour atterrir |
| Inconsistent style | Le langage visuel doit être cohérent |
| Ignoring story arc | Même les vidéos abstraites ont besoin de flux |

## 8. Check-list de production (auto-vérification pour l'agent IA)

Avant chaque sortie, l'agent IA doit vérifier :

- [ ] Les keyframes utilisent-ils Bézier/Ease plutôt que Linear ?
- [ ] Le Squash & Stretch est-il appliqué aux objets organiques ?
- [ ] Y a-t-il une Anticipation avant les actions clés ?
- [ ] Le Follow Through/Overlapping est-il présent ?
- [ ] Le Timing suit-il les règles de durée ci-dessus ?
- [ ] La hiérarchie visuelle est-elle claire (un point focal par plan) ?
- [ ] L'arc narratif est-il complet (Hook → Build → Peak → Resolve) ?
- [ ] Le design audio est-il en couches (VO + musique + SFX) ?
- [ ] La musique est-elle duckée sous la voix off ?
- [ ] Le format est-il adapté (9:16 / 16:9 / 1:1) ?
- [ ] Y a-t-il une version Clean sans texte ?

## 9. Conseils pratiques (pour l'auto-formation de l'agent IA)

- Ne pas se précipiter dans les détails : animer d'abord grossièrement les objets les plus simples, montrer le brouillon, puis raffiner après validation
- Visionner en temps réel : ne pas se fier au RAM Preview, vérifier à la vitesse de lecture réelle
- Organisation des fichiers : un dossier par projet, audio/vidéo séparés, nommage séquentiel
- Pré-production : storyboard, références, assets doivent être prêts avant de commencer l'animation
- Cohérence produit : utiliser ProductConsistencyLock pour verrouiller la forme, la couleur, le logo et les proportions du produit sur tous les plans

Résumé en une phrase : L'agent IA doit d'abord maîtriser les 12 principes + timing/easing comme règles de base, puis utiliser les path operations des shape layers et les text animators pour traiter les objets/forms/texte, et enfin garantir la qualité publicitaire via l'arc narratif, la hiérarchie visuelle et le design audio en couches.

---

> faites en format mackdown toutes les connaissances universaelle que tu trouvera sur internet

*15 pages Web trouvées.*

# Guide universel des connaissances en motion design pour agents IA

Conclusion : Le motion design repose sur un socle universel de 12 principes d'animation (Disney), complété par des règles de timing/easing, une hiérarchie visuelle stricte, une gestion cognitive de l'attention et une cohérence de production (audio, format, produit). Un agent IA doit maîtriser ces règles comme des contraintes par défaut, pas comme des options.

## 1. Les 12 principes fondamentaux de l'animation

Ces principes, formalisés par les studios Disney, restent la base de tout motion design professionnel .

| Principe | Définition | Application motion design |
| --- | --- | --- |
| Squash & Stretch | Déformation élastique des objets sous l'effet de la force/gravité | Le volume total reste constant ; les shape layers se déforment mieux que les precomps |
| Anticipation | Préparation avant l'action principale | 2-4 frames de mouvement inverse avant la révélation |
| Staging | Concentration de l'attention sur l'élément essentiel | Un seul point focal par plan ; profondeur de champ et vignettes guident le regard |
| Straight Ahead / Pose to Pose | Deux méthodes de création | Pose-to-pose pour le graphique (keyframes) ; straight-ahead pour le frame-by-frame |
| Follow Through & Overlapping | Les éléments secondaires continuent après l'arrêt du principal | 4-8 frames de délai ; valueAtTime() pour créer l'overlap |
| Slow In / Slow Out | Accélération/décélération aux extrémités | Interdiction de linéaire ; courbes de Bézier par défaut |
| Arc | Trajectoires courbes | Activer l'édition du motion path ; auto-orient |
| Secondary Action | Actions complémentaires qui enrichissent | Particules, ombres, parallaxe ; ne doit pas concurrencer l'action principale |
| Timing | Vitesse et rythme | Détermine le poids, l'humeur, la personnalité |
| Exaggeration | Amplification au-delà du réel | Overshoot 120-150% ; rend l'action plus lisible et mémorable |
| Solid Drawing | Cohérence spatiale et volumétrique | 3D layers, parallaxe, direction de lumière cohérente |
| Appeal | Charisme et attractivité | Interpolation fluide, étalonnage unifié, design agréable |

Règle de préservation du volume : dans Squash & Stretch, la forme peut s'étirer ou s'aplatir, mais le volume total doit rester constant — un objet ne gagne ni ne perd de masse .

## 2. Timing et easing : les règles chiffrées

Le timing est plus important que le mouvement lui-même. Un mouvement mal timé échoue même s'il est techniquement correct.

### Durées de référence

| Élément | Durée | Easing |
| --- | --- | --- |
| Révélation de texte | 15-25 frames | Ease out |
| Animation de logo | 30-60 frames | Courbe personnalisée |
| Transition | 10-20 frames | Ease in-out |
| Lower third entrée | 12-18 frames | Ease out |
| Lower third sortie | 8-12 frames | Ease in |
| Lower third maintien | 4-5 secondes | — |

### Règles de perception

- Moins de 2 frames : le changement n'est pas perceptible
- 0.3s (9 frames) : minimum pour une lecture confortable
- 0.5s (15 frames) : optimal pour les micro-interactions UI
- 8-12s : durée maximale d'attention sans changement

### Types d'interpolation

| Type | Effet | Usage |
| --- | --- | --- |
| Linear | Vitesse constante, changement brusque | Rotation mécanique uniquement |
| Bezier | Contrôle manuel des poignées | Contrôle précis |
| Auto Bezier | Fluide automatique | Défaut recommandé |
| Hold | Saut sans interpolation | Style, changement d'état |

Règle d'or : les keyframes linéaires rendent le mouvement mécanique et rigide. L'agent IA doit utiliser Bézier/Auto Bezier par défaut et personnaliser dans le Graph Editor.

## 3. Hiérarchie visuelle et charge cognitive

### Principe fondamental

Chaque instant doit avoir un seul point focal clair. Le spectateur ne doit jamais avoir à deviner où regarder .

### Règles de classification des éléments

Un système de classification à 5 dimensions détermine l'intensité et le type de mouvement :

| Dimension | Valeurs | Contrôle |
| --- | --- | --- |
| Type | texte, bouton, image, icône, forme, groupe | Vocabulaire de mouvement de base |
| Rôle | headline, body, CTA, produit, badge, navigation, décoration | Fonction de l'élément |
| Importance | primaire, secondaire, tertiaire | Intensité/distinction du mouvement |
| Comportement | entrée, sortie, emphase, transition, ambiant | Job du mouvement |
| Contexte | hero, carte, liste répétée, fond, premier plan | Séquence, groupement, logique spatiale |

### Deux règles de gouvernance

Importance → distinction : plus l'élément est important, plus son mouvement peut être expressif. Un headline/CTA mérite un timing expressif ; un badge tertiaire reste discret .

Densité d'information → simplicité : plus un élément porte d'information, plus son mouvement doit être simple .

### Règles par type d'élément

Texte :

- 1-4 mots : expressif autorisé (machine à écrire, slide up, scale pop)
- 5-15 mots : modéré (fade + rise 8px)
- Paragraphe : minimal (fade in uniquement)
- Boutons : pop discret pour CTA primaire ; fade/scale in pour disponibilité ; check draw + couleur + pop subtil pour succès .
- Images/produit : le produit tolère plus de mouvement spatial que le texte — c'est un objet à observer, pas du texte à lire .
- Décorations : ambiant uniquement (float, drift, slow-rotate, parallaxe). Jamais concurrentes du sujet principal .

### Hiérarchie d'intensité

```text
Fond = très lent · Décorations = lent · Produit = moyen · Headline & CTA = intentionnel/focalisé
```

## 4. Arc narratif publicitaire

Toute publicité efficace suit une structure émotionnelle :

| Phase | Temps | Tâche |
| --- | --- | --- |
| Hook | 0-5s | Attirer immédiatement l'attention |
| Build | 5-30s | Établir le contexte, susciter l'intérêt |
| Peak | 30-70s | Délivrer le message principal avec impact maximal |
| Resolve | 70-90s | Conclusion satisfaisante + CTA |

Règle critique : les premières secondes déterminent si le spectateur reste. Un intro trop animé retarde le hook et augmente le swipe-away précoce .

## 5. Animation de formes (Shape Layers)

### Path Operations essentielles

| Opération | Fonction | Usage |
| --- | --- | --- |
| Trim Paths | Animer Start/End/Offset | Effet d'écriture, tracé de lignes |
| Repeater | Créer des copies de la forme | Motifs, foules, géométries répétées |
| Offset Paths | Étendre/contracter le chemin | Expansion/contraction de contours |
| Wiggle Paths | Déformation automatique | Organique, main libre |
| Wiggle Transform | Randomiser position/ancre/scale/rotation | Randomisation de formes répétées |
| Zig Zag | Ajouter des ondulations | Lignes dynamiques |
| Pucker & Bloat | Contracter/expandre | Déformation organique |

### Règles d'ordre

- Les nouveaux paths s'ajoutent sous les paths existants
- Les nouvelles path operations s'ajoutent sous les existantes
- Repeater est toujours ajouté à la fin du groupe

### Shape Layers vs Pre-comps

Pour le Squash & Stretch, les shape layers se déforment plus naturellement que les pre-comps. L'agent IA doit préférer les shape layers pour les déformations organiques.

## 6. Animation de texte (Motion Typography)

### Processus de création

- Text → Particle → Appearance → Transition → Timing → Refinement
- Text : message central
- Particle : comportement énergétique
- Appearance : couleur, taille, graisse
- Transition : rythme de révélation
- Timing : organisation de la perception
- Refinement : ajustement final

### Techniques de révélation

- Snap edits : saut de position au milieu d'une animation de scale pour créer un pic d'attention .
- Outline reveals : séparer le texte en fill + stroke ; animer le stroke puis transitionner l'opacité de 30% à 100% .
- Type repetitions : lignes de texte qui glissent vers le haut derrière des masques, une ligne à la fois, opacité 0→100 avec Interactive ease .
- Drifts subtils : 2-5% de changement de scale ou position pour maintenir le mouvement sans dead frames .

### Track Matte et typographie

L'utilisation de lettres comme Matte doit considérer :

- Forme : les caractères Bold avec Counter Space large sont plus lisibles
- Scale : un Matte trop petit perd les détails
- Position : affecte la hiérarchie visuelle et le flux du regard
- Les formes géométriques (rectangles, cercles) donnent des résultats simples et contrôlables ; les formes organiques sont plus naturelles mais demandent un contrôle plus fin .

## 7. Design audio (couche obligatoire)

Le motion design professionnel utilise un audio en couches :

| Couche | Contenu |
| --- | --- |
| Voix off | Piste maître ; le montage s'aligne sur la voix |
| Musique | Électronique corporate / uplifting tech |
| SFX | Whoosh, pop, clics UI, logo reveal |
| Ambiance | Son environnemental (optionnel) |

Règles de mixage :

- Ducking : musique baissée de -6 dB sous la voix off
- Voix compressée + EQ, réverbération courte
- Normalisation : -14 LUFS (réseaux) / -23 LUFS (TV)

## 8. Anti-patterns (interdictions pour l'agent IA)

| Anti-pattern | Explication |
| --- | --- |
| Random easing | Chaque animation doit avoir un timing intentionnel |
| Over-animation | Tout n'a pas besoin de rebondir |
| Unclear hierarchy | Le spectateur ne doit pas deviner où regarder |
| Mismatched audio | Le son doit renforcer le visuel |
| No breathing room | Les scènes ont besoin d'espace pour atterrir |
| Inconsistent style | Le langage visuel doit être cohérent |
| Ignoring story arc | Même les vidéos abstraites ont besoin de flux |
| Motion competing with message | Le mouvement ne doit jamais concurrencer le sujet principal |
| Overloaded intro | Un intro trop animé retarde le hook |

### Erreurs de timing spécifiques

- Placer du motion graphics sur des segments de confiance (contact visuel avec la caméra) brise la connexion
- Sur mobile, les bursts de mouvement occupent une part disproportionnée du cadre
- Demander au spectateur de traiter formes mouvantes + couleurs changeantes + texte animé simultanément crée une charge cognitive excessive

## 9. Check-list de production (auto-vérification)

Avant chaque sortie, l'agent IA doit vérifier :

- [ ] Les keyframes utilisent Bézier/Ease plutôt que Linear ?
- [ ] Squash & Stretch appliqué aux objets organiques (volume constant) ?
- [ ] Anticipation avant les actions clés ?
- [ ] Follow Through/Overlapping présent (4-8 frames) ?
- [ ] Timing respecte les durées de référence ?
- [ ] Un seul point focal par plan ?
- [ ] Hiérarchie d'intensité respectée (fond < déco < produit < headline/CTA) ?
- [ ] Arc narratif complet (Hook → Build → Peak → Resolve) ?
- [ ] Audio en couches (VO + musique + SFX) ?
- [ ] Musique duckée sous la voix off (-6 dB) ?
- [ ] Format adapté (9:16 / 16:9 / 1:1) ?
- [ ] Version Clean sans texte disponible ?
- [ ] Aucun mouvement ne concurrence le sujet principal ?
- [ ] Pas d'intro surchargée qui retarde le hook ?

## 10. Règles de préservation produit (rappel)

Pour toute publicité produit, l'agent IA doit appliquer :

- Le produit original doit rester reconnaissable. Préserver sa forme, sa marque, son logo, son emballage, ses couleurs et les détails essentiels. Les effets agissent autour du produit, jamais sur son identité.
- Commandes de verrouillage : /ProductIdentityLock + /LabelTextExact + /NoDeformation + /NoDuplication + /NoBlur + /NoWatermark.

Résumé en une phrase : L'agent IA doit maîtriser les 12 principes + timing/easing comme règles de base, appliquer la hiérarchie visuelle à 5 dimensions pour choisir le mouvement de chaque élément, respecter l'arc narratif publicitaire et la charge cognitive, et garantir la cohérence audio/format/produit via une check-list systématique.

## 11. Anatomie d'un prompt vidéo efficace (structure universelle)

Les documentation officielles de Google (Veo/Gemini) et Microsoft (génération vidéo) convergent vers une structure en 5 blocs pour tout prompt vidéo.

### Structure recommandée

| Bloc | Contenu | Exemple |
| --- | --- | --- |
| Cadrage | Type de plan + angle | « Low-angle close-up shot » |
| Sujet | Description ancrée avec détails distinctifs | « a man with a somber expression » |
| Action | Mouvement décrit en rythmes (petites étapes, pauses) | « pedals three times, brakes, stops at the crosswalk » |
| Lumière & palette | Direction + ancres de couleur | « dimly lit, melancholic mood, teal and rust » |
| Style | Esthétique précoce | « 90s documentary style » |

### Règles critiques

- Un prompt = une scène : ne jamais enchaîner « A puis B puis C » dans un clip court ; générer chaque partie séparément.
- Pas de guillemets : utiliser : après l'action du locuteur pour éviter que le texte soit rendu à l'image.
- Cohérence de personnage : copier-coller la description complète et inchangée dans chaque prompt ; ne modifier que l'action ou le décor.
- Même seed : utiliser le même paramètre seed sur tous les clips d'une campagne pour garantir la cohérence visuelle et vocale.
- Clips courts : deux clips de 4 s assemblés donnent de meilleurs résultats qu'un seul clip de 8 s.

### Prompts faibles vs puissants

| Faible | Puissant |
| --- | --- |
| « Une belle rue la nuit » | « Asphalte humide, passage zébré, néons se reflétant dans les flaques » |
| « La personne se déplace rapidement » | « Le cycliste pédale trois fois, freine et s'arrête au passage piéton » |
| « Apparence cinématographique » | « Objectif anamorphique 2.0x, DOF peu profond, lumière volumétrique » |

## 12. Composition caméra : vocabulaire universel

Le vocabulaire caméra est un savoir indispensable pour qu'un agent IA puisse diriger un plan plutôt que le subir.

### Types de plans

| Plan | Fonction |
| --- | --- |
| Wide / Establishing shot | Situe le sujet dans son environnement, contexte initial |
| Close-up | Isole le sujet, crée l'intimité |
| Over-the-shoulder | Cadre depuis derrière un personnage, courant en dialogue |
| Aerial / Drone | Haute altitude, mouvement fluide, échelle |
| Handheld / Shaky cam | Mouvement instable, réalisme, immédiateté |

### Mouvements caméra

| Mouvement | Effet |
| --- | --- |
| Truck (left/right) | Déplacement horizontal parallèle au sujet |
| Dolly zoom (Vertigo) | Zoom + travelling inverse : vertige, tension |
| Rack focus | Passage net/flou entre deux plans de profondeur |
| Dutch angle | Horizon incliné : déséquilibre, dynamisme |
| Telephoto lens | Compresse la perspective, isole le sujet |

### Effets de lentille

- Lens flare : éclat lumineux lorsqu'une source frappe l'objectif
- Fisheye : distorsion extrême, panoramique convexe
- Anamorphic : flare horizontal, rendu cinéma

## 13. Typographie cinétique : techniques avancées (sans primitives CSS)

Ces techniques, documentées dans des composants de motion design professionnels, n'ont aucun équivalent en CSS standard et nécessitent des calculs déterministes.

| Technique | Principe | Effet |
| --- | --- | --- |
| Kinetic Warp | Grille de déformation (mesh) qui plie le mot par à-coups, un axe par keyframe | Le texte ne bouge pas ; c'est la grille qui déforme |
| Lens Zoom | Coupe dure déguisée en punch-in : distorsion barrel, zoom blur, split chromatique | Transition perçue comme un zoom optique |
| Gooey Morph | Barres qui volent, atterrissent, puis fondent en mot : blur alpha + seuil | Fusion organique des formes |
| Perspective Squeeze | Deux lignes de texte échangent leur hauteur, corner-pin projectif | Boucle de 225 frames |
| Extrude Pop | Mot plat qui surgit en 3D le long d'un vecteur d'extrusion | Volume sans caméra |
| Chromatic Wave | Onde qui traverse le texte ; les lettres ondulent et se séparent en franges RGB | Trois profondeurs de déplacement, une par canal |
| Stretch In | Lettres arrivant de hors-cadre avec étirement horizontal, retard de vertex | Les bords d'attaque arrivent avant, les bords de fuite rattrapent |

Règle clé : ces techniques opèrent sur les contours réels des glyphes (parsés via opentype.js), pas sur des boîtes englobantes. L'agent IA doit comprendre que la déformation typographique de qualité se fait au niveau du vertex, pas du calque.

## 14. Animation audio-réactive (synchronisation au beat)

L'animation audio-réactive est une compétence universelle du motion design moderne : elle consiste à lier les paramètres d'animation à l'amplitude sonore pour que le visuel « danse » avec la musique.

### Principe technique

- Extraire l'amplitude : convertir l'audio en données exploitables (curseur audio, expression).
- Lier les paramètres : échelle, rotation, position, opacité, paramètres d'effet → amplitude.
- Ajuster les valeurs : éviter que l'élément « gonfle » trop ou pas assez.

### Applications concrètes

| Élément | Paramètre lié | Effet |
| --- | --- | --- |
| Texte | Scale | Pulse au rythme du beat |
| Forme étoile | Nombre de points + décalage | Mandala techno qui se transforme |
| Ondes radio | Fréquence + expansion | Cercles qui apparaissent à chaque beat |
| Calque | Opacité | Fondu subtil sur les temps forts |

Règle d'or : l'interaction doit être ni trop forte, ni trop discrète — « juste bien fondu ».

## 15. Cohérence multi-plans : stratégies de production

La cohérence entre plusieurs clips d'une même campagne est un savoir critique souvent négligé.

### Stratégies universelles

| Stratégie | Implémentation |
| --- | --- |
| Description de personnage copiée-collée | La même description complète, inchangée, dans chaque prompt |
| Même seed | Paramètre seed identique sur tous les clips |
| Nom + style de voix | Donner un nom au personnage et spécifier son timbre, accent, débit |
| Scene generator | Demander à l'IA de générer plusieurs prompts de scène à partir de la fiche personnage |
| Clips courts assemblés | Deux clips de 4 s plutôt qu'un de 8 s |
| Ne pas redécrire l'image source | Redécrire le personnage/décor déjà visible confond le modèle et dégrade le résultat |

### Règle de préservation du volume (rappel)

Le principe de Squash & Stretch impose que le volume total reste constant. Une balle qui s'étire en vitesse doit s'aplatir à l'impact, mais ne jamais gagner ni perdre de masse. C'est la base de la crédibilité physique de tout objet animé.

## 16. Check-list complète (fusion des deux guides)

Avant chaque sortie, l'agent IA doit vérifier :

### Animation & timing

- [ ] Keyframes en Bézier/Ease (jamais Linear) ?
- [ ] Squash & Stretch avec volume constant ?
- [ ] Anticipation avant les actions clés ?
- [ ] Follow Through/Overlapping (4-8 frames) ?
- [ ] Arc sur les trajectoires organiques ?
- [ ] Timing respecte les durées de référence (0.3s / 0.5s / 8-12s) ?

### Hiérarchie & narration

- [ ] Un seul point focal par plan ?
- [ ] Intensité : fond < déco < produit < headline/CTA ?
- [ ] Arc narratif complet (Hook → Build → Peak → Resolve) ?
- [ ] Pas d'intro surchargée qui retarde le hook ?

### Prompt & cohérence

- [ ] Un prompt = une scène (pas d'enchaînement A→B→C) ?
- [ ] Pas de guillemets (utiliser :) ?
- [ ] Description de personnage copiée-collée à l'identique ?
- [ ] Même seed sur tous les clips ?
- [ ] Ne pas redécrire l'image source ?

### Audio & format

- [ ] Audio en couches (VO + musique + SFX) ?
- [ ] Musique duckée sous la VO (-6 dB) ?
- [ ] Format adapté (9:16 / 16:9 / 1:1) ?
- [ ] Version Clean sans texte disponible ?

### Produit

- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette) ?
- [ ] Effets autour du produit, jamais sur son identité ?
- [ ] Aucune invention de texte sur le packaging ?

Résumé : Les savoirs universels complémentaires sont la structure de prompt en 5 blocs (cadrage, sujet, action en rythmes, lumière, style), le vocabulaire caméra (plans, mouvements, lentilles), les techniques typographiques vertex-level (warp, gooey, extrude, chromatic), l'animation audio-réactive (lier les paramètres à l'amplitude), et les stratégies de cohérence multi-plans (seed identique, description copiée-collée, clips courts assemblés).

---

> d'autres?

*13 pages Web trouvées.*

Oui. Au-delà des principes, du timing et de la structure de prompt déjà couverts, il reste quatre familles de savoirs universels qui manquent encore à ton guide : la physique implicite de l'animation (poids, masse, inertie), la gestion des frames et de la durée, les règles de spacing (distribution des valeurs entre keyframes), et les techniques de shape layers avancées (path operations non destructives).

## 17. Physique implicite : poids, masse et inertie

Le timing seul ne suffit pas à rendre un objet crédible. La masse se communique par la durée d'accélération et de décélération, pas par la forme .

### Règles de poids

| Objet | Comportement | Durée d'accélération |
| --- | --- | --- |
| Léger (ballon, plume) | Accélère vite, s'arrête vite | Courte |
| Lourd (boulet de canon, enclume) | Accélère lentement, garde son élan | Longue |
| Très lourd (géant, monument) | Mouvements lents, changements de direction difficiles | Très longue |

Principe fondamental : deux objets identiques en taille et forme peuvent paraître de poids totalement différent uniquement par le timing . Un boulet de canon bien rendu mais animé comme un ballon de plage ne ressemblera jamais à un boulet de canon .

### Inertie et Follow Through

L'inertie est la résistance au changement de mouvement. Dans l'animation, elle se manifeste par le Follow Through : les éléments secondaires (cheveux, cape, parachute) continuent de bouger après l'arrêt du corps principal . Il faut consacrer quelques images à ces éléments secondaires pour faire ressortir la gravité et le mouvement .

### Compression et étirement : la règle du volume constant

Le principe le plus important des 12 est Squash & Stretch : un objet qui rebondit s'étire en vitesse et s'aplatit à l'impact . Règle absolue : le volume total doit rester constant — l'objet ne gagne ni ne perd de masse . Cette contrainte est ce qui rend l'exagération crédible plutôt que grotesque.

## 18. Gestion des frames et de la durée

Le motion design se juge en frames, pas en secondes . Un agent IA doit convertir mentalement les durées en frames selon le framerate de production.

### Correspondances frames/secondes

| Moment | Frames (à 30 fps) | Notes |
| --- | --- | --- |
| Mouvement standard à travers le cadre | 12–18 | — |
| Mouvement lourd / premium | 20–30 | Le poids vient de la durée + ease |
| Stabilisation après overshoot | 6–12 | — |
| Hold pour lire un texte | ~ mots ÷ 3 × 30, minimum 24 | Lecture ~3 mots/seconde |

Règle critique : à 24 ou 25 fps, garder les mêmes secondes et scaler les frames. À 60 fps, doubler les frames (un mouvement de 12 frames à 30 devient 24 frames à 60). Se tromper ici est la raison la plus commune pour laquelle une pièce semble deux fois plus rapide que la référence .

### Formule de durée selon la distance

```text
frames ≈ 6 + 16 × (distance ÷ largeur du cadre)
```

Un mouvement de 200 px dans un cadre de 1920 px = ~8 frames. La moitié du cadre = ~14 frames. Bord à bord = ~22 frames . Ensuite, ajuster selon le poids, pas selon le goût.

## 19. Spacing : la distribution des valeurs entre keyframes

Le Timing détermine la durée totale. Le Spacing détermine comment les valeurs sont distribuées dans chaque frame . C'est le cœur de la qualité perçue d'un mouvement.

### Principe

Deux animations avec la même durée et la même distance peuvent produire des sensations totalement différentes selon le spacing :

- Spacing uniforme (linéaire) : mouvement mécanique, rigide
- Spacing avec ease in/out : mouvement naturel, fluide
- Spacing avec accélération centrale : mouvement puissant, énergique

### Contrôle via le Graph Editor

Le Graph Editor montre la relation Valeur / Temps . La courbe révèle le profil de vitesse :

- Courbe plate au début = Slow In (départ doux)
- Courbe raide au milieu = Accélération (pic de vitesse)
- Courbe plate à la fin = Slow Out (arrivée douce)
- Ajustement des poignées Bézier : tirer la poignée plus longue rend la phase d'accélération/décélération plus prononcée. Une courbe raide = mouvement rapide ; une courbe plate = mouvement lent .

### Règles d'ease par propriété

| Propriété | Ease recommandé | Raison |
| --- | --- | --- |
| Position | Atterrissage doux (in: 85) | Le mouvement doit se poser |
| Scale | Atterrissage doux | Même logique |
| Opacity | Jamais d'ease in/out | Un fade qui ease des deux côtés passe sa vie à moitié visible ; utiliser out: 20 / in: 20 ou linéaire, et plus court que le mouvement (6–10 frames pour un slide de 14) |
| Rotation | Influence égale aux deux bouts | Sauf pour un slam |

### Diagnostic des problèmes par le spacing

| Symptôme | Problème réel | Correction |
| --- | --- | --- |
| « Flottant », « mou » | Atterrissage trop doux pour la durée | Raccourcir 25–35%, monter l'influence d'atterrissage à 80–90 |
| « Saccadé », « trop rapide » | Pas de décélération, ou moins de 6 frames | Ajouter 3–5 frames, atterrissage 70–80 |
| « Pas premium » | Mouvement court, atterrissage dur, pas de mouvement secondaire | Allonger à 20–30 frames, {out: 60} / {in: 90}, stagger les parties |
| « Plat », « sans énergie » | Pas d'overshoot, pas d'anticipation, pas de changement d'échelle | Ajouter un overshoot de 5–8% et une anticipation de 2–4 frames |

## 20. Shape Layers : path operations non destructives

Les shape layers d'After Effects offrent des path operations qui agissent en temps réel sur les chemins sans modifier le chemin original . C'est le savoir technique indispensable pour l'animation de formes.

### Règles d'insertion (ordre critique)

L'agent IA doit connaître les règles d'ordre pour que les opérations s'appliquent correctement :

- Les nouveaux paths s'ajoutent sous les paths et groupes existants
- Les nouvelles path operations s'ajoutent sous les path operations existantes
- Pour forcer une propriété à la fin du groupe (sous toutes les autres), maintenir Alt/Option lors de la sélection dans le menu « Ajouter »

### Path operations essentielles

| Opération | Fonction | Point clé |
| --- | --- | --- |
| Trim Paths | Animer Start/End/Offset pour couper le chemin | Effet d'écriture, tracé de lignes |
| Repeater | Créer des copies de la forme avec transformation | Motifs, foules, géométries répétées |
| Wiggle Paths | Déformation automatique du chemin en pics et creux | Animate automatiquement, sans keyframes |
| Wiggle Transform | Randomiser position/ancre/scale/rotation | Particulièrement utile après Repeater pour randomiser chaque copie indépendamment |

### Règle d'or : Wiggle Transform + Repeater

L'ordre est critique :

- Wiggle Transform AVANT Repeater (au-dessus) : toutes les copies se transforment de la même façon
- Repeater AVANT Wiggle Transform (en dessous) : chaque copie se transforme indépendamment
- Pour randomiser des formes répétées, il faut donc que Repeater soit au-dessus de Wiggle Transform, et que Correlation soit à 0% .

### Trim Paths : le piège du chemin composite

Si Trim Paths est placé sous plusieurs paths dans un groupe, on peut soit trimmer les paths simultanément, soit les traiter comme un chemin composite et les trimmer séparément . Ce choix change radicalement le résultat visuel.

Résumé : Les savoirs complémentaires sont la physique implicite (masse = durée d'accélération, volume constant en Squash & Stretch), la gestion en frames (formule de durée selon distance, conversion selon framerate), le spacing (distribution des valeurs dans le Graph Editor, règles d'ease par propriété, diagnostic par symptôme), et les path operations (ordre d'insertion, Trim Paths, Repeater + Wiggle Transform avec Correlation à 0%).

---

> d'autres

*15 pages Web trouvées.*

Oui. Il reste cinq familles de savoirs universels non couvertes : la psychologie cognitive de l'attention (ce qui capte le regard et pourquoi), le design sonore synchronisé (synchrèse audio-image), la typographie cinétique pour le son coupé (kinetic typography), les règles de conception pour mobile et UI (timing par type d'interaction), et la gestion de la charge cognitive (limites d'éléments simultanés).

## 21. Psychologie cognitive de l'attention en motion design

Le motion design n'est pas seulement esthétique : il exploite des mécanismes cognitifs précis. Un agent IA doit comprendre ce qui capture l'attention et ce qui la maintient.

### Capture vs. maintien de l'attention

Une distinction fondamentale : la vitesse d'une animation détermine la capture initiale de l'attention, mais pas la durée de l'engagement une fois l'attention obtenue .

| Facteur | Effet sur la capture | Effet sur le maintien |
| --- | --- | --- |
| Mouvement accéléré | Capture la plus rapide (changement de vitesse positif = signal fort) | Pas d'effet significatif |
| Mouvement uniforme | Capture moyenne | Pas d'effet significatif |
| Mouvement décéléré | Capture la plus lente (le moins efficace) | Pas d'effet significatif |
| Couleur distincte | Capture rapide | Pas d'effet significatif |
| Élément statique | Capture lente | Comparable aux autres |

Règle pour l'agent IA : utiliser des animations accélérées pour les alertes critiques, notifications, CTA primaires et nouveaux éléments à mettre en avant. Éviter les animations décélérées pour les indices importants : elles sont les moins efficaces pour attirer l'attention .

### Le mouvement comme indice de segmentation

Le mouvement commun (plusieurs éléments qui bougent ensemble) est un indice de regroupement puissant : le système visuel regroupe automatiquement les éléments qui partagent le même mouvement . Cela signifie que si un agent IA anime plusieurs éléments simultanément avec le même mouvement, le spectateur les percevra comme un seul groupe. À l'inverse, des mouvements différenciés créent une hiérarchie visuelle implicite.

### Transitions et schémas cognitifs

Les transitions gauche-vers-droite sont alignées sur le schéma de lecture par défaut : elles créent un sentiment de calme et de progression naturelle. Les transitions zoom-in et bas-vers-haut créent une surprise positive et mettent en avant le contenu clé. Les coupes dures (hard cuts) sont associées à l'ennui et doivent être utilisées avec parcimonie .

Règle pour l'agent IA : pour une navigation standard, utiliser des glissements gauche-droite. Pour un moment clé (révélation, annonce), utiliser un zoom-in ou un bas-vers-haut. Réserver les coupes dures aux changements de scène majeurs.

## 22. Design sonore synchronisé : la synchrèse audio-image

Le son en motion design n'est pas un décor : c'est une couche narrative à part entière. La synchrèse — le phénomène perceptif où un son et une image qui coïncident exactement sont perçus comme une unité — est le mécanisme central .

### Les trois types de son et leur rôle

Une étude sur les publicités motion graphics identifie trois types de sons avec des fonctions distinctes :

| Type de son | Rôle principal | Effet |
| --- | --- | --- |
| Langage verbal (voix off) | Transmission claire de l'information, guidage fonctionnel | Information |
| Musique | Association émotionnelle, construction de la perception de marque | Émotion |
| Effets sonores (SFX) | Synchronisation précise avec le visuel, amplification du réalisme | Immersion |

Règle pour l'agent IA : chaque publicité doit avoir une stratégie sonore dominante — information-centrée (voix off), émotion-centrée (musique), ou réalisme-centrée (SFX). Ne pas mélanger les trois à égalité.

### Synchronisation motion-to-sound

La synchronisation précise entre le mouvement visuel et le son est critique pour la crédibilité et l'immersion . Les recherches sur MoSound montrent que les concepteurs doivent :

- Identifier les opportunités : quels événements visuels méritent un son ?
- Décider du caractère : quel type de son correspond au contenu visuel ?
- Synchroniser le timing : aligner le son exactement sur l'événement visuel
- Aligner les propriétés sonores : volume, panning stéréo, pitch → vitesse, position, direction du mouvement

Mapping motion-to-sound :

- Vélocité croissante → volume croissant (le son devient plus fort quand l'objet accélère)
- Position X → panning stéréo (le son se déplace de gauche à droite avec l'objet)
- Impact/choc → son transitoire court et sec
- Mouvement fluide → son continu et lisse

### Règles de mixage universelles

- Ducking : musique baissée de -6 dB sous la voix off
- Voix : compressée + EQ, réverbération courte
- Normalisation : -14 LUFS (réseaux sociaux) / -23 LUFS (TV)
- SFX : synchronisés à la frame près avec les événements visuels

## 23. Typographie cinétique pour le son coupé (sound-off design)

Une grande partie du public regarde les publicités sans le son. Le design doit fonctionner même en silence .

### Principes du sound-off design

| Règle | Explication |
| --- | --- |
| Brûler les sous-titres | Les sous-titres automatiques des plateformes sont incohérents et souvent mal stylisés. Intégrer la typographie comme partie du design |
| Laisser le type porter le ton | La graisse, l'échelle, le timing et le rythme peuvent faire le travail d'une voix off |
| Première frame = pensée complète | Si quelqu'un ne voit que la première image, il doit comprendre le message |
| Le mouvement comme ponctuation | Une pause, une révélation accélérée ou une coupe dure crée l'emphase comme un beat parlé |

### Timing du texte à l'écran

Recherche TikTok : 5 à 10 mots par seconde est le sweet spot pour l'introduction de texte, avec un lift de conscience de 2,1x par rapport à d'autres timings .

Règle pour l'agent IA : ne jamais faire défiler le texte plus vite que 10 mots/seconde. Pour un texte de 20 mots, prévoir au moins 2 secondes d'affichage.

### Erreurs qui rendent le motion design « cheap »

| Erreur | Correction |
| --- | --- |
| Tout bouge en même temps | Concevoir le mouvement comme une hiérarchie : la plupart des éléments restent immobiles pendant que celui qui compte bouge |
| Le texte bouge plus vite qu'on ne peut le lire | Respecter 5-10 mots/seconde |
| Le mouvement semble mécanique | Ajuster l'easing (accélération/décélération) pour un mouvement naturel |
| La boucle redémarre avec un saut | Faire correspondre la position et le mouvement des éléments entre la fin et le début |

## 24. Conception pour mobile et UI : timing par type d'interaction

Le timing en UI n'est pas arbitraire : il communique ce qui s'est passé et qui en est la cause .

### Durées par type d'interaction

| Type d'interaction | Durée | Signification |
| --- | --- | --- |
| Manipulation directe (l'utilisateur a causé le changement) | 100-150 ms | « C'est moi qui ai fait ça » |
| Transition d'état (quelque chose a changé) | 200-350 ms | « Quelque chose s'est passé » |
| Changement de contexte (page, niveau significatif) | 400-600 ms | « Je suis dans un nouvel espace » |

### Easing par type de mouvement

| Mouvement | Easing | Raison |
| --- | --- | --- |
| Entrée | Ease-out (départ rapide, atterrissage doux) | L'élément arrive et se pose |
| Sortie | Ease-in (départ doux, départ rapide) | L'élément s'en va |
| Changement d'état | Ease-in-out | Transition symétrique |
| Barre de progression | Linéaire | La seule exception : le mouvement doit être constant |

### Adaptation des 12 principes à l'UI

| Principe | Application UI |
| --- | --- |
| Squash & Stretch | scale: 0.97 au tap, scale: 1.0 au relâchement |
| Anticipation | Une carte qui va disparaître fait un nudge de 4px dans la direction opposée avant de partir |
| Staging | Diminuer ou flouter les éléments environnants quand un modal s'ouvre. Ne jamais animer deux choses concurrentes simultanément |
| Follow Through | Les enfants d'un panneau arrivent 50-80 ms après le panneau lui-même |
| Exaggeration | Overshoot de 5-10% avant de se stabiliser. L'exagération lourde crée des interfaces cartoon |
| Appeal | Si retirer une animation rend l'interface plus difficile à comprendre, elle appartient au design. Si la retirer ne change rien, la supprimer |

## 25. Charge cognitive et limites de production

Le cerveau humain a des limites strictes de traitement simultané. Un agent IA doit les respecter pour éviter la surcharge.

### Limite d'éléments simultanés

Limite dure : 6 éléments activement visibles . Au-delà, le spectateur ne peut pas tout suivre. Si plus d'éléments sont nécessaires :

- Diminuer les anciens éléments à opacité 0.3
- Retirer les éléments qui ont servi leur purpose
- Diviser en deux scènes

### Règles de layout spatial

Pour un cadre 16:9 standard (14.2 × 8.0 unités) :

| Zone | Coordonnées | Usage |
| --- | --- | --- |
| Zone titre | y ∈ [2.5, 3.5] | Titre, headline |
| Contenu principal | y ∈ [-2.5, 2.5], x ∈ [-6.0, 6.0] | Contenu |
| Marge de sécurité | buff ≥ 0.5 | Éviter les bords |

### Courbe de tempo

Un bon motion design suit une courbe de tempo :

| Scène | Tempo | Contenu |
| --- | --- | --- |
| 1 | Lent | Introduction, mise en place |
| 2 | Moyen-rapide | Contenu principal, beaucoup d'animation |
| 3 | Rapide | Montage d'applications/résultats |
| 4 | Lent | Conclusion, takeaway clé |

### Règles anti-répétition

Ne pas utiliser le même type d'animation sur deux scènes consécutives. Si la scène 3 utilise Write pour tout, la scène 4 doit utiliser FadeIn ou Create. Alterner les couleurs d'emphase, les layouts (centre, gauche-droite, grille) et le rythme .

### Transition quality

Entre les scènes :

- Sortie propre : FadeOut de tous les éléments en 0.5 s
- Pause brève : wait(0.3) après le fadeout, avant la première animation de la scène suivante
- Jamais de coupe dure : toujours animer la transition

Résumé : Les savoirs complémentaires sont la psychologie de l'attention (accélération = capture rapide, décélération = capture lente ; mouvement commun = regroupement automatique ; gauche-droite = calme, zoom = surprise), la synchrèse audio-image (trois types de son avec rôles distincts ; mapping vélocité→volume, position→panning), le sound-off design (5-10 mots/seconde, première frame = pensée complète, mouvement comme ponctuation), le timing UI par type d'interaction (100-150 ms manipulation directe, 200-350 ms transition, 400-600 ms changement de contexte), et la charge cognitive (limite de 6 éléments simultanés, courbe de tempo lent→rapide→lent, anti-répétition des animations).

## 11. Anatomie d'un prompt vidéo efficace (structure universelle)

Les documentation officielles de Google (Veo/Gemini) et Microsoft (génération vidéo) convergent vers une structure en 5 blocs pour tout prompt vidéo.

### Structure recommandée

| Bloc | Contenu | Exemple |
| --- | --- | --- |
| Cadrage | Type de plan + angle | « Low-angle close-up shot » |
| Sujet | Description ancrée avec détails distinctifs | « a man with a somber expression » |
| Action | Mouvement décrit en rythmes (petites étapes, pauses) | « pedals three times, brakes, stops at the crosswalk » |
| Lumière & palette | Direction + ancres de couleur | « dimly lit, melancholic mood, teal and rust » |
| Style | Esthétique précoce | « 90s documentary style » |

### Règles critiques

- Un prompt = une scène : ne jamais enchaîner « A puis B puis C » dans un clip court ; générer chaque partie séparément.
- Pas de guillemets : utiliser : après l'action du locuteur pour éviter que le texte soit rendu à l'image.
- Cohérence de personnage : copier-coller la description complète et inchangée dans chaque prompt ; ne modifier que l'action ou le décor.
- Même seed : utiliser le même paramètre seed sur tous les clips d'une campagne pour garantir la cohérence visuelle et vocale.
- Clips courts : deux clips de 4 s assemblés donnent de meilleurs résultats qu'un seul clip de 8 s.

### Prompts faibles vs puissants

| Faible | Puissant |
| --- | --- |
| « Une belle rue la nuit » | « Asphalte humide, passage zébré, néons se reflétant dans les flaques » |
| « La personne se déplace rapidement » | « Le cycliste pédale trois fois, freine et s'arrête au passage piéton » |
| « Apparence cinématographique » | « Objectif anamorphique 2.0x, DOF peu profond, lumière volumétrique » |

## 12. Composition caméra : vocabulaire universel

Le vocabulaire caméra est un savoir indispensable pour qu'un agent IA puisse diriger un plan plutôt que le subir.

### Types de plans

| Plan | Fonction |
| --- | --- |
| Wide / Establishing shot | Situe le sujet dans son environnement, contexte initial |
| Close-up | Isole le sujet, crée l'intimité |
| Over-the-shoulder | Cadre depuis derrière un personnage, courant en dialogue |
| Aerial / Drone | Haute altitude, mouvement fluide, échelle |
| Handheld / Shaky cam | Mouvement instable, réalisme, immédiateté |

### Mouvements caméra

| Mouvement | Effet |
| --- | --- |
| Truck (left/right) | Déplacement horizontal parallèle au sujet |
| Dolly zoom (Vertigo) | Zoom + travelling inverse : vertige, tension |
| Rack focus | Passage net/flou entre deux plans de profondeur |
| Dutch angle | Horizon incliné : déséquilibre, dynamisme |
| Telephoto lens | Compresse la perspective, isole le sujet |

### Effets de lentille

- Lens flare : éclat lumineux lorsqu'une source frappe l'objectif
- Fisheye : distorsion extrême, panoramique convexe
- Anamorphic : flare horizontal, rendu cinéma

## 13. Typographie cinétique : techniques avancées (sans primitives CSS)

Ces techniques, documentées dans des composants de motion design professionnels, n'ont aucun équivalent en CSS standard et nécessitent des calculs déterministes.

| Technique | Principe | Effet |
| --- | --- | --- |
| Kinetic Warp | Grille de déformation (mesh) qui plie le mot par à-coups, un axe par keyframe | Le texte ne bouge pas ; c'est la grille qui déforme |
| Lens Zoom | Coupe dure déguisée en punch-in : distorsion barrel, zoom blur, split chromatique | Transition perçue comme un zoom optique |
| Gooey Morph | Barres qui volent, atterrissent, puis fondent en mot : blur alpha + seuil | Fusion organique des formes |
| Perspective Squeeze | Deux lignes de texte échangent leur hauteur, corner-pin projectif | Boucle de 225 frames |
| Extrude Pop | Mot plat qui surgit en 3D le long d'un vecteur d'extrusion | Volume sans caméra |
| Chromatic Wave | Onde qui traverse le texte ; les lettres ondulent et se séparent en franges RGB | Trois profondeurs de déplacement, une par canal |
| Stretch In | Lettres arrivant de hors-cadre avec étirement horizontal, retard de vertex | Les bords d'attaque arrivent avant, les bords de fuite rattrapent |

Règle clé : ces techniques opèrent sur les contours réels des glyphes (parsés via opentype.js), pas sur des boîtes englobantes. L'agent IA doit comprendre que la déformation typographique de qualité se fait au niveau du vertex, pas du calque.

## 14. Animation audio-réactive (synchronisation au beat)

L'animation audio-réactive est une compétence universelle du motion design moderne : elle consiste à lier les paramètres d'animation à l'amplitude sonore pour que le visuel « danse » avec la musique.

### Principe technique

- Extraire l'amplitude : convertir l'audio en données exploitables (curseur audio, expression).
- Lier les paramètres : échelle, rotation, position, opacité, paramètres d'effet → amplitude.
- Ajuster les valeurs : éviter que l'élément « gonfle » trop ou pas assez.

### Applications concrètes

| Élément | Paramètre lié | Effet |
| --- | --- | --- |
| Texte | Scale | Pulse au rythme du beat |
| Forme étoile | Nombre de points + décalage | Mandala techno qui se transforme |
| Ondes radio | Fréquence + expansion | Cercles qui apparaissent à chaque beat |
| Calque | Opacité | Fondu subtil sur les temps forts |

Règle d'or : l'interaction doit être ni trop forte, ni trop discrète — « juste bien fondu ».

## 15. Cohérence multi-plans : stratégies de production

La cohérence entre plusieurs clips d'une même campagne est un savoir critique souvent négligé.

### Stratégies universelles

| Stratégie | Implémentation |
| --- | --- |
| Description de personnage copiée-collée | La même description complète, inchangée, dans chaque prompt |
| Même seed | Paramètre seed identique sur tous les clips |
| Nom + style de voix | Donner un nom au personnage et spécifier son timbre, accent, débit |
| Scene generator | Demander à l'IA de générer plusieurs prompts de scène à partir de la fiche personnage |
| Clips courts assemblés | Deux clips de 4 s plutôt qu'un de 8 s |
| Ne pas redécrire l'image source | Redécrire le personnage/décor déjà visible confond le modèle et dégrade le résultat |

### Règle de préservation du volume (rappel)

Le principe de Squash & Stretch impose que le volume total reste constant. Une balle qui s'étire en vitesse doit s'aplatir à l'impact, mais ne jamais gagner ni perdre de masse. C'est la base de la crédibilité physique de tout objet animé.

## 16. Check-list complète (fusion des deux guides)

Avant chaque sortie, l'agent IA doit vérifier :

### Animation & timing

- [ ] Keyframes en Bézier/Ease (jamais Linear) ?
- [ ] Squash & Stretch avec volume constant ?
- [ ] Anticipation avant les actions clés ?
- [ ] Follow Through/Overlapping (4-8 frames) ?
- [ ] Arc sur les trajectoires organiques ?
- [ ] Timing respecte les durées de référence (0.3s / 0.5s / 8-12s) ?

### Hiérarchie & narration

- [ ] Un seul point focal par plan ?
- [ ] Intensité : fond < déco < produit < headline/CTA ?
- [ ] Arc narratif complet (Hook → Build → Peak → Resolve) ?
- [ ] Pas d'intro surchargée qui retarde le hook ?

### Prompt & cohérence

- [ ] Un prompt = une scène (pas d'enchaînement A→B→C) ?
- [ ] Pas de guillemets (utiliser :) ?
- [ ] Description de personnage copiée-collée à l'identique ?
- [ ] Même seed sur tous les clips ?
- [ ] Ne pas redécrire l'image source ?

### Audio & format

- [ ] Audio en couches (VO + musique + SFX) ?
- [ ] Musique duckée sous la VO (-6 dB) ?
- [ ] Format adapté (9:16 / 16:9 / 1:1) ?
- [ ] Version Clean sans texte disponible ?

### Produit

- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette) ?
- [ ] Effets autour du produit, jamais sur son identité ?
- [ ] Aucune invention de texte sur le packaging ?

Résumé : Les savoirs universels complémentaires sont la structure de prompt en 5 blocs (cadrage, sujet, action en rythmes, lumière, style), le vocabulaire caméra (plans, mouvements, lentilles), les techniques typographiques vertex-level (warp, gooey, extrude, chromatic), l'animation audio-réactive (lier les paramètres à l'amplitude), et les stratégies de cohérence multi-plans (seed identique, description copiée-collée, clips courts assemblés).

---

> d'autres?

*13 pages Web trouvées.*

Oui. Au-delà des principes, du timing et de la structure de prompt déjà couverts, il reste quatre familles de savoirs universels qui manquent encore à ton guide : la physique implicite de l'animation (poids, masse, inertie), la gestion des frames et de la durée, les règles de spacing (distribution des valeurs entre keyframes), et les techniques de shape layers avancées (path operations non destructives).

## 17. Physique implicite : poids, masse et inertie

Le timing seul ne suffit pas à rendre un objet crédible. La masse se communique par la durée d'accélération et de décélération, pas par la forme .

### Règles de poids

| Objet | Comportement | Durée d'accélération |
| --- | --- | --- |
| Léger (ballon, plume) | Accélère vite, s'arrête vite | Courte |
| Lourd (boulet de canon, enclume) | Accélère lentement, garde son élan | Longue |
| Très lourd (géant, monument) | Mouvements lents, changements de direction difficiles | Très longue |

Principe fondamental : deux objets identiques en taille et forme peuvent paraître de poids totalement différent uniquement par le timing . Un boulet de canon bien rendu mais animé comme un ballon de plage ne ressemblera jamais à un boulet de canon .

### Inertie et Follow Through

L'inertie est la résistance au changement de mouvement. Dans l'animation, elle se manifeste par le Follow Through : les éléments secondaires (cheveux, cape, parachute) continuent de bouger après l'arrêt du corps principal . Il faut consacrer quelques images à ces éléments secondaires pour faire ressortir la gravité et le mouvement .

### Compression et étirement : la règle du volume constant

Le principe le plus important des 12 est Squash & Stretch : un objet qui rebondit s'étire en vitesse et s'aplatit à l'impact . Règle absolue : le volume total doit rester constant — l'objet ne gagne ni ne perd de masse . Cette contrainte est ce qui rend l'exagération crédible plutôt que grotesque.

## 18. Gestion des frames et de la durée

Le motion design se juge en frames, pas en secondes . Un agent IA doit convertir mentalement les durées en frames selon le framerate de production.

### Correspondances frames/secondes

| Moment | Frames (à 30 fps) | Notes |
| --- | --- | --- |
| Mouvement standard à travers le cadre | 12–18 | — |
| Mouvement lourd / premium | 20–30 | Le poids vient de la durée + ease |
| Stabilisation après overshoot | 6–12 | — |
| Hold pour lire un texte | ~ mots ÷ 3 × 30, minimum 24 | Lecture ~3 mots/seconde |

Règle critique : à 24 ou 25 fps, garder les mêmes secondes et scaler les frames. À 60 fps, doubler les frames (un mouvement de 12 frames à 30 devient 24 frames à 60). Se tromper ici est la raison la plus commune pour laquelle une pièce semble deux fois plus rapide que la référence .

### Formule de durée selon la distance

```text
frames ≈ 6 + 16 × (distance ÷ largeur du cadre)
```

Un mouvement de 200 px dans un cadre de 1920 px = ~8 frames. La moitié du cadre = ~14 frames. Bord à bord = ~22 frames . Ensuite, ajuster selon le poids, pas selon le goût.

## 19. Spacing : la distribution des valeurs entre keyframes

Le Timing détermine la durée totale. Le Spacing détermine comment les valeurs sont distribuées dans chaque frame . C'est le cœur de la qualité perçue d'un mouvement.

### Principe

Deux animations avec la même durée et la même distance peuvent produire des sensations totalement différentes selon le spacing :

- Spacing uniforme (linéaire) : mouvement mécanique, rigide
- Spacing avec ease in/out : mouvement naturel, fluide
- Spacing avec accélération centrale : mouvement puissant, énergique

### Contrôle via le Graph Editor

Le Graph Editor montre la relation Valeur / Temps . La courbe révèle le profil de vitesse :

- Courbe plate au début = Slow In (départ doux)
- Courbe raide au milieu = Accélération (pic de vitesse)
- Courbe plate à la fin = Slow Out (arrivée douce)
- Ajustement des poignées Bézier : tirer la poignée plus longue rend la phase d'accélération/décélération plus prononcée. Une courbe raide = mouvement rapide ; une courbe plate = mouvement lent .

### Règles d'ease par propriété

| Propriété | Ease recommandé | Raison |
| --- | --- | --- |
| Position | Atterrissage doux (in: 85) | Le mouvement doit se poser |
| Scale | Atterrissage doux | Même logique |
| Opacity | Jamais d'ease in/out | Un fade qui ease des deux côtés passe sa vie à moitié visible ; utiliser out: 20 / in: 20 ou linéaire, et plus court que le mouvement (6–10 frames pour un slide de 14) |
| Rotation | Influence égale aux deux bouts | Sauf pour un slam |

### Diagnostic des problèmes par le spacing

| Symptôme | Problème réel | Correction |
| --- | --- | --- |
| « Flottant », « mou » | Atterrissage trop doux pour la durée | Raccourcir 25–35%, monter l'influence d'atterrissage à 80–90 |
| « Saccadé », « trop rapide » | Pas de décélération, ou moins de 6 frames | Ajouter 3–5 frames, atterrissage 70–80 |
| « Pas premium » | Mouvement court, atterrissage dur, pas de mouvement secondaire | Allonger à 20–30 frames, {out: 60} / {in: 90}, stagger les parties |
| « Plat », « sans énergie » | Pas d'overshoot, pas d'anticipation, pas de changement d'échelle | Ajouter un overshoot de 5–8% et une anticipation de 2–4 frames |

## 20. Shape Layers : path operations non destructives

Les shape layers d'After Effects offrent des path operations qui agissent en temps réel sur les chemins sans modifier le chemin original . C'est le savoir technique indispensable pour l'animation de formes.

### Règles d'insertion (ordre critique)

L'agent IA doit connaître les règles d'ordre pour que les opérations s'appliquent correctement :

- Les nouveaux paths s'ajoutent sous les paths et groupes existants
- Les nouvelles path operations s'ajoutent sous les path operations existantes
- Pour forcer une propriété à la fin du groupe (sous toutes les autres), maintenir Alt/Option lors de la sélection dans le menu « Ajouter »

### Path operations essentielles

| Opération | Fonction | Point clé |
| --- | --- | --- |
| Trim Paths | Animer Start/End/Offset pour couper le chemin | Effet d'écriture, tracé de lignes |
| Repeater | Créer des copies de la forme avec transformation | Motifs, foules, géométries répétées |
| Wiggle Paths | Déformation automatique du chemin en pics et creux | Animate automatiquement, sans keyframes |
| Wiggle Transform | Randomiser position/ancre/scale/rotation | Particulièrement utile après Repeater pour randomiser chaque copie indépendamment |

### Règle d'or : Wiggle Transform + Repeater

L'ordre est critique :

- Wiggle Transform AVANT Repeater (au-dessus) : toutes les copies se transforment de la même façon
- Repeater AVANT Wiggle Transform (en dessous) : chaque copie se transforme indépendamment

Pour randomiser des formes répétées, il faut donc que Repeater soit au-dessus de Wiggle Transform, et que Correlation soit à 0% .

### Trim Paths : le piège du chemin composite

Si Trim Paths est placé sous plusieurs paths dans un groupe, on peut soit trimmer les paths simultanément, soit les traiter comme un chemin composite et les trimmer séparément . Ce choix change radicalement le résultat visuel.

Résumé : Les savoirs complémentaires sont la physique implicite (masse = durée d'accélération, volume constant en Squash & Stretch), la gestion en frames (formule de durée selon distance, conversion selon framerate), le spacing (distribution des valeurs dans le Graph Editor, règles d'ease par propriété, diagnostic par symptôme), et les path operations (ordre d'insertion, Trim Paths, Repeater + Wiggle Transform avec Correlation à 0%).

---

> d'autres

*15 pages Web trouvées.*

Oui. Il reste cinq familles de savoirs universels non couvertes : la psychologie cognitive de l'attention (ce qui capte le regard et pourquoi), le design sonore synchronisé (synchrèse audio-image), la typographie cinétique pour le son coupé (kinetic typography), les règles de conception pour mobile et UI (timing par type d'interaction), et la gestion de la charge cognitive (limites d'éléments simultanés).

## 21. Psychologie cognitive de l'attention en motion design

Le motion design n'est pas seulement esthétique : il exploite des mécanismes cognitifs précis. Un agent IA doit comprendre ce qui capture l'attention et ce qui la maintient.

### Capture vs. maintien de l'attention

Une distinction fondamentale : la vitesse d'une animation détermine la capture initiale de l'attention, mais pas la durée de l'engagement une fois l'attention obtenue .

| Facteur | Effet sur la capture | Effet sur le maintien |
| --- | --- | --- |
| Mouvement accéléré | Capture la plus rapide (changement de vitesse positif = signal fort) | Pas d'effet significatif |
| Mouvement uniforme | Capture moyenne | Pas d'effet significatif |
| Mouvement décéléré | Capture la plus lente (le moins efficace) | Pas d'effet significatif |
| Couleur distincte | Capture rapide | Pas d'effet significatif |
| Élément statique | Capture lente | Comparable aux autres |

Règle pour l'agent IA : utiliser des animations accélérées pour les alertes critiques, notifications, CTA primaires et nouveaux éléments à mettre en avant. Éviter les animations décélérées pour les indices importants : elles sont les moins efficaces pour attirer l'attention .

### Le mouvement comme indice de segmentation

Le mouvement commun (plusieurs éléments qui bougent ensemble) est un indice de regroupement puissant : le système visuel regroupe automatiquement les éléments qui partagent le même mouvement . Cela signifie que si un agent IA anime plusieurs éléments simultanément avec le même mouvement, le spectateur les percevra comme un seul groupe. À l'inverse, des mouvements différenciés créent une hiérarchie visuelle implicite.

### Transitions et schémas cognitifs

Les transitions gauche-vers-droite sont alignées sur le schéma de lecture par défaut : elles créent un sentiment de calme et de progression naturelle. Les transitions zoom-in et bas-vers-haut créent une surprise positive et mettent en avant le contenu clé. Les coupes dures (hard cuts) sont associées à l'ennui et doivent être utilisées avec parcimonie .

Règle pour l'agent IA : pour une navigation standard, utiliser des glissements gauche-droite. Pour un moment clé (révélation, annonce), utiliser un zoom-in ou un bas-vers-haut. Réserver les coupes dures aux changements de scène majeurs.

## 22. Design sonore synchronisé : la synchrèse audio-image

Le son en motion design n'est pas un décor : c'est une couche narrative à part entière. La synchrèse — le phénomène perceptif où un son et une image qui coïncident exactement sont perçus comme une unité — est le mécanisme central .

### Les trois types de son et leur rôle

Une étude sur les publicités motion graphics identifie trois types de sons avec des fonctions distinctes :

| Type de son | Rôle principal | Effet |
| --- | --- | --- |
| Langage verbal (voix off) | Transmission claire de l'information, guidage fonctionnel | Information |
| Musique | Association émotionnelle, construction de la perception de marque | Émotion |
| Effets sonores (SFX) | Synchronisation précise avec le visuel, amplification du réalisme | Immersion |

Règle pour l'agent IA : chaque publicité doit avoir une stratégie sonore dominante — information-centrée (voix off), émotion-centrée (musique), ou réalisme-centrée (SFX). Ne pas mélanger les trois à égalité.

### Synchronisation motion-to-sound

La synchronisation précise entre le mouvement visuel et le son est critique pour la crédibilité et l'immersion . Les recherches sur MoSound montrent que les concepteurs doivent :

- Identifier les opportunités : quels événements visuels méritent un son ?
- Décider du caractère : quel type de son correspond au contenu visuel ?
- Synchroniser le timing : aligner le son exactement sur l'événement visuel
- Aligner les propriétés sonores : volume, panning stéréo, pitch → vitesse, position, direction du mouvement

Mapping motion-to-sound :

- Vélocité croissante → volume croissant (le son devient plus fort quand l'objet accélère)
- Position X → panning stéréo (le son se déplace de gauche à droite avec l'objet)
- Impact/choc → son transitoire court et sec
- Mouvement fluide → son continu et lisse

### Règles de mixage universelles

- Ducking : musique baissée de -6 dB sous la voix off
- Voix : compressée + EQ, réverbération courte
- Normalisation : -14 LUFS (réseaux sociaux) / -23 LUFS (TV)
- SFX : synchronisés à la frame près avec les événements visuels

## 23. Typographie cinétique pour le son coupé (sound-off design)

Une grande partie du public regarde les publicités sans le son. Le design doit fonctionner même en silence .

### Principes du sound-off design

| Règle | Explication |
| --- | --- |
| Brûler les sous-titres | Les sous-titres automatiques des plateformes sont incohérents et souvent mal stylisés. Intégrer la typographie comme partie du design |
| Laisser le type porter le ton | La graisse, l'échelle, le timing et le rythme peuvent faire le travail d'une voix off |
| Première frame = pensée complète | Si quelqu'un ne voit que la première image, il doit comprendre le message |
| Le mouvement comme ponctuation | Une pause, une révélation accélérée ou une coupe dure crée l'emphase comme un beat parlé |

### Timing du texte à l'écran

Recherche TikTok : 5 à 10 mots par seconde est le sweet spot pour l'introduction de texte, avec un lift de conscience de 2,1x par rapport à d'autres timings .

Règle pour l'agent IA : ne jamais faire défiler le texte plus vite que 10 mots/seconde. Pour un texte de 20 mots, prévoir au moins 2 secondes d'affichage.

### Erreurs qui rendent le motion design « cheap »

| Erreur | Correction |
| --- | --- |
| Tout bouge en même temps | Concevoir le mouvement comme une hiérarchie : la plupart des éléments restent immobiles pendant que celui qui compte bouge |
| Le texte bouge plus vite qu'on ne peut le lire | Respecter 5-10 mots/seconde |
| Le mouvement semble mécanique | Ajuster l'easing (accélération/décélération) pour un mouvement naturel |
| La boucle redémarre avec un saut | Faire correspondre la position et le mouvement des éléments entre la fin et le début |

## 24. Conception pour mobile et UI : timing par type d'interaction

Le timing en UI n'est pas arbitraire : il communique ce qui s'est passé et qui en est la cause .

### Durées par type d'interaction

| Type d'interaction | Durée | Signification |
| --- | --- | --- |
| Manipulation directe (l'utilisateur a causé le changement) | 100-150 ms | « C'est moi qui ai fait ça » |
| Transition d'état (quelque chose a changé) | 200-350 ms | « Quelque chose s'est passé » |
| Changement de contexte (page, niveau significatif) | 400-600 ms | « Je suis dans un nouvel espace » |

### Easing par type de mouvement

| Mouvement | Easing | Raison |
| --- | --- | --- |
| Entrée | Ease-out (départ rapide, atterrissage doux) | L'élément arrive et se pose |
| Sortie | Ease-in (départ doux, départ rapide) | L'élément s'en va |
| Changement d'état | Ease-in-out | Transition symétrique |
| Barre de progression | Linéaire | La seule exception : le mouvement doit être constant |

### Adaptation des 12 principes à l'UI

| Principe | Application UI |
| --- | --- |
| Squash & Stretch | scale: 0.97 au tap, scale: 1.0 au relâchement |
| Anticipation | Une carte qui va disparaître fait un nudge de 4px dans la direction opposée avant de partir |
| Staging | Diminuer ou flouter les éléments environnants quand un modal s'ouvre. Ne jamais animer deux choses concurrentes simultanément |
| Follow Through | Les enfants d'un panneau arrivent 50-80 ms après le panneau lui-même |
| Exaggeration | Overshoot de 5-10% avant de se stabiliser. L'exagération lourde crée des interfaces cartoon |
| Appeal | Si retirer une animation rend l'interface plus difficile à comprendre, elle appartient au design. Si la retirer ne change rien, la supprimer |

## 25. Charge cognitive et limites de production

Le cerveau humain a des limites strictes de traitement simultané. Un agent IA doit les respecter pour éviter la surcharge.

### Limite d'éléments simultanés

Limite dure : 6 éléments activement visibles . Au-delà, le spectateur ne peut pas tout suivre. Si plus d'éléments sont nécessaires :

- Diminuer les anciens éléments à opacité 0.3
- Retirer les éléments qui ont servi leur purpose
- Diviser en deux scènes

### Règles de layout spatial

Pour un cadre 16:9 standard (14.2 × 8.0 unités) :

| Zone | Coordonnées | Usage |
| --- | --- | --- |
| Zone titre | y ∈ [2.5, 3.5] | Titre, headline |
| Contenu principal | y ∈ [-2.5, 2.5], x ∈ [-6.0, 6.0] | Contenu |
| Marge de sécurité | buff ≥ 0.5 | Éviter les bords |

### Courbe de tempo

Un bon motion design suit une courbe de tempo :

| Scène | Tempo | Contenu |
| --- | --- | --- |
| 1 | Lent | Introduction, mise en place |
| 2 | Moyen-rapide | Contenu principal, beaucoup d'animation |
| 3 | Rapide | Montage d'applications/résultats |
| 4 | Lent | Conclusion, takeaway clé |

### Règles anti-répétition

Ne pas utiliser le même type d'animation sur deux scènes consécutives. Si la scène 3 utilise Write pour tout, la scène 4 doit utiliser FadeIn ou Create. Alterner les couleurs d'emphase, les layouts (centre, gauche-droite, grille) et le rythme .

### Transition quality

Entre les scènes :

- Sortie propre : FadeOut de tous les éléments en 0.5 s
- Pause brève : wait(0.3) après le fadeout, avant la première animation de la scène suivante
- Jamais de coupe dure : toujours animer la transition

Résumé : Les savoirs complémentaires sont la psychologie de l'attention (accélération = capture rapide, décélération = capture lente ; mouvement commun = regroupement automatique ; gauche-droite = calme, zoom = surprise), la synchrèse audio-image (trois types de son avec rôles distincts ; mapping vélocité→volume, position→panning), le sound-off design (5-10 mots/seconde, première frame = pensée complète, mouvement comme ponctuation), le timing UI par type d'interaction (100-150 ms manipulation directe, 200-350 ms transition, 400-600 ms changement de contexte), et la charge cognitive (limite de 6 éléments simultanés, courbe de tempo lent→rapide→lent, anti-répétition des animations).

## 26. Parentage et hiérarchie modulaire

Le parentage (parenting) est un savoir structurel fondamental : il permet de lier les mouvements de plusieurs calques sans dupliquer les keyframes.

### Principe

Un calque enfant hérite des transformations de son parent (position, rotation, échelle). Si le parent bouge, l'enfant bouge. Mais l'enfant peut toujours être animé indépendamment par-dessus .

### Règle d'or : utiliser des null objects

« Je vous encourage, quand vous vous intéressez au parentage, à commencer à utiliser des null objects. Même si vous avez l'impression d'en utiliser trop, tant pis. »

Pourquoi : un null object est un calque invisible qui sert de contrôleur central. Tous les éléments d'un groupe (une voiture, un personnage, un produit) sont parentés à un null. Pour déplacer l'ensemble, on anime uniquement le null. C'est une approche modulaire : on peut modifier le mouvement global sans casser les animations individuelles .

### Parentage + Track Matte : la combinaison gagnante

La combinaison parentage + track matte est décrite comme « vraiment très bonne » et utilisée constamment en production .

Track Matte : lie la visibilité d'un calque à la couche alpha d'un autre calque. On peut ainsi contenir un objet animé dans une forme qui bouge .

Différence avec les masques : un masque est écrit sur le calque ; si on déplace le calque, le masque suit. Avec un track matte, on lie le calque à l'alpha d'un autre calque, ce qui permet de déplacer la forme de découpe indépendamment .

### Règle pour l'agent IA

| Situation | Solution |
| --- | --- |
| Groupe d'éléments à déplacer ensemble | Parentage à un null object |
| Élément à contenir dans une forme animée | Track Matte (alpha d'un autre calque) |
| Masque fixe qui ne bouge jamais | Masque simple (plus rapide) |
| Masque qui doit bouger indépendamment | Track Matte |

## 27. Expressions et automatisation

Les expressions sont des lignes de code qui pilotent une propriété. Elles permettent d'automatiser des comportements sans créer de keyframes.

### Expressions essentielles

| Expression | Fonction | Usage |
| --- | --- | --- |
| wiggle(freq, amp) | Ajoute un mouvement aléatoire | Tremblement, vibration, organicité |
| loopOut() | Répète les keyframes | Boucles infinies |
| time | Renvoie le temps courant | Rotation continue (time * 100) |
| valueAtTime(t) | Renvoie la valeur à un temps donné | Follow Through, décalage |
| linear(t, tMin, tMax, vMin, vMax) | Mappe une plage | Contrôle progressif |
| ease(t, tMin, tMax, vMin, vMax) | Mappe avec easing | Transition douce |

### Wiggle : le comportement organique

wiggle(1, amount) ajoute un mouvement aléatoire à 1 fois par seconde avec une amplitude donnée. Pour un tremblement subtil : wiggle(2, 5). Pour une vibration forte : wiggle(10, 30) .

Application typographique : amount=linear(time, 0, 5, 200*textIndex/textTotal, 0); wiggle(1, amount); — chaque caractère tremble avec une amplitude qui diminue avec le temps et augmente avec l'index du caractère .

### Loop : la boucle parfaite

loopOut("cycle") répète les keyframes en boucle. loopOut("pingpong") fait un aller-retour. loopOut("offset") répète en cumulant les valeurs (pour une rotation infinie) .

### Règle pour l'agent IA

- Ne pas utiliser d'expressions si des keyframes suffisent : les expressions sont plus difficiles à contrôler et à débugger.
- Utiliser wiggle pour l'organicisme (tremblement, particules, textile).
- Utiliser loopOut pour les animations cycliques (rotation, pulsation, flottement).
- Utiliser valueAtTime pour le Follow Through (délai entre éléments).

## 28. Techniques de révélation avancées

Les techniques de révélation (reveal) sont au cœur du motion design : elles contrôlent comment l'information apparaît.

### Write-on (effet d'écriture)

Méthode : animer la propriété Opacity d'un animator de texte avec un Range Selector .

- Créer un calque texte.
- Animation > Animate Text > Opacity, mettre Opacity à 0%.
- Animer Start du Range Selector de 0% à 100%.
- Pour un effet machine à écrire : mettre Smoothness à 0% .

### Character Offset (révélation par caractères)

Méthode : animer Character Offset avec un Range Selector .

- Animation > Animate Text > Character Offset.
- Mettre Character Offset à 5 (les caractères sont remplacés par des symboles aléatoires).
- Animer Start de 0% à 100% : les caractères se transforment progressivement en texte lisible .

### Tracking (espacement des lettres)

Méthode : animer Tracking Amount pour écarter ou rapprocher les lettres .

- Animation > Animate Text > Tracking.
- Track Type : Before & After.
- Animer Tracking Amount de 0 à une valeur élevée pour faire sortir les lettres du cadre.

### Wiggly Selector (mouvement aléatoire par caractère)

Méthode : ajouter un Wiggly Selector à un animator de Position .

- Animation > Animate Text > Position.
- Ajouter Selector > Wiggly.
- Le Wiggly Selector randomise la position de chaque caractère indépendamment.

Règle critique : si le Wiggly Selector n'est pas avant l'Expression Selector, le résultat est incorrect. L'ordre des sélecteurs compte .

### Règle pour l'agent IA

| Effet | Technique | Propriété |
| --- | --- | --- |
| Machine à écrire | Opacity + Range Selector + Smoothness 0% | Opacity |
| Révélation par symboles | Character Offset + Range Selector | Character Offset |
| Lettres qui s'écartent | Tracking + Track Type Before & After | Tracking |
| Tremblement par caractère | Position + Wiggly Selector | Position |
| Écriture manuscrite | Trim Paths sur un tracé | Trim Paths |

## 29. Physique des ressorts (springs) et overshoot

Les ressorts (springs) sont une alternative aux courbes de Bézier pour les mouvements qui doivent rebondir ou se poser avec élasticité.

### Paramètres d'un ressort

| Paramètre | Rôle | Valeur typique |
| --- | --- | --- |
| Stiffness (raideur) | Vitesse du ressort | 100 (défaut), 180 (rapide) |
| Damping (amortissement) | Frottement, contrôle le rebond | 10 (défaut), 14 (rebond modéré) |
| Mass (masse) | Inertie | 1 (défaut) |

Règle de rebond : si damping < 2 × √(stiffness × mass), le ressort rebondit (overshoot). Si damping ≥ 2 × √(stiffness × mass), il se pose sans overshoot .

### Overshoot avec ease_out_back

L'easing ease_out_back dépasse la cible d'environ 10% puis revient se poser. C'est l'effet « la carte atterrit » .

Différence avec un ressort : ease_out_back est une courbe fixe (overshoot constant de ~10%). Un ressort est physiquement simulé : l'overshoot dépend de la stiffness, du damping et de la masse .

### Règle pour l'agent IA

| Besoin | Solution |
| --- | --- |
| Rebond élastique naturel | Spring (stiffness 180, damping 14) |
| Overshoot léger et contrôlé | ease_out_back |
| Atterrissage sans rebond | ease_out ou spring avec damping élevé |
| Rebond prononcé (balle) | Spring avec damping bas (< 2×√(stiffness×mass)) |

## 30. Check-list complète (fusion finale)

### Structure et hiérarchie

- [ ] Null object pour chaque groupe d'éléments ?
- [ ] Track Matte pour les découpes animées (pas de masque sur le calque animé) ?
- [ ] Parentage modulaire (animer le null, pas les enfants) ?

### Automatisation

- [ ] wiggle pour l'organicisme (pas de keyframes manuelles pour le tremblement) ?
- [ ] loopOut pour les cycles (rotation, pulsation) ?
- [ ] valueAtTime pour le Follow Through (délai entre éléments) ?
- [ ] Expressions uniquement quand les keyframes ne suffisent pas ?

### Révélation

- [ ] Write-on : Opacity + Range Selector + Smoothness 0% ?
- [ ] Character Offset pour la révélation par symboles ?
- [ ] Tracking pour l'espacement des lettres ?
- [ ] Wiggly Selector avant l'Expression Selector ?

### Physique

- [ ] Spring pour les rebonds naturels (stiffness 180, damping 14) ?
- [ ] ease_out_back pour l'overshoot contrôlé (~10%) ?
- [ ] Damping ≥ 2×√(stiffness×mass) pour un atterrissage sans rebond ?

Résumé : Les savoirs complémentaires sont le parentage modulaire (null objects, track matte vs masque), les expressions (wiggle, loopOut, valueAtTime), les techniques de révélation (write-on, character offset, tracking, wiggly selector), et la physique des ressorts (stiffness/damping/mass, overshoot avec ease_out_back).

## 31. Synchronisation BPM-frames : le calcul mathématique

La synchronisation audio-image n'est pas intuitive : elle se calcule. Un agent IA doit savoir convertir un tempo musical en nombre de frames par battement pour aligner les coupes et les mouvements.

### Formule universelle

```text
Frames par battement = FPS ÷ (BPM ÷ 60)
```

Exemples :

| FPS | BPM | Frames/battement |
| --- | --- | --- |
| 24 | 140 | 10 |
| 24 | 120 | 12 |
| 24 | 60 | 24 |
| 30 | 120 | 15 |
| 30 | 140 | 12 (tronqué) |

### Règle de structure musicale

Pour les chansons populaires, couper les scènes en 4 ou 8 mesures permet un montage synchronisé avec le développement de la chanson . Une mesure = 4 battements (en 4/4), donc 4 mesures = 16 battements = 16 × frames/battement.

### Méthode de vérification visuelle

La méthode la plus fiable : identifier les crêtes de la forme d'onde audio (généralement la grosse caisse) et placer les keyframes de coupe exactement sur ces pics . L'agent IA doit analyser la waveform avant de générer l'animation.

### Alignement dynamique (Variable Rate Animation Playback)

Un système avancé (VRAP) peut ajuster dynamiquement la vitesse de lecture d'une animation pour qu'un point de synchronisation (sync point) coïncide avec un événement musical . Le principe : chercher l'événement musical le plus proche du sync point, calculer le rate nécessaire, puis jouer l'animation à ce rate. Cela permet une synchronisation adaptative même si le timing initial est imparfait.

## 32. Typographie modale : animation par modes de vibration

La typographie modale (Modal Kinetic Typography) est une technique récente (2026) qui anime un glyphe vectoriel en exploitant ses modes de vibration naturels .

### Principe

Un problème aux valeurs propres (finite-element eigenproblem) assemblé à partir du contour vectoriel du glyphe révèle ses modes les plus souples (softest modes). Ces modes sont lisses le long du contour et pilotés par quelques harmoniques de cycle complet, ce qui restreint les gradients à un mouvement lisse et bouclant parfaitement .

### Avantage sur les méthodes précédentes

| Méthode | Problème | Solution modale |
| --- | --- | --- |
| Optimisation point par point (SDS) | Chaque point et frame bouge indépendamment → déchirure du contour, jitter | Les modes sont lisses le long du contour |
| Squelettes/keypoints | Dépend de priors spécifiques à la catégorie | Les modes viennent du glyphe lui-même |
| Forme et mouvement couplés | Impossible d'animer sans redessiner | Découplage par construction : une seule outline de base est sculptée vers le concept, le drive modal ne peut pas l'altérer |

### Règle pour l'agent IA

Pour animer une lettre ou une forme de manière organique et fluide sans déchirure :

- Extraire les modes de vibration du contour vectoriel.
- Piloter uniquement les amplitudes et phases des modes (pas les points individuellement).
- Le mouvement résultant est lisse, bouclable et sans artefact.

## 33. Cohérence multi-plans : vérification déterministe des contraintes

Le problème de la cohérence multi-plans (personnage, costume, accessoire, lieu) est traité par des systèmes de compilation cinématique qui vérifient les contraintes avant la génération.

### Principe du Cinematic Compiler

Un intermediate representation (IR) typé contient : shots, spécifications de design, schedules d'entités, et contraintes de continuité par shot . Une passe de vérification déterministe pré-génération :

- Vérifie que chaque shot porte les faits requis (personnage, costume, prop, lieu).
- Propage les contraintes manquantes.
- Rejette les briefs contradictoires avant d'engager le coût de génération .

### Résultats mesurés

| Méthode | Couverture des contraintes (plan-level) |
| --- | --- |
| Prompting direct | 2.2% |
| Prompting LLM-expanded | 22.8% |
| IR sans propagation | 36.5% |
| Passe complète de contraintes | 100% |

### Reference anchoring

Conditionner chaque shot sur une image de référence partagée du personnage améliore la similarité identité-référence de 0.605 à 0.714 sur 13 briefs, avec des gains sur 12 des 13 briefs .

### Règle pour l'agent IA

| Étape | Action |
| --- | --- |
| Avant génération | Compiler le brief en IR avec contraintes explicites par shot |
| Vérification | Rejeter les briefs contradictoires (costume A dans shot 1, costume B dans shot 2 sans transition) |
| Génération | Conditionner chaque shot sur la même image de référence |
| Après génération | Auditer visuellement et réparer par ancrage référence |

## 34. Check-list finale (fusion de tous les guides)

### Animation & physique

- [ ] Squash & Stretch avec volume constant (masse préservée)
- [ ] Anticipation avant les actions clés
- [ ] Follow Through & Overlapping (4-8 frames de délai)
- [ ] Slow In / Slow Out (jamais linéaire)
- [ ] Arc sur les trajectoires organiques
- [ ] Timing = poids (objet lourd = accélération longue)

### Synchronisation audio

- [ ] BPM converti en frames/battement : FPS ÷ (BPM ÷ 60)
- [ ] Coupes alignées sur les crêtes de waveform
- [ ] Structure en 4 ou 8 mesures pour les scènes
- [ ] Ducking musique -6 dB sous la VO

### Typographie & formes

- [ ] Write-on : Opacity + Range Selector + Smoothness 0%
- [ ] Character Offset pour la révélation par symboles
- [ ] Typographie modale : piloter les modes de vibration (pas les points)
- [ ] Wiggly Selector avant l'Expression Selector

### Cohérence multi-plans

- [ ] Brief compilé en IR avec contraintes par shot
- [ ] Vérification pré-génération (rejet des contradictions)
- [ ] Même image de référence pour chaque shot
- [ ] Audit visuel + réparation par ancrage

### Production

- [ ] Audio en couches (VO + musique + SFX)
- [ ] Format adapté (9:16 / 16:9 / 1:1)
- [ ] Version Clean sans texte
- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette)

Résumé : Les savoirs complémentaires sont la synchronisation BPM-frames (formule FPS ÷ (BPM ÷ 60), alignement sur les crêtes de waveform, structure en 4/8 mesures), la typographie modale (modes de vibration du glyphe, découplage forme/mouvement, mouvement lisse et bouclable), et la vérification déterministe des contraintes multi-plans (IR typé, passe de vérification pré-génération, reference anchoring, 100% de couverture contre 2.2% en prompting direct).

---

> d'autres encore plus premium

*14 pages Web trouvées.*

Oui. Il reste trois familles de savoirs « premium » non couvertes : la gouvernance de marque en motion (verrouillage des assets, MOGRT, cohérence multi-éditeurs), la composition dynamique en profondeur (parallaxe, foreground/background, Dynamic Composition), et la production procédurale (animation algorithmique, Motion Maker, BYOD).

## 35. Gouvernance de marque en motion : verrouillage et cohérence

Le motion design « premium » ne se joue pas sur l'animation elle-même, mais sur la capacité à garantir que la marque ne dérive jamais, quel que soit le nombre d'éditeurs ou de déclinaisons.

### Le problème : la dérive des couleurs et des logos

Le risque n°1 en production de marque est la « mission creep » des couleurs : un éditeur modifie légèrement une teinte, un autre utilise une version différente du logo, et la cohérence de campagne se perd .

Règle pour l'agent IA : tout asset de marque (logo, couleur, typographie) doit être verrouillé dans un conteneur unique où l'éditeur ne peut pas le modifier. On ne donne pas accès aux valeurs brutes ; on expose uniquement des contrôles (sliders, cases) qui pilotent des propriétés autorisées.

### Les trois piliers du verrouillage

| Pilier | Implémentation | Bénéfice |
| --- | --- | --- |
| Verrouillage des couleurs | Palette figée dans un contrôle unique ; aucune valeur hexadécimale accessible | Zéro dérive chromatique |
| Verrouillage des états de logo | Un seul projet contient flat, gradient, noir/blanc, blanc/noir ; switch par contrôle | Pas de projet séparé par version |
| Verrouillage typographique | Fonts imposées, tailles contraintes, pas de sélection libre | Cohérence sur tous les éditeurs |

### MOGRT : le contrat de marque

Un Motion Graphics Template (MOGRT) est un contrat entre le motion designer et l'éditeur : le designer retient le contrôle stylistique, l'éditeur customise uniquement ce qui est exposé .

Règles de conception MOGRT :

- Ne pas donner trop d'options : restreindre les choix pour éviter les erreurs humaines
- Garder simple : trop de sliders = rendu lent ; diviser les MOGRT complexes
- Nommer et indexer : noms descriptifs + mots-clés pour recherche rapide
- CSV/TSV : si les données existent (noms, titres, chiffres), lier un fichier tableur plutôt que de laisser l'éditeur copier-coller
- Minimiser les calques et expressions : un MOGRT est une composition After Effects ; moins de calques = rendu plus rapide
- Pré-rendu si animation figée : remplacer les calques vectoriels par une vidéo pré-rendue

Règle d'or : un MOGRT ne doit jamais permettre à l'éditeur d'utiliser une mauvaise police, une mauvaise couleur, un mauvais logo, ou de mal positionner un élément .

## 36. Composition dynamique en profondeur : parallaxe et foreground

La composition en motion design n'est pas statique : elle doit rester équilibrée même quand la caméra bouge. C'est le concept de Dynamic Composition .

### Le problème de la composition statique

Un composition parfaitement équilibrée en image fixe perd son équilibre dès que la caméra commence à bouger. Les éléments se chevauchent, le point focal se déplace, la hiérarchie s'effondre.

Règle pour l'agent IA : concevoir la composition en profondeur, pas en surface. Chaque plan doit être pensé comme un volume où les éléments occupent des couches de profondeur distinctes.

### Foreground : la porte d'entrée

Le Foreground (premier plan) est l'élément le plus proche du spectateur. Il remplit trois fonctions :

| Fonction | Effet |
| --- | --- |
| Attraction visuelle | Crée un point d'accroche immédiat |
| Proximité | Crée un sentiment d'intimité |
| Profondeur | Donne du volume à l'image |

Caractéristiques du Foreground : grande taille, détails visibles, mouvement plus rapide que les autres plans quand la caméra bouge.

### Parallaxe : le mécanisme de la profondeur

Quand la caméra se déplace, les objets du Foreground défilent rapidement devant l'œil, tandis que ceux du Background défilent lentement. Ce phénomène est la parallaxe — l'un des mécanismes les plus importants pour la perception humaine de la profondeur .

Règle pour l'agent IA :

- Foreground : mouvement rapide, grande échelle, détails nets
- Midground : mouvement moyen, échelle moyenne
- Background : mouvement lent, petite échelle, moins de détails

### Composition directionnelle

La direction des éléments influence le mouvement du regard :

| Direction | Sensation |
| --- | --- |
| Diagonale | Dynamique, puissance de mouvement |
| Horizontale | Calme, stabilité, détente |
| Verticale | Force, élévation, puissance |

Règle pour l'agent IA : pour un moment calme (ouverture, résolution), utiliser des lignes horizontales. Pour un moment dynamique (action, révélation), utiliser des diagonales. Pour un moment puissant (logo, slogan), utiliser des verticales.

## 37. Production procédurale : animation algorithmique et IA

La production procédurale est l'avant-garde du motion design : au lieu de keyframer manuellement chaque mouvement, on décrit les règles qui génèrent le mouvement.

### Principe

L'animation procédurale génère le mouvement algorithmiquement à partir de règles, modèles mathématiques et simulations physiques, plutôt que par keyframes manuels .

Composants :

- Oscillation harmonique : marche, respiration
- Cinématique inverse (IK) : placement des pieds sur terrain irrégulier, atteinte d'objets dynamiques
- Équations différentielles : accélération, amortissement
- Modèles probabilistes : randomness, variation comportementale

### Avantages sur le keyframe

| Keyframe traditionnel | Procédural |
| --- | --- |
| Non adaptatif : ne répond pas aux environnements dynamiques | Adaptatif : s'ajuste en temps réel au terrain, aux collisions, aux inputs |
| Réalisme physique limité : pas de momentum, gravité, équilibre | Physique intégrée : momentum, gravité, balance |
| Dépendant du skill de l'animateur | Cohérent sur de grandes équipes |

### Motion Maker (Autodesk) : le keyframe augmenté

Motion Maker génère du mouvement naturel à partir de peu de keyframes ou de trajectoires spécifiées, via un réseau de neurones en temps réel .

Fonctionnalité BYOD (Bring Your Own Data) : l'utilisateur peut ré-entraîner le modèle localement avec ses propres données d'animation (style exagéré, expressions émotionnelles spécifiques) pour générer un mouvement spécifique au projet .

Règle pour l'agent IA : le procédural n'est pas un remplacement de l'animateur, mais un accélérateur. L'animateur devient un directeur qui sélectionne, ajuste et configure les données générées .

### Story Arc (Autodesk) : le pré-production intégré

Story Arc est un prototype de recherche qui unifie la pré-production : texte, image, 3DCG et vidéo sont liés dans un workflow non-linéaire avec conservation du contexte .

Règle pour l'agent IA : la cohérence multi-plans ne se joue pas après la génération, mais avant. Un brief compilé en représentation intermédiaire (IR) avec contraintes par shot permet de rejeter les contradictions avant d'engager le coût de génération.

## 38. Check-list finale « premium » (fusion ultime)

### Gouvernance de marque

- [ ] Palette verrouillée dans un contrôle unique (pas de hex accessible) ?
- [ ] États de logo switchables dans un seul projet (flat/gradient/noir/blanc) ?
- [ ] Typographie imposée (pas de sélection libre) ?
- [ ] MOGRT : restreint (pas de mauvais choix possible) ?
- [ ] MOGRT : simple (pas de surcharge de sliders) ?
- [ ] CSV/TSV lié si données existantes ?
- [ ] Calques et expressions minimisés ?

### Composition dynamique

- [ ] Composition conçue en profondeur (pas en surface) ?
- [ ] Foreground : grand, détaillé, mouvement rapide ?
- [ ] Background : petit, moins détaillé, mouvement lent ?
- [ ] Parallaxe entre les couches de profondeur ?
- [ ] Direction des lignes alignée sur l'émotion (horizontale=calme, diagonale=dynamique, verticale=puissance) ?

### Production procédurale

- [ ] Règles algorithmiques plutôt que keyframes manuels pour le mouvement organique ?
- [ ] IK pour l'adaptation au terrain/objets dynamiques ?
- [ ] Oscillation harmonique pour marche/respiration ?
- [ ] Motion Maker + BYOD pour le style spécifique au projet ?
- [ ] IR avec contraintes avant génération (rejet des contradictions) ?

Résumé : Les savoirs « premium » sont la gouvernance de marque (verrouillage des couleurs, états de logo, MOGRT restrictif, CSV lié, minimisation des calques), la composition dynamique en profondeur (Foreground/Background/Parallaxe, direction des lignes alignée sur l'émotion), et la production procédurale (règles algorithmiques, IK, Motion Maker avec BYOD, Story Arc pour la pré-production intégrée).

## 39. Sound design dérivé du mouvement : le mapping mathématique

Le son ne doit pas être « posé » sur l'image : il doit être dérivé du mouvement. Un son de bibliothèque placé sur une frame est une supposition — une hauteur, une durée et une position décidées ailleurs. Quand le son « sonne faux » contre l'animation, c'est presque toujours l'un de ces trois paramètres qui contredit ce que l'œil voit .

### Le principe fondamental

« Le correctif n'est pas une meilleure bibliothèque. C'est de dériver le son du mouvement et de laisser l'image décider. »

### Le mapping universel

| Ce que le mouvement dit | Ce que le son fait | Règle empirique |
| --- | --- | --- |
| Taille (√ de l'aire de l'élément) | Hauteur et décroissance | f0 = 5200 × (60 / size)^0.75 ; t60 = 0.1 + size / 460 × 0.5 |
| X sur le canvas | Panning stéréo | pan = (x / W − 0.5) × 1.4, clampé à ±0.7 — jamais hard left/right |
| Y sur le canvas | Brillance de l'attaque | Plus haut sur l'écran = bruit de contact plus brillant (l'oreille lit la hauteur comme brillance, pas comme pitch) |
| Direction du déplacement | Contour | Partir vers le haut → le souffle balaie vers le haut ; glisser depuis la gauche → le tick commence à gauche de son point d'atterrissage |
| Durée et ease du tween | Longueur du souffle et pic | Un whoosh commence avec le tween et culmine sur la frame la plus rapide : la coupe pour une sortie qui accélère, mi-parcours pour un ease-in-out, près du début pour une entrée décélérée |
| Niveau | 6 dB par doublement de taille | Dans une fenêtre étroite : le plus grand est le plus fort, mais rien ne crie |
| Révélation ou changement d'acte | Structure du lit ou de la piste | Le drop ou le low end revient sur la frame de révélation ; quelque chose quitte 0.25–0.9 s avant |

### Deux constantes absolues

- Un seul matériau pour toute la pièce (sound palette)
- Une relation délibérée au silence — vrai silence dans le registre dry

### La cue sheet : le son comme donnée

Avant de rendre l'audio, écrire le son comme données à côté de la timeline, une ligne par événement visuel :

| Champ | Contenu |
| --- | --- |
| t | Frame de contact : début du tween + ~85% de sa durée pour un ease décéléré |
| size | Taille de l'élément (aire) |
| x, y | Position canvas |
| direction | Direction de déplacement |
| ease | Type d'easing du tween |
| material | Matériau sonore (glass, wood, fabric, liquid) |

### Anatomie d'un effet conçu

Un effet de son design se construit en couches avec des jobs :

| Couche | Rôle | Exemple |
| --- | --- | --- |
| Transient | Click, snap, hit, spark | Début consonantique |
| Body | Hum tonal, moteur, rugissement, whoosh | Texture, pression |
| Tail | Reverb, delay, débris, shimmer, decay | Queue de résonance |
| Perspective filter | Muffled, phone, underwater, through helmet | Filtrage spatial |

Règle de contraste : ajouter un petit pré-click, un silence avant l'impact, une queue de débris, une baisse courte des couches concurrentes .

## 40. Gouvernance de marque par style guide : documenter l'ADN visuel

Un style guide est la référence visuelle qui décrit l'apparence globale d'une animation. Il fonctionne comme le modèle qui aide designers et animateurs à maintenir chaque élément visuel cohérent tout au long du projet .

### Contenu obligatoire d'un style guide

| Élément | Description |
| --- | --- |
| Palettes de couleurs | Couleurs principales, secondaires, accents, états |
| Options de fontes | Typographies imposées, graisses, tailles |
| Exemples de designs | Personnages, environnements, props |
| Textures et patterns | Matières, grains, motifs |
| Styles d'éclairage | Direction, température, ambiance |
| Exemples de layout | Composition, grilles, hiérarchie |

### Le style guide comme ADN visuel

« Un guide de style est comme l'ADN visuel de votre projet. Il garantit que chaque frame, chaque personnage et chaque arrière-plan semble appartenir au même monde. »

### Processus de définition avec l'IA

- Générer des images dans différents styles correspondant au ton du projet
- Sélectionner les visuels les plus alignés avec la direction créative
- Regrouper les images qui reflètent l'esthétique desired
- Affiner avec les outils d'édition : ajustements de couleur, texture, cadrage, layout
- Prompt exemple : « Générer une série de visuels dans un style vaporwave-meets-fantasy avec des environnements urbains brillants, des dégradés doux et des éléments mystiques. »

### Exploration d'alternatives

En ajustant légèrement le prompt, tester :

- Différents styles d'art (anime, surréalisme, minimalisme)
- Changements dans l'éclairage ou le ton
- Changements de scène ou d'influence (forêt magique vs ville futuriste)

Règle pour l'agent IA : le style guide doit être généré avant toute production. Chaque prompt de scène doit référencer le style guide (couleurs, fontes, textures, éclairage) pour garantir la cohérence.

## 41. Charge visuelle et textuelle : design pour l'accessibilité cognitive

La charge cognitive en motion design ne se limite pas au nombre d'éléments : elle se répartit en deux dimensions distinctes qui exigent des stratégies différentes .

### Les deux dimensions de la charge

| Dimension | Définition | Exemple |
| --- | --- | --- |
| Charge visuelle | Demande d'attention pour gérer plusieurs visuels dynamiques | Slides combinant texte + graphiques, séquences de dessin, démos de code |
| Charge textuelle | Effort soutenu pour lire et traiter du texte dense à l'écran | Équations, code, longues puces |

Distinction critique : les visuels peuvent souvent être glancés (regard furtif), tandis que le texte exige une lecture séquentielle lente .

### Quatre stratégies de design

| Stratégie | Problème adressé | Contexte applicable | Do / Don't |
| --- | --- | --- | --- |
| D-Align (guider l'attention visuelle) | Éléments multiples ou mauvaise synchro avec les captions → attention divisée | Contextes visuellement complexes (slides, code, dessin, animation) | Do : surligner ou zoomer sur les éléments clés ; montrer les éléments séquentiellement entre deux captions. Don't : montrer des visuels importants simultanément avec des captions défilantes |
| D-Declutter (souligner le texte essentiel) | Texte dense à l'écran → effort de lecture soutenu et anxiété | Contextes textuels (screencast, slides denses, maths) | Do : utiliser couleur/typographie pour souligner l'essentiel et faire disparaître le texte non pertinent. Don't : se reposer uniquement sur la refonte des captions |
| D-Slowdown (contrôler le rythme) | Rythme rapide → pas assez de temps pour traiter captions, textes et visuels | Contextes textuels (code, slides denses) | Do : insérer de courtes pauses ou micro-breaks pour la lecture. Don't : appliquer un ralentissement uniforme (ennuyeux, non naturel) |
| D-Declutter (moins valorisé) | — | — | Reçu le moins d'enthousiasme |

### Règle fondamentale

« Les visuels ajoutent des informations utiles mais c'est 1) distrayant quand on lit les captions et 2) je ne sais pas quand lire les captions ou regarder le diagramme. » — Participant E02

Règle pour l'agent IA : ne jamais montrer un visuel important simultanément avec des captions défilantes. Utiliser D-Align : montrer les éléments séquentiellement entre deux captions, avec des pauses et des close-ups pour laisser le temps d'intégrer .

### Design pour l'autisme : sensibilité sensorielle

Pour les apprenants avec trouble du spectre autistique (ASD), la sensibilité sensorielle est élevée :

| Règle | Application |
| --- | --- |
| Pas de musique instrumentale trop bruyante | Musique calme, sans paroles |
| Tempo calme | Maximiser la concentration |
| Personnages visuels simples | Naturels, facilement reconnaissables |
| Langage direct | Sans langage figuré, sans métaphores |
| Typographie sans empattement | Plus facile à lire, ne détourne pas l'attention |
| Structure de scène alignée sur la timeline | Du premier au dernier cours |
| Alignement gauche-droite | Dominé par le visuel, plutôt que balance/symétrie |

## 42. Check-list finale « premium » (fusion ultime)

### Sound design dérivé du mouvement

- [ ] Le son est dérivé du mouvement (pas posé sur l'image) ?
- [ ] Taille → hauteur et décroissance (f0 = 5200 × (60/size)^0.75) ?
- [ ] X → panning (pan = (x/W − 0.5) × 1.4, clampé ±0.7) ?
- [ ] Y → brillance de l'attaque ?
- [ ] Durée/ease → longueur et pic du souffle (pic sur frame la plus rapide) ?
- [ ] Un seul matériau pour toute la pièce ?
- [ ] Relation délibérée au silence (vrai silence dans le dry) ?
- [ ] Cue sheet écrite comme données avant rendu audio ?

### Gouvernance de marque

- [ ] Style guide généré avant production ?
- [ ] Palette, fontes, textures, éclairage, layout documentés ?
- [ ] Chaque prompt de scène référence le style guide ?
- [ ] ADN visuel : chaque frame appartient au même monde ?

### Charge cognitive

- [ ] Charge visuelle vs charge textuelle identifiées ?
- [ ] D-Align : éléments montrés séquentiellement, pas simultanément avec captions ?
- [ ] D-Declutter : couleur/typographie pour souligner l'essentiel, fade out le reste ?
- [ ] D-Slowdown : pauses courtes, pas de ralentissement uniforme ?
- [ ] Jamais de visuel important simultané avec captions défilantes ?
- [ ] Design sensoriel : musique calme, pas de langage figuré, typo sans empattement ?

Résumé : Les savoirs « premium » complémentaires sont le sound design dérivé du mouvement (mapping mathématique taille→hauteur, X→panning, Y→brillance, durée/ease→pic du souffle, cue sheet comme données), la gouvernance de marque par style guide (documentation de l'ADN visuel, génération avant production, référence dans chaque prompt), et la gestion de la charge visuelle et textuelle (D-Align séquentiel, D-Declutter par couleur/typo, D-Slowdown par pauses, jamais de visuel simultané avec captions).

## 43. Théorie du vecteur de mouvement : la hiérarchie énergétique

Le mouvement à l'écran n'est pas une simple translation : c'est un vecteur doté d'une direction et d'une magnitude. Cette théorie, issue de la recherche sur la typographie cinétique, hiérarchise les forces qui pilotent l'attention visuelle .

### Les trois types de vecteurs

| Type de vecteur | Énergie | Rôle |
| --- | --- | --- |
| Vecteur de mouvement | La plus élevée | Direction et vitesse du déplacement lui-même |
| Vecteur d'index | Moyenne | Flèches, lignes de guidage, indices visuels |
| Vecteur graphique | La plus faible | Formes, masses, composition statique |

Règle fondamentale : le vecteur de mouvement a plus d'énergie que le vecteur d'index, qui a plus d'énergie que le vecteur graphique . Un agent IA doit donc prioriser le mouvement pour capter l'attention, et utiliser les vecteurs graphiques comme support, jamais comme concurrent.

### Les quatre techniques de dynamisation maximale

La recherche propose quatre techniques pour maximiser la mobilité dynamique à l'écran :

| Technique | Principe |
| --- | --- |
| 1 · Flux rythmique de vitesse | Mélanger linéaire et non-linéaire : début, progression, climax, fin. La vitesse doit couler de façon rythmique, pas être uniforme |
| 2 · Mouvement caméra mixte | Combiner mouvement sur l'axe du corps et mouvement du corps lui-même (pas un seul type) |
| 3 · Contrôle directionnel X/Y/Z | Les directions droite, bas, avant ont la plus haute attention visuelle. Mais le mouvement multi-directionnel simultané maximise la spatialité 3D |
| 4 · Montage multi-caméra | Ne pas se contenter d'un plan plat : le rendu final doit être une édition complexe issue de plusieurs réglages caméra |

### Application pour l'agent IA

| Situation | Vecteur dominant | Technique |
| --- | --- | --- |
| Révélation produit | Mouvement | Flux rythmique + multi-directionnel |
| Guidage du regard | Index | Flèches, lignes, surbrillance |
| Composition statique | Graphique | Formes, masses, équilibre |
| Scène premium | Mouvement + Index | Caméra mixte + montage multi-caméra |

## 44. Synchrèse : le « weld » perceptif audio-image

La synchrèse est le phénomène perceptif où un son et une image qui coïncident exactement sont perçus comme une unité irrésistible. Michel Chion, théoricien du cinéma, la définit comme « le weld spontané et irrésistible produit entre un phénomène auditif particulier et un phénomène visuel lorsqu'ils se produisent en même temps » .

### Le principe fondamental

« Le son nous montre l'image différemment de ce que les images montrent seules, et les images nous font entendre le son différemment que si le son résonnait dans le noir. » — Michel Chion

Règle pour l'agent IA : le son n'est pas un ajout sur l'image. C'est un co-constructeur de la perception. Un whoosh placé sur une frame n'est pas « synchronisé » : il est fusionné avec le mouvement si et seulement si son timbre, sa durée et son pic correspondent à la vitesse, la direction et l'ease du mouvement.

### Les trois modes d'action du son sur l'image

Chion identifie trois façons dont le son renforce le caractère temporel de l'image :

| Mode | Effet | Exemple |
| --- | --- | --- |
| Animé | Imprègne l'image de détail, précision, immédiateté (ou d'ambiguïté, oscillation, distance) | Un souffle subtil rend le mouvement « réel » |
| Linéaire | Impose un sens de succession dans la séquence par le son synchrone | Un tick régulier crée une progression |
| Vectorisé | Implique et suggère une action future par anticipation et expectation | Un son montant annonce le drop |

### Le son comme agent de liaison

Le son sert d'agent de liaison dans une séquence d'images, apportant unité et cohésion à la structure visuelle par :

- Chevauchements sonores (sound overlaps)
- Son atmosphérique (atmospheric sound)
- Musique non-diégétique (non-diegetic music)

Règle pour l'agent IA : pour une campagne multi-plans, utiliser le même lit sonore (ambiance ou musique) à travers les coupes pour lier les shots. Le son enveloppe les visuels et leur donne une profondeur acoustique .

### Synchrèse vs. synchronisation

| Synchronisation | Synchrèse |
| --- | --- |
| Technique : aligner les timestamps | Perceptif : créer une fusion irrésistible |
| Frame-accurate | Perceptuellement irrésistible |
| « Le son est au bon moment » | « Le son est le mouvement » |

Règle pour l'agent IA : ne pas viser la synchronisation technique (timestamps), mais la synchrèse (fusion perceptive). Le son doit sembler être produit par le mouvement, pas posé sur le mouvement.

## 45. Structuration drill-down : réduction de la charge cognitive par segmentation hiérarchique

La structuration drill-down est une approche de conception de vidéos (data videos, vidéos pédagogiques) qui divise le récit en couches successives de détail pour réduire la charge cognitive extrinsèque .

### Le modèle

Basé sur la théorie de la charge cognitive et la théorie cognitive de l'apprentissage multimédia, le modèle drill-down organise l'information en couches hiérarchiques : vue d'ensemble → détail niveau 1 → détail niveau 2 → etc. .

### Les quatre éléments de médiation

| Élément | Fonction | Effet |
| --- | --- | --- |
| Signalling cues (indices de signalisation) | Surbrillance, pointeurs, highlights | Concentrent l'attention sur les parties importantes, réduisent l'effort de recherche |
| Semantic zooming (zoom sémantique) | Divulgation progressive des données à des niveaux de détail croissants | Évite la surcharge en adaptant la densité d'information à la capacité cognitive |
| Visual anchors (ancres visuelles) | Visuels ou motifs de référence persistants | Gardent le contexte tout au long du récit, préviennent la désorientation |
| Narrative pacing (rythme narratif) | Vitesse contrôlée du flux d'information | Assure que le rythme correspond à la vitesse de traitement nécessaire |

### Le principe de la chaîne causale

```text
Design amélioré → Charge cognitive réduite → Meilleure compréhension
```

Chaque élément de médiation agit sur un maillon de cette chaîne .

### Résultats empiriques

Une expérience en ligne (N = 100) comparant une vidéo drill-down à une baseline plate (sans hiérarchie) a montré :

- Rappel légèrement meilleur avec drill-down (mais pas statistiquement significatif)
- Pas de différence significative en charge cognitive ou compréhension auto-rapportée
- Les commentaires des participants révèlent que la densité visuelle et la livraison time-locked restent le défi principal : « Les graphiques étaient bons pour aider à comprendre, mais c'était beaucoup trop rapide »

### Règle pour l'agent IA

| Situation | Application drill-down |
| --- | --- |
| Vidéo dense (données, chiffres) | Semantic zooming : vue d'ensemble → détail progressif |
| Multi-plans avec contexte | Visual anchors : motif ou élément persistant à travers les coupes |
| Rythme rapide | Narrative pacing : ralentir sur les moments clés, accélérer sur le contexte |
| Éléments multiples | Signalling cues : surbrillance/pointeur sur l'élément actif |
| Vidéo sans audio (sound-off) | Drill-down + signalling + pacing pour compenser l'absence de narration |

## 46. Check-list finale « premium » (fusion ultime)

### Théorie du vecteur de mouvement

- [ ] Vecteur de mouvement dominant (énergie la plus élevée) ?
- [ ] Vecteur d'index (flèches, guidage) en support, pas en concurrent ?
- [ ] Flux rythmique de vitesse (début → progression → climax → fin) ?
- [ ] Mouvement multi-directionnel simultané pour la spatialité 3D ?
- [ ] Montage multi-caméra (pas un plan plat unique) ?

### Synchrèse audio-image

- [ ] Le son fusionne avec le mouvement (pas posé sur l'image) ?
- [ ] Timbre, durée, pic du son correspondent à vitesse, direction, ease du mouvement ?
- [ ] Son de liaison (ambiance/musique) à travers les coupes ?
- [ ] Chevauchements sonores pour lier les shots ?
- [ ] Synchrèse (fusion perceptive) plutôt que synchronisation technique ?

### Structuration drill-down

- [ ] Signalling cues : surbrillance/pointeur sur l'élément actif ?
- [ ] Semantic zooming : vue d'ensemble → détail progressif ?
- [ ] Visual anchors : motif persistant à travers les coupes ?
- [ ] Narrative pacing : rythme adapté à la capacité cognitive ?
- [ ] Drill-down pour les vidéos denses (données, chiffres) ?
- [ ] Compensation sound-off : drill-down + signalling + pacing ?

### Production

- [ ] Audio en couches (VO + musique + SFX)
- [ ] Format adapté (9:16 / 16:9 / 1:1)
- [ ] Version Clean sans texte
- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette)

Résumé : Les savoirs « premium » complémentaires sont la théorie du vecteur de mouvement (hiérarchie mouvement > index > graphique, flux rythmique, multi-directionnel, multi-caméra), la synchrèse audio-image (fusion perceptive irrésistible, son comme agent de liaison, enveloppe acoustique), et la structuration drill-down (signalling cues, semantic zooming, visual anchors, narrative pacing, réduction de la charge cognitive extrinsèque).

## 47. La théorie du spacing : la maîtrise absolue du mouvement

Richard Williams, dans The Animator's Survival Kit, pose une distinction fondamentale que tout agent IA doit intégrer : le timing et le spacing sont deux choses différentes, et le spacing est la moitié la plus difficile à maîtriser .

### Timing vs. Spacing : la distinction critique

| Concept | Définition | Ce qu'il contrôle |
| --- | --- | --- |
| Timing | Le nombre de frames total pour faire une action | La durée et le rythme global |
| Spacing | La distance entre les poses à chaque frame | La vitesse perçue et le poids |

Règle fondamentale : deux animations avec le même timing (même durée totale) mais un spacing différent produisent un mouvement totalement différent . Une pièce peut durer exactement 1 seconde, mais si le spacing est uniforme, le mouvement est mécanique ; si le spacing ease in/out, le mouvement est naturel.

### Le test de la pièce de monnaie

- Williams propose un test simple : filmer une pièce de monnaie qui traverse l'écran en 1 seconde (24 frames) .
- Spacing uniforme : la pièce avance de la même distance à chaque frame → mouvement mécanique, robotique
- Spacing ease out/in : la pièce accélère au début, ralentit à la fin → mouvement naturel, organique
- Même timing, même durée, même distance parcourue — mais le mouvement est radicalement différent .

### Le poids vient du spacing, pas du dessin

« La façon dont un objet se comporte à l'écran, l'effet de poids qu'il donne, dépend entièrement du spacing des poses et non des poses elles-mêmes. Peu importe à quel point un boulet de canon est bien rendu, il ne ressemblera pas à un boulet de canon s'il ne se comporte pas comme tel quand il est animé. »

Règle pour l'agent IA : ne jamais juger un mouvement sur la qualité du dessin ou du rendu. Le spacing est le seul véritable contrôleur du poids et de la crédibilité.

### La personnalité émerge du timing

« Deux dessins d'une tête, le premier montrant une inclinaison vers l'épaule droite, le second vers la gauche avec le menton légèrement relevé, peuvent communiquer une multitude d'idées, entièrement selon le Timing utilisé. Chaque dessin intermédiaire ajouté entre ces deux "extrêmes" donne un nouveau sens à l'action. »

Règle pour l'agent IA : le timing seul peut transformer une action anodine en moment dramatique, comique, mélancolique ou énergique. Avant de choisir un easing, se demander : quelle émotion ce mouvement doit-il porter ?

## 48. Gouvernance de marque par actifs récurrents : les 5 principes de cohérence en vidéo IA

La recherche 2026 sur la cohérence en vidéo générative IA identifie cinq principes de design pour garantir que la marque reste reconnaissable à travers plusieurs générations .

### Le problème fondamental

« La vidéo générative IA rend bon marché la production de nombreuses vidéos courtes, mais par défaut elle ne conserve rien de récurrent : chaque génération est un échantillon frais. »

Règle pour l'agent IA : sans mécanisme explicite de conservation, chaque génération détruit l'identité de marque. La cohérence ne se produit pas par accident.

### Les 5 principes

| Principe | Implémentation | Bénéfice |
| --- | --- | --- |
| 1 · Stocker la marque une fois hors du prompt | Un fichier de référence (couleurs, logo, typo) lu à chaque génération, pas répété dans chaque prompt | Évite la dérive et la surcharge du prompt |
| 2 · Ancrer chaque personnage récurrent à un portrait de référence | Une image de référence unique par personnage, utilisée à chaque génération | Similarité identité-référence améliorée |
| 3 · Rendre les contraintes explicites | Lister les faits requis par shot (costume, prop, lieu) | Rejette les contradictions avant génération |
| 4 · Approuver un still avant de payer pour le mouvement | Valider l'image fixe avant de générer la vidéo | Économise le coût de génération |
| 5 · Garder chaque unité générée courte | Clips de 4 s plutôt qu'un seul de 8 s | Meilleure cohérence temporelle |

### Le principe de « référence ancrée »

« Conditionner chaque shot sur une image de référence partagée du personnage améliore la similarité identité-référence de 0.605 à 0.714 sur 13 briefs, avec des gains sur 12 des 13 briefs. »

Règle pour l'agent IA : ne jamais générer un personnage ou un produit sans image de référence. La référence est le seul garant de la cohérence.

## 49. Typographie cinétique : ergonomie, accessibilité et charge cognitive

La typographie animée (kinetic typography) est un outil clé des interfaces numériques contemporaines, mais elle doit respecter des principes ergonomiques pour équilibrer expressivité, fonctionnalité et confort utilisateur .

### Les mécanismes psychologiques du mouvement typographique

| Mécanisme | Effet | Implication pour l'agent IA |
| --- | --- | --- |
| Attention | Le mouvement capture l'attention | Utiliser le mouvement pour guider vers l'essentiel, pas pour distraire |
| Charge cognitive | Le mouvement peut réduire ou augmenter la charge | Le mouvement doit simplifier, pas complexifier |
| Lisibilité | Le mouvement peut aider ou nuire à la lecture | Le texte en mouvement doit rester lisible à chaque frame |
| Organisation structurelle | Le mouvement structure l'information | Utiliser le mouvement pour hiérarchiser (entrée, emphase, sortie) |

### Les principes ergonomiques

| Principe | Application |
| --- | --- |
| Équilibre expressivité/fonctionnalité | Le mouvement doit servir le message, pas le remplacer |
| Accessibilité WCAG 2.2 | Contraste suffisant, pas de clignotement excessif, alternatives |
| Sensibilité sensorielle | Mouvement doux pour les publics sensibles, pas de surcharge |
| Design universel | Fonctionner pour tous les utilisateurs, y compris avec troubles cognitifs |

### Le principe de la « lisibilité en mouvement »

Règle pour l'agent IA : à chaque frame où le texte est visible, il doit être lisible. Un texte qui n'est lisible qu'à la fin de son animation est un échec ergonomique. Le mouvement doit révéler le texte, pas le cacher.

## 50. Check-list finale « premium » (fusion ultime)

### Spacing (maîtrise absolue)

- [ ] Timing (durée totale) et spacing (distribution des poses) sont distincts et intentionnels ?
- [ ] Le poids est contrôlé par le spacing, pas par le dessin ?
- [ ] Le spacing est ease in/out (pas uniforme) pour un mouvement naturel ?
- [ ] La personnalité du mouvement est délibérée (le timing seul peut transformer l'émotion) ?

### Actifs récurrents (cohérence de marque)

- [ ] La marque est stockée hors du prompt (fichier de référence) ?
- [ ] Chaque personnage est ancré à un portrait de référence ?
- [ ] Les contraintes sont explicites (costume, prop, lieu par shot) ?
- [ ] Un still est approuvé avant de générer le mouvement ?
- [ ] Chaque unité générée est courte (4 s) ?

### Typographie cinétique (ergonomie)

- [ ] Le mouvement guide l'attention (pas de distraction) ?
- [ ] Le mouvement réduit la charge cognitive (pas de surcharge) ?
- [ ] Le texte est lisible à chaque frame (pas seulement à la fin) ?
- [ ] Le mouvement structure l'information (hiérarchie) ?
- [ ] Accessibilité : contraste, pas de clignotement, sensible aux troubles cognitifs ?

### Production

- [ ] Audio en couches (VO + musique + SFX)
- [ ] Format adapté (9:16 / 16:9 / 1:1)
- [ ] Version Clean sans texte
- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette)

Résumé : Les savoirs « premium » complémentaires sont la théorie du spacing (timing ≠ spacing, le poids vient du spacing, la personnalité émerge du timing), les 5 principes de cohérence en vidéo IA (stocker la marque hors du prompt, ancrer les personnages à une référence, contraintes explicites, still avant mouvement, clips courts), et l'ergonomie de la typographie cinétique (le mouvement guide l'attention, réduit la charge cognitive, reste lisible à chaque frame, et respecte l'accessibilité).

## 51. Framework motion : le comportement de marque comme contrat

Un motion framework n'est pas un style guide : c'est un ensemble de principes et de comportements qui définit comment la marque doit se comporter en mouvement, au-delà d'une campagne donnée .

### La distinction critique

| Style guide | Motion framework |
| --- | --- |
| Décrit l'apparence (couleurs, fontes, textures) | Décrit le comportement (vitesse, entrée, révélation, attention) |
| Statique : référence visuelle | Dynamique : règles de mouvement |
| Pour une production | Pour toutes les productions |

Règle pour l'agent IA : un style guide sans motion framework laisse chaque animateur inventer le comportement de la marque. Le motion framework ferme cet espace d'interprétation.

### Les quatre questions du motion framework

Pour traduire une qualité abstraite (confiance, humanité, énergie) en mouvement, il faut répondre à quatre questions :

| Question | Ce qu'elle contrôle |
| --- | --- |
| À quelle vitesse quelque chose doit-il apparaître ? | Durée, easing, tempo |
| Comment doit-il entrer dans le cadre ? | Direction, origine, trajectoire |
| Combien révéler à la fois ? | Densité d'information, séquence |
| Où envoyer l'attention ensuite ? | Hiérarchie, guidage du regard |

### Le principe des « quatre beats »

Un motion framework peut structurer chaque film autour de quatre temps :

| Beat | Fonction |
| --- | --- |
| 1 · Problème | Ouvrir sur un problème relatable |
| 2 · Fonctionnalité | Introduire la feature qui répond |
| 3 · Bénéfice | Connecter à un bénéfice client réel |
| 4 · Marque | Hand over à la marque |

Règle pour l'agent IA : traiter ces quatre beats comme un rythme, pas comme un template rigide. Certains films peuvent atteindre la feature plus vite que d'autres.

### La typographie comme outil narratif principal

Quand les films n'ont pas de voix off, la typographie devient l'outil de storytelling principal :

| Rôle | Police | Fonction |
| --- | --- | --- |
| Message principal | Sans-serif géométrique chaleureux | Lisibilité, ton de marque |
| CTA et détails | Sans-serif technique | Appel à l'action, support |

Règle pour l'agent IA : la manière dont chaque message entre, se pose et passe au suivant définit le rythme du film. Le timing typographique est la narration.

## 52. Génération sonore guidée par le mouvement : le guide sound

Le guide sound est un signal audio synthétique façonné directement par la dynamique de l'objet dans la vidéo. Il sert de signal de contrôle pour le modèle de génération sonore .

### Le principe

« Pour générer un son qui s'aligne précisément avec le mouvement visuel, MoSound construit un guide sound cohérent avec le mouvement — un signal audio synthétisé façonné directement par la dynamique de l'objet dans la vidéo. »

Règle pour l'agent IA : le son n'est pas généré puis synchronisé. Le son est conditionné par le mouvement. Le mouvement est le signal de contrôle.

### Les trois étapes du guide sound

| Étape | Action |
| --- | --- |
| 1 · Segmentation et tracking | Isoler l'objet d'intérêt, suivre son mouvement |
| 2 · Extraction des features | Position, rotation, échelle, vélocité |
| 3 · Mapping motion→son | Vélocité → volume ; X → panning stéréo |

Exemple : « mapper une vélocité croissante au volume produit un son qui devient perceptiblement plus fort à mesure que l'objet accélère ; mapper la position X au panning stéréo crée un effet spatial où le son se déplace entre les canaux gauche et droite. »

### Le problème de la synchronisation traditionnelle

« La synchronisation audio-video précise (directionnalité, vélocité, apparition, disparition, balancement) est critique pour la crédibilité et l'immersion. Pourtant, elle constitue l'aspect le plus fastidieux du design. »

Règle pour l'agent IA : ne pas synchroniser manuellement. Dériver le son du mouvement. Le guide sound garantit la cohérence temporelle et sémantique.

## 53. Mise en scène générative contrôlée : la continuité spatiale

La recherche 2026 sur la vidéo générative IA identifie un facteur décisif pour l'immersion : le niveau de contrôle de la mise en scène (mise-en-scène), de la continuité spatiale et de la trajectoire du sujet .

### Le problème du prompt seul

« Les technologies génératives récentes ont considérablement abaissé les barrières de production vidéo, mais elles révèlent encore des limites pour maintenir la continuité et la stabilité structurelle de l'espace physique à l'écran selon l'intention du créateur. »

Règle pour l'agent IA : un prompt textuel seul ne garantit pas la cohérence spatiale. Il faut un contrôle explicite de la structure.

### Les résultats mesurés

| Niveau de contrôle | Effet |
| --- | --- |
| Prompt textuel seul | Incohérences visuelles, fatigue cognitive |
| Contrôle spatial + trajectoire | Réduction des erreurs visuelles, baisse de la fatigue cognitive |
| Composition intentionnelle | Amélioration de la plausibilité narrative, de l'immersion, de la qualité esthétique |

### La conclusion

« Pour que la vidéo générative IA fonctionne comme une œuvre esthétiquement complète, la planification spatiale et le contrôle intentionnel du créateur doivent jouer un rôle central, plutôt que de s'appuyer uniquement sur le processus de génération probabiliste de l'IA. »

Règle pour l'agent IA : la continuité spatiale n'est pas un détail technique. C'est un prérequis de l'immersion. Chaque plan doit avoir une géométrie intentionnelle, pas une géométrie émergente.

### Les techniques de contrôle

| Technique | Effet |
| --- | --- |
| Multi-reference inputs | Ancrage visuel multiple |
| Trajectory control | Contrôle de la trajectoire du sujet |
| Spatial planning | Structure géométrique intentionnelle |
| Blocking | Placement délibéré des éléments |

## 54. Check-list finale « premium » (fusion ultime)

### Motion framework (comportement de marque)

- [ ] Les quatre questions sont répondues (vitesse, entrée, révélation, attention) ?
- [ ] Les quatre beats sont utilisés comme rythme, pas comme template ?
- [ ] La typographie est l'outil narratif principal (si pas de VO) ?
- [ ] Le motion framework est livré avec les films pour l'équipe interne ?

### Guide sound (son dérivé du mouvement)

- [ ] Le son est conditionné par le mouvement (pas synchronisé après) ?
- [ ] Vélocité → volume, X → panning ?
- [ ] Le guide sound est utilisé comme signal de contrôle ?
- [ ] La synchronisation est dérivée, pas manuelle ?

### Mise en scène générative contrôlée

- [ ] La continuité spatiale est planifiée (pas émergente) ?
- [ ] La trajectoire du sujet est contrôlée ?
- [ ] La composition est intentionnelle (pas probabiliste) ?
- [ ] La fatigue cognitive est réduite par la stabilité spatiale ?

### Production

- [ ] Audio en couches (VO + musique + SFX)
- [ ] Format adapté (9:16 / 16:9 / 1:1)
- [ ] Version Clean sans texte
- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette)

Résumé : Les savoirs « premium » complémentaires sont le motion framework (comportement de marque comme contrat, quatre questions, quatre beats, typographie narrative), le guide sound (son conditionné par le mouvement, vélocité→volume, X→panning, synchronisation dérivée), et la mise en scène générative contrôlée (continuité spatiale planifiée, trajectoire contrôlée, composition intentionnelle, réduction de la fatigue cognitive).

## 55. Brand DNA programmatique : la contrainte déterministe

Le problème fondamental de la vidéo générative IA en contexte de marque est l'écart entre génération probabiliste et exigences déterministes de l'entreprise . Les modèles génératifs « hallucinent » des éléments visuels non approuvés et violent les guidelines d'identité corporelle .

### Le principe du Brand DNA

Un système de Brand DNA extrait automatiquement les paramètres d'identité depuis une URL cible : palettes hex exactes, règles typographiques standardisées, guidelines structurelles . Ces paramètres sont traduits en contraintes programmatiques qui ancrent le pipeline génératif et réduisent l'espace latent des sorties acceptables .

Règle pour l'agent IA : ne pas décrire la marque en prose dans chaque prompt. Extraire les paramètres (hex, typo, structure) et les injecter comme contraintes programmatiques.

### Le résultat mesuré

Un système de contrôle qualité adversarial multi-agents (Director Agent + Brand Safety Agent) a amélioré le taux de générations conformes à la marque de 42% (baseline) à 89% .

Règle pour l'agent IA : la conformité de marque n'est pas une espérance statistique. C'est un résultat de contraintes déterministes.

### Les deux agents de contrôle

| Agent | Rôle | Vérifie |
| --- | --- | --- |
| Director Agent | Critique spatiale et temporelle | Morphing de logo, dégradation de texture, incohérence de frame |
| Brand Safety Agent | Évaluation de politique | Hallucinations typographiques, distorsions géométriques, déviation des hex BrandDNA |

Règle pour l'agent IA : chaque génération doit passer par deux filtres : cohérence visuelle (Director) et conformité de marque (Brand Safety).

## 56. Stabilité par verrouillage d'identité : identity lock et negative cues

Le problème de la dérive d'identité (identity drift) se manifeste par : logos qui se déforment, étiquettes qui se recomposent, silhouettes de produit qui changent subtilement à chaque frame .

### La cause racine

« Les modèles fondationnels essaient de rester cohérents tout en gardant la génération nouvelle. Si nous ne leur disons pas explicitement ce qui ne doit pas changer, le modèle va "gentiment" redessiner les éléments. »

Règle pour l'agent IA : sans identity lock explicite, le modèle improvise. L'improvisation est l'ennemi de la marque.

### Les identity locks universels

| Lock | Formulation |
| --- | --- |
| Silhouette | « Do not change the product silhouette. » |
| Étiquette | « Label text stays readable and unchanged. » |
| Logo | « Logo remains sharp, same shape and placement. » |
| Éléments | « Do not add extra elements. » |
| Couleurs | « Maintain brand colors exactly. » |

### Les negative cues par mode de défaillance

| Mode de défaillance | Negative cue |
| --- | --- |
| Texte/logo | « no garbled text, no distorted typography, no logo morphing, no re-drawing » |
| Style | « no dramatic color shifts » |
| Scène | « no extra objects, no props added, no background changes » |

Règle pour l'agent IA : les negative cues doivent être liés aux modes de défaillance (pattern blockers), pas génériques. « no jitter, no warping, no garbled text, no logo morphing, no added props, no color shift » .

### Le diagnostic symptom → cause → fix

| Symptôme | Cause probable | Correction |
| --- | --- | --- |
| Logo se déforme | Identity lock manquant + trop de mouvement près de l'étiquette | Ajouter locks ; si échec, post-production (mask/track) |
| Étiquette change | Texte non verrouillé | « label layout unchanged, text readable » |

Règle pour l'agent IA : si les contraintes ne suffisent pas, planifier la post-production (overlay texte, mask/track) plutôt que de compter sur la génération .

## 57. Master Reference Assets : l'ancrage multimodal

Le Master Reference Assets est un pack d'actifs de référence (logo final, couleurs approuvées, images de personnage, rendus produit, tone-of-voice, key messaging) qui sert de source de vérité pour l'agent IA .

### Le principe fondamental

« L'exploration s'étend. L'identité s'ancre. Luma permet un branching créatif infini — mais le travail le plus professionnel maintient toujours un centre stable. Vos Master Reference Assets sont ce centre. »

Règle pour l'agent IA : chaque itération doit être ré-ancrée aux Master Reference Assets. Sans ré-ancrage, la dérive s'accumule.

### Le problème des chaînes d'itération

« Erreur commune : Version 1 → tweak, Version 2 → tweak, Version 3 → tweak... À la Version 6, le personnage ne correspond plus à l'original. »

Règle pour l'agent IA : tous les quelques itérations, réaffirmer : « Reconfirm against Master Reference Assets. » Cela réinitialise la dérive .

### Le protocole d'ancrage

| Étape | Action |
| --- | --- |
| 1 · Créer le pack | Logo, couleurs, personnages, produit, tone, messaging — clairement étiquetés |
| 2 · Définir l'immovable | Ce qui peut changer (lumière, fond, angle) vs ce qui ne peut pas (visage, logo, typo, produit) |
| 3 · Ancrer chaque itération | « Use the Master Reference character. Preserve logo placement. Maintain exact product dimensions. » |
| 4 · Ré-ancrer périodiquement | Tous les quelques itérations, « Reconfirm against Master Reference Assets » |
| 5 · Ancrer à travers les modalités | Image→Vidéo, Vidéo→Stylisé, Static→Animated : toujours ré-ancrer |

### Le principe de protection à l'échelle

« Quand vous générez de grands lots (20 hooks, 10 variantes vidéo, 5 versions tonales), gardez l'identité de marque cohérente en référençant : messaging approuvé, tone guidelines, visual system. L'échelle doit multiplier la portée — pas multiplier l'incohérence. »

Règle pour l'agent IA : à grande échelle, l'ancrage devient plus critique, pas moins.

## 58. Check-list finale « premium » (fusion ultime)

### Brand DNA programmatique

- [ ] Les paramètres de marque sont extraits (hex, typo, structure), pas décrits en prose ?
- [ ] Les contraintes sont injectées comme contraintes programmatiques ?
- [ ] Chaque génération passe par deux filtres : Director (cohérence) + Brand Safety (conformité) ?

### Identity lock & negative cues

- [ ] Silhouette verrouillée ?
- [ ] Étiquette verrouillée (lisible, inchangée) ?
- [ ] Logo verrouillé (sharp, même forme, même placement) ?
- [ ] Couleurs verrouillées (exactes) ?
- [ ] Negative cues liés aux modes de défaillance (pas génériques) ?
- [ ] Si contraintes insuffisantes : post-production planifiée ?

### Master Reference Assets

- [ ] Pack créé (logo, couleurs, personnages, produit, tone, messaging) ?
- [ ] Immovable défini (ce qui peut vs ne peut pas changer) ?
- [ ] Chaque itération ancrée aux Master References ?
- [ ] Ré-ancrage périodique (tous les quelques itérations) ?
- [ ] Ancrage multimodal (Image→Vidéo, Static→Animated) ?
- [ ] Échelle : l'ancrage devient plus critique, pas moins ?

### Production

- [ ] Audio en couches (VO + musique + SFX)
- [ ] Format adapté (9:16 / 16:9 / 1:1)
- [ ] Version Clean sans texte
- [ ] Produit reconnaissable (forme, logo, couleurs, étiquette)

Résumé : Les savoirs « premium » complémentaires sont le Brand DNA programmatique (extraction des paramètres hex/typo/structure, contraintes déterministes, double filtre Director + Brand Safety, 42%→89% de conformité), le verrouillage d'identité (identity lock explicite, negative cues par mode de défaillance, diagnostic symptom→cause→fix, post-production en dernier recours), et les Master Reference Assets (pack de source de vérité, immovable défini, ré-ancrage périodique, ancrage multimodal, l'échelle multiplie l'incohérence sans ancrage).


> **Règle du dépôt Directive_MotionDesign :** sauf demande explicite contraire de l'utilisateur pour une production précise, le format de livraison vidéo par défaut est TikTok vertical 9:16 (1080 × 1920). Les formats 16:9, 1:1 ou 4:5 décrits dans ce document sont des possibilités techniques, pas des formats de livraison par défaut. Vérifier le ratio réel de l'export.
