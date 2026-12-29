# PRODUCTION — formulaire de demande

> **Instruction pour l'agent IA qui lit ce fichier.** Ne commence aucune production. Ta toute première action est d'afficher le formulaire ci-dessous **sous forme de formulaire cliquable** (règle obligatoire ci-après). Ne pose pas d'autre question avant. Applique ensuite les règles de « Après la réponse ».

## RÈGLE OBLIGATOIRE — formulaire cliquable

1. **Affiche un formulaire interactif** dans la conversation, où le producteur répond en cliquant. Ne recopie pas le formulaire en texte.
2. **Toutes les questions 1 à 15** y figurent, dans l'ordre, avec les mêmes choix.
3. **Choix fermés** : un bouton par option, un seul choix par question, l'option ✅ marquée « conseillé ».
4. **Réponses libres** (1, 8, 10, 11) et chaque choix « Autre » : un champ de saisie. **Pièces jointes** (13) : un bouton d'ajout de fichier.
5. **Deux boutons en bas** : « Envoyer mes choix » et « Parfait pour tout ».
6. **Envoi** : les réponses reviennent dans la conversation en un seul message ; une ligne sans réponse prend l'option ✅.
7. **Seule exception** : si ton outil ne permet aucun formulaire cliquable, dis-le en une phrase, puis affiche le formulaire en texte.

**Lecture obligatoire avant de produire :** `AGENTS.md`, `AI_SYSTEM/REGISTRE_DES_REGLES.md` et `AI_SYSTEM/DIRECTIVE_REALISME_ET_REACTIVITE.md`. Après la réponse au formulaire, citer les fichiers réellement lus ; signaler tout fichier inaccessible.

**Qualité obligatoire (R-VIRAL, dans `AGENTS.md`) :** recherche des tendances avant de créer ; caméra, transitions, typographie cinétique et illustrations animées. Jamais de simple texte sur fond simple.

---

## FORMULAIRE — réponds en une ligne

**COMMENT RÉPONDRE :** écris le numéro et ta lettre (ex. `2A 3B 6C`), ou écris ta réponse. Écris **parfait** (ou « fais le bon choix ») pour une ligne, ou **parfait pour tout** : l'agent prend l'option ✅ recommandée et lance la production. Seul le thème (n° 1) doit venir de toi ; sans réponse, l'agent choisit un thème dans l'univers Mister Design (design, IA, publicité) et le dit.

### 🔴 INDISPENSABLE

**1. Thème de la vidéo** — écris-le en une phrase. *(Ex. : Comprendre les skills en 5 étapes)*

**2. Durée (CTA compris)**
- A ✅ 30 secondes — recommandé : meilleure rétention sur TikTok
- B 60 secondes — plus de contenu, rappels d'abonnement toutes les 30 s
- C Autre : …

**3. Voix off**
- A ✅ Pas encore d'audio : produis directement la version HTML et donne-moi le texte de voix off (accroche en 2 variantes) ; j'enverrai l'audio plus tard — recommandé
- B J'ai déjà l'audio, je le joins : utilise-le tel quel
- C Génère la voix toi-même (voix de synthèse, non écoutée par l'agent)
- D Sans voix off

### 🟠 IMPORTANT

**4. Objectif**
- A ✅ Expliquer (éduquer)
- B Convaincre / vendre
- C Faire réagir et partager
- D Faire s'abonner

**5. Public**
- A ✅ Débutants francophones
- B Entrepreneurs et commerçants
- C Jeunes et créateurs
- D Autre : …

**6. Ton**
- A ✅ Marketing énergique
- B Sérieux et professionnel
- C Humoristique
- D Inspirant

**7. Style visuel**
- A ✅ Libre : l'agent choisit selon le thème, ouverture brutale, couleurs vives
- B Couleurs de la marque (bleu et orange)
- C Autre : …

**8. Message clé à retenir** — écris une phrase, ou `parfait` : l'agent le déduit du thème.

**9. Livraison**
- A ✅ HTML jouable d'abord, MP4 professionnel après ma validation
- B MP4 direct

### 🟢 FACULTATIF

**10. Textes à afficher mot pour mot** : … *(vide = l'agent rédige)*

**11. Chiffres ou faits à utiliser** : … *(vide = aucun chiffre inventé)*

**12. Musique**
- A ✅ Libre : nappe synthétisée par l'agent
- B Fournie en pièce jointe
- C Aucune

**13. Autres pièces jointes** : … *(vide = aucune)*

**14. Exceptions pour cette vidéo seulement**
- A ✅ Aucune
- B Sans portrait / sans réactions
- C Autre format ou autre exception : …

**15. Langue**
- A ✅ Français
- B Autre : …

---

## APRÈS LA RÉPONSE (consignes pour l'agent)

1. **Équivalences.** `parfait`, `fais le bon choix`, une ligne laissée vide ou `passe` = prendre l'option ✅ recommandée de cette ligne, et la déclarer dans le récapitulatif. `parfait pour tout` = toutes les options ✅.
2. **Récapitulatif.** Écris en 5 lignes au plus les choix retenus (dont ceux pris par défaut), puis **lance la production sans redemander de confirmation**. Ne repose une question que si une ressource indispensable manque (R-ID).
3. **Voix off (R-VOIX).** Sans audio, commence toujours la production : livre la version HTML complète avec le texte de voix off à enregistrer (ElevenLabs ou autre), puis attends la réponse. N’en génère jamais sans la ligne 3C ou une demande explicite. Dès réception de l’audio, recale sur lui.
4. **Accroche (R-HOOK).** Voix et ouverture visuelle frappent dès la première seconde.
5. **Ressources (R-RESS).** Lis logo, portrait et réactions dans ce dépôt, sans pièce jointe : `Les Logos/`, `Photo du producteur ou  tu peux proposer/`, `Reactions_producteur/`.
6. **Méthode.** Applique le skill `production-video-misterdesign` s'il est disponible, sinon `AI_SYSTEM/REGLES_PERMANENTES.md` et `AI_SYSTEM/REGISTRE_DES_REGLES.md`. Un seul agent, trois passes (concevoir, produire, contrôler), rapport final avec preuves, contrôles non faits et limites. **Avant de coder, lis et applique** `AI_SYSTEM/DIRECTIVE_REACTIONS_PRODUCTEUR.md` §8 (style du CTA, R-CTAV) et `AI_SYSTEM/DIRECTIVE_MISE_EN_PAGE_VIDEO.md` (R-PAGE, R-TEL).
7. **Dépôt (R-GIT).** Ne jamais écrire sur `main`, ne jamais fusionner. Toute modification du dépôt passe par une branche dédiée et la validation du producteur.
8. **Session sans le producteur présent.** Prends les options ✅ pour toutes les lignes, dis-le en tête du rapport, et applique R-VOIX : sans audio, livre le HTML et le texte, puis attends.
