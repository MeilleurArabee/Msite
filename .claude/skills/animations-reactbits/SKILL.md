---
name: animations-reactbits
description: Ajouter des animations de qualité (texte, apparition, cartes, galeries, fonds animés) au site Astelsia ou aux sites clients, en adaptant les effets de React Bits (github.com/DavidHDev/react-bits) sans React, sans perte de fluidité. À utiliser dès que le gérant parle d'animations, d'effets, de « plus quali », de wow, ou cite un effet de reactbits.dev.
---

# Animations React Bits chez Astelsia (branché le 1/12)

Source : github.com/DavidHDev/react-bits (commit 8252a56), environ 186 effets, démos en direct sur reactbits.dev.
Licence : MIT + Commons Clause. Permis : utiliser et modifier les effets DANS notre site et dans les sites qu'on vend.
Interdit : vendre ou distribuer les effets eux-mêmes (pack, modèle, effet seul), même adaptés. Garder la mention
« Adapté de React Bits (github.com/DavidHDev/react-bits), © David Haz, MIT + Commons Clause » en commentaire dans chaque fichier adapté.
Ne jamais copier la bibliothèque entière dans un dépôt : seulement les effets utilisés.

## Méthode (dans l'ordre)
1. Choisir dans `catalogue.md` (ou les noms donnés par le gérant). Lire le code source : cloner le dépôt EN LECTURE SEULE
   hors du projet (`git clone --depth 1 https://github.com/DavidHDev/react-bits <scratchpad>/ext-reactbits`), version `src/ts-default/<Catégorie>/<Nom>/`.
   Ne rien exécuter depuis ce dossier (pas de npm install dedans).
2. Adapter SANS React : garder exactement le moteur de rendu de l'original (CSS transforms/animations, Canvas, WebGL, GSAP, OGL, Three.js)
   et ses valeurs par défaut ; remplacer seulement le « branchage » React (useEffect/useRef/état) par du JS simple
   (IntersectionObserver, requestAnimationFrame, écouteurs). Un fichier par effet dans `assets/effets/<nom>.js` (+ `.css`).
3. Bibliothèque nécessaire (GSAP, OGL, Three.js, Motion) : DEMANDER au gérant avant de l'ajouter ; la servir depuis le dépôt
   (pas de CDN, à cause de la politique de sécurité du site) avec sa licence.
4. Mesurer, ne jamais promettre : même réglage côte à côte (original reactbits.dev / notre version), images par seconde
   enregistrées avec Playwright (requestAnimationFrame sur 5 s) sur PC et en mode téléphone (iPhone 13). Objectif : le maximum
   de l'écran (60 i/s, 120 sur iPhone récent). Si notre version est moins fluide, même un peu : corriger ou ne pas l'utiliser.
5. Règles Astelsia : `prefers-reduced-motion` = effet coupé ou figé ; pas d'animation en boucle infinie qui distrait
   (unslop) sauf un fond très lent validé par le gérant ; pas de lueurs violettes « trop IA » ; une seule pièce forte par écran ;
   site épuré (« rangé comme Pinterest ») ; captures téléphone + PC montrées avant toute mise en ligne.
6. Pour les sites clients : un effet bien choisi peut être un argument de la formule Signature.

## Correspondance des dépendances vues dans React Bits
- `motion/react` (≈30 effets) → réécrire en CSS/Web Animations API ou GSAP.
- `gsap`, `gsap/ScrollTrigger` (≈26) → GSAP tel quel (gratuit, demander avant de l'ajouter).
- `ogl` (≈10), `three` (≈6) → la même bibliothèque, code de shader inchangé.
