# claude-seo chez Astelsia (branché le 1/12, demande du gérant)

- Source : github.com/AgriciDaniel/claude-seo, commit b209a09 (v2.7.1), licence MIT (voir LICENSE, crédit à AgriciDaniel). Relu avant installation : pas de télémétrie, aucun envoi de données sans clé API fournie par nous.
- Gardé : seo (chef d'orchestre) + 15 parties utiles à des commerces de proximité (audit, technique, schema, geo/IA, local, maps, page, contenu, brief, sitemap, plan, images, agentic, google, sxo) et 12 agents. Écarté : e-commerce, Shopify, hreflang, DataForSEO, PostHog, Bing, backlinks payants, pages « programmatiques » (risque de pages copiées-collées pénalisées), génération d'images, hooks.
- Dans ce dépôt, `${CLAUDE_PLUGIN_ROOT}` = `.claude/skills/seo` : lancer les scripts avec `python3 .claude/skills/seo/scripts/<script>.py` (dépendances : `pip install -r` des paquets cités dans le SKILL.md, à la demande).
- Les règles d'Astelsia priment : réponses vraies, jamais de promesse de 1re place, jamais de texte caché « pour l'IA », jamais de faux avis, pas de page générée en masse. Économie de l'abonnement : lancer une partie précise (ex. /seo local, /seo geo), pas les 20 agents à la fois.
- Mise à jour : relire le dépôt source avant de reprendre une nouvelle version (jamais automatique).
