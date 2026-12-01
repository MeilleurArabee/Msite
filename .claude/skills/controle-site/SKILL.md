---
name: controle-site
description: Contrôle avant toute mise en ligne d'astelsia.fr ou d'un site client : pages, téléphone, erreurs, fichiers manquants, données structurées, fluidité, captures. À utiliser avant chaque « mets en ligne » et à chaque livraison.
---
# Contrôle avant mise en ligne (toujours le même)
**En une commande (1/12) : `node tools/controle.js`** depuis la racine du site (branche ou copie de main) : 7 pages × PC + iPhone 13, erreurs JS, fichiers manquants, données Google valides, rien de recouvert, puis audit Google (skill seo) ; doit finir par « aucun problème » (code 1 sinon). Les étapes ci-dessous restent pour le parcours à la main et les captures.
1. Servir le dossier en local (python3 -m http.server) ; Playwright (déjà installé) en PC 1440×900 et iPhone 13 (390×844).
2. Pour chaque page : aucune erreur JavaScript (pageerror), aucune réponse ≥ 400 (fichiers manquants), défilement complet (images chargées).
3. Données structurées : chaque bloc ld+json se lit (JSON valide), types attendus (FAQPage, ProfessionalService/LocalBusiness, BreadcrumbList).
4. Parcours clés : taper un nom dans le simulateur → maquette ; « Je veux ce site » → message WhatsApp complet ; liens du menu et du pied de page ; appel et itinéraire sur téléphone.
5. Animations : images par seconde mesurées (requestAnimationFrame 5 s) ; prefers-reduced-motion respecté.
6. Captures PC + téléphone montrées au gérant AVANT publication ; publier sur main seulement après « mets en ligne » (méthode : worktree depuis origin/main, copier les fichiers de la branche, nouveau/index.html → index.html sans noindex, puis `python3 tools/sitemap.py` dans la copie de main après le commit des pages, et un 2e commit pour le plan du site).
7. Après publication : vérifier que main contient le commit, rappeler la demande d'indexation Search Console des nouvelles pages.
