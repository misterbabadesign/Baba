# DIRECTIVE TYPOGRAPHIQUE ET CHROMATIQUE — MOTION DESIGN

**Document de référence obligatoire — Version consolidée**
**Applicable à toutes les productions vidéo, storyboards, scripts d'animation et recommandations de motion design.**

---

## SOMMAIRE

1. Périmètre et force obligatoire
2. Bibliothèque typographique obligatoire
3. Règles de mise en œuvre typographique
4. Animation typographique — principes
5. Système chromatique — principe fondamental
6. Palette de référence à 5 rôles
7. Règles de couleur par typographie
8. Couleur et animation
9. Couleur et fond vidéo
10. Cohérence de marque
11. Checklist de validation avant rendu
12. Points à valider par le client

---

## 1. Périmètre et force obligatoire

Le présent document constitue une **directive obligatoire**. Toute production vidéo, tout storyboard, tout script d'animation et toute recommandation de motion design doit s'y conformer strictement.

En cas de conflit entre une demande ponctuelle et la présente directive, **la directive prime**, sauf validation écrite contraire de la direction artistique.

---

## 2. Bibliothèque typographique obligatoire

### 2.1 Familles prioritaires

| Police | Graisse | Usage assigné |
|---|---|---|
| **Montserrat** | ExtraBold | Titres principaux, accroches, hooks |
| **Poppins** | ExtraBold | Titres publicitaires, animations dynamiques |
| **Inter** | Bold / Medium | Informations, textes professionnels, sous-titres |
| **Oswald** | Bold | Titres condensés, messages percutants |
| **Manrope** | Bold | Design premium, interfaces, endorsements |

### 2.2 Familles complémentaires (à valider)

| Police | Usage proposé |
|---|---|
| **Bebas Neue** | Chiffres, promotions, prix |
| **DM Sans** | Corps de texte long |
| **Space Grotesk** | Accents tech, data, labels |

### 2.3 Polices interdites

- Comic Sans, scripts décoratifs, polices système par défaut.
- Tout étirement horizontal ou vertical non intentionnel.
- Toute police non listée sans validation préalable.

---

## 3. Règles de mise en œuvre typographique

### 3.1 Hiérarchie

- **Maximum 3 familles par séquence** : 1 pour le hook, 1 pour le soutien, 1 pour l'information.
- **Contraste de graisse** : ExtraBold pour l'accroche, Medium pour la lecture. Jamais l'inverse.

### 3.2 Réglages

- **Tracking** : serré sur les ExtraBold (–2 à –4 %), neutre sur Inter.
- **Casse** : MAJUSCULES pour Oswald/Bebas en titre condensé ; Title Case pour Montserrat/Poppins.
- **Interlignage** : 1,1 à 1,2 pour les titres ; 1,4 à 1,5 pour le corps de texte.

### 3.3 Tailles minimales

- Titre principal : ≥ 48 px (référence 1920×1080).
- Sous-titre : ≥ 28 px.
- Mention légale : ≥ 18 px, jamais en dessous.

---

## 4. Animation typographique — principes

### 4.1 Kinetic type

- **Entrée par masque (wipe)**, scale-in avec easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Jamais de linéaire brut** — toujours un easing intentionnel.

### 4.2 Stagger

- **40 à 80 ms par lettre ou par mot** selon la vitesse du spot.

### 4.3 Overshoot

- **3 à 6 % maximum** sur les ExtraBold — au-delà, effet amateur.

### 4.4 Durée d'affichage

- **Minimum 1,2 s de lecture stable** pour tout texte informatif.
- **Minimum 0,8 s** pour un mot-clé accroche.

### 4.5 Synchronisation

- Chaque apparition typographique est **calée sur un accent sonore ou un beat**.
- Aucune apparition typographique sans contrepartie sonore.

---

## 5. Système chromatique — principe fondamental

**Le contraste prime sur l'esthétique.**

### 5.1 Ratios de contraste minimaux (WCAG)

| Contexte | Ratio minimum | Application |
|---|---|---|
| Titres ExtraBold (Montserrat, Poppins) | **3:1** | Grands corps, tolérance motion |
| Textes informatifs (Inter Medium) | **4,5:1** | Lisibilité obligatoire |
| Sous-titres / mentions légales | **7:1** | AAA recommandé |
| Texte sur vidéo / image animée | **4,5:1 + voile ou ombre portée** | Jamais de texte nu sur fond mouvant |

**Interdit absolu** : texte clair sur fond clair sans séparation (scrim, outline, drop shadow, plaque).

---

## 6. Palette de référence à 5 rôles

Chaque production utilise **maximum 5 rôles chromatiques**, jamais plus.

| Rôle | Fonction | Exemple hex (à adapter à la marque) |
|---|---|---|
| **Couleur primaire** | Titres principaux, hooks, CTA | `#0A0A0A` (noir profond) ou couleur de marque |
| **Couleur d'accent** | Mots-clés, chiffres, soulignements | `#FF3B30` / `#FFC300` / `#00D1FF` (1 seul accent par spot) |
| **Couleur de soutien** | Sous-titres, textes secondaires | `#4A4A4A` (gris 70 %) |
| **Couleur de fond** | Arrière-plan dominant | `#FFFFFF` ou `#0D0D0D` |
| **Couleur neutre** | Filets, séparateurs, mentions | `#B0B0B0` |

### 6.1 Règle du 60-30-10

- **60 %** : fond.
- **30 %** : primaire / texte.
- **10 %** : accent maximum.

L'accent ne dépasse **jamais 10 % de la surface typographique**.

---

## 7. Règles de couleur par typographie

### 7.1 Montserrat ExtraBold / Poppins ExtraBold (titres)

- **Couleur pleine uniquement** — pas de dégradé sur ExtraBold (perte de lisibilité des contreformes).
- **Contraste maximal** avec le fond : noir sur blanc, blanc sur noir, ou couleur de marque sur fond neutre.
- **Outline** : autorisé uniquement en 2–4 px, jamais en dessous.
- **Ombre portée** : `0 4px 12px rgba(0,0,0,0.25)` max, jamais de glow coloré sur ExtraBold.

### 7.2 Oswald Bold (titres condensés)

- **Autorisé en aplat** ou en **bicolore** (mot dans la couleur d'accent).
- **Interdit** : dégradé multi-teintes, effets métalliques, chrome.

### 7.3 Inter Bold / Medium (informations)

- **Toujours en couleur neutre ou primaire adoucie** — jamais en couleur d'accent (réservé aux hooks).
- **Opacité** : 100 % pour le corps, 70–80 % pour les mentions secondaires.

### 7.4 Manrope Bold (design premium)

- **Palette restreinte** : noir, blanc, un gris, un accent.
- **Interdit** : plus de 2 couleurs par écran en Manrope.
- **Fond recommandé** : noir profond `#0D0D0D` ou blanc cassé `#FAFAFA` (jamais blanc pur pour le premium).

---

## 8. Couleur et animation

- **Changement de couleur** : jamais de transition chromatique sur un texte en mouvement (clignotement = amateur). La couleur est **stable pendant toute la durée d'affichage**.
- **Révélation par masque** : le texte est révélé dans sa couleur finale dès la première frame — pas de "color fill" progressif sauf effet signature explicitement validé.
- **Flash accent** : autorisé 1 frame max sur un mot-clé, jamais sur un texte informatif.
- **Synchronisation** : un changement de couleur de texte = un accent sonore (beat, whoosh, impact).

---

## 9. Couleur et fond vidéo

| Situation | Règle |
|---|---|
| Texte sur vidéo mouvante | **Scrim obligatoire** (voile noir 40–60 % ou dégradé) + contraste 4,5:1 |
| Texte sur photo | **Plaque de couleur** ou **bande** derrière le texte |
| Texte sur fond animé | Fond désaturé ou flouté derrière la zone typographique |
| Texte sur split-screen | Couleur de fond unie par panneau, texte en contraste |

**Interdit** : texte posé directement sur une image chargée sans traitement.

---

## 10. Cohérence de marque

- **1 seule couleur d'accent typographique par spot** — jamais deux accents concurrents pour les mots-clés, chiffres, CTA ou textes mis en évidence.
- **Exception de marque validée :** l'arc orange du cadre circulaire du portrait producteur (cercle clair + arc orange, tête dépassant du cercle), défini par R-REACT/R-AVATAR, est un élément structurel fixe de l'identité visuelle. Il est conservé tel quel et ne compte pas comme une deuxième couleur d'accent typographique. Cette exception ne permet pas d'utiliser l'orange ailleurs comme accent supplémentaire : les textes et autres éléments d'accent conservent une seule couleur choisie pour le spot.
- **La couleur d'accent typographique est réservée aux mots-clés** : chiffres, CTA, bénéfice principal. Elle ne colore jamais un paragraphe entier.
- **Couleur de marque = couleur primaire** : si la marque impose une charte, elle prime sur la palette par défaut, mais le ratio de contraste reste non négociable.
- **Mode sombre / clair** : chaque production doit être testée dans les deux modes si diffusion multi-support.

---

## 11. Checklist de validation avant rendu

- [ ] Contraste texte/fond ≥ 4,5:1 (vérifié au colorimètre)
- [ ] Maximum 5 rôles chromatiques
- [ ] 1 seul accent typographique, ≤ 10 % de surface (arc orange du cadre portrait R-REACT/R-AVATAR exclu du décompte)
- [ ] Aucun dégradé sur ExtraBold
- [ ] Scrim présent sur tout texte au-dessus d'une vidéo
- [ ] Couleur stable pendant l'animation du texte
- [ ] Testé en mode sombre ET clair
- [ ] Conforme à la charte de marque si existante
- [ ] Maximum 3 familles typographiques par séquence
- [ ] Durée de hold ≥ 1,2 s pour tout texte informatif
- [ ] Synchronisation sonore vérifiée pour chaque apparition typographique
- [ ] Tailles minimales respectées (titre ≥ 48 px, sous-titre ≥ 28 px, mention ≥ 18 px)

---

## 12. Points à valider par le client

1. **Couleur de marque officielle** (hex) à intégrer comme primaire ou accent ?
2. **Palette imposée** par la charte existante, ou liberté sur la palette par défaut ?
3. **Mode dominant** : dark, light, ou les deux ?
4. **Contraintes de diffusion** (TV, réseaux, affichage) imposant des profils colorimétriques (sRGB, Rec.709, P3) ?
5. **Validation de la fin du point 2.1** : usage exact de **Manrope Bold** (« design premi… » — directive initiale tronquée).
6. **Validation des familles complémentaires** (Bebas Neue, DM Sans, Space Grotesk).

---

## ANNEXE — RÉSUMÉ EXÉCUTIF EN 10 RÈGLES

1. **3 familles maximum** par séquence — Montserrat, Poppins, Inter, Oswald, Manrope en priorité.
2. **ExtraBold pour les hooks, Medium pour la lecture** — jamais l'inverse.
3. **Contraste ≥ 4,5:1** — non négociable.
4. **5 rôles chromatiques maximum** — 60 % fond, 30 % texte, 10 % accent.
5. **1 seul accent par spot** — réservé aux mots-clés.
6. **Aucun dégradé sur ExtraBold.**
7. **Scrim obligatoire** sur tout texte au-dessus d'une vidéo.
8. **Couleur stable** pendant l'animation — pas de clignotement.
9. **Hold ≥ 1,2 s** pour tout texte informatif.
10. **Synchronisation sonore obligatoire** pour chaque apparition typographique.

---

*Fin du document — Version 1.0 — Applicable immédiatement.*