#!/usr/bin/env python3
"""Astelsia : la page « Vos questions » (astelsia.fr/questions/), pour Google et son IA (1/12, demande du gérant :
« le plus de questions possible répondues, et qui nous ramènent vers nous »).
Règles : réponses VRAIES (aucun chiffre inventé, aucune promesse de 1re place), la 1re phrase répond directement,
puis le détail et ce que fait Astelsia. Une seule source : la liste QUESTIONS ci-dessous ; relancer ce script après modification.
Sortie : questions/index.html (+ données structurées FAQPage)."""
import html, json, os, re

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
URL = "https://astelsia.fr/questions/"

# (thème, [(question, réponse en HTML simple)])
QUESTIONS = [
    ("Prix et paiement", [
        ("Combien coûte un site internet pour un commerce ?",
         "Le plus souvent entre quelques centaines et quelques milliers d’euros, selon le nombre de pages et les fonctions (réservation, commande en ligne). "
         "Chez Astelsia, les prix sont fixes et annoncés à l’avance : 149,90&nbsp;€ en une fois, ou 19,90&nbsp;€ par mois sans engagement, pour nos 3 premiers commerçants (puis 249,90&nbsp;€ ou 24,90&nbsp;€ par mois). "
         "Et vous voyez d’abord <a href=\"/maquette/\">votre maquette, offerte</a>."),
        ("Pourquoi les prix varient-ils autant d’un prestataire à l’autre ?",
         "Parce qu’ils n’incluent pas les mêmes choses : le temps passé, le sur-mesure, l’hébergement, le nom de domaine, les retouches et le suivi. "
         "Comparez toujours ce qui est écrit sur le devis. Chez Astelsia, tout y est noté : ce qui est inclus, les retouches, et ce qui reste à votre charge."),
        ("Y a-t-il des frais cachés ou un abonnement obligatoire ?",
         "Non. Vous choisissez : payer le site une seule fois, au prix annoncé (le seul coût régulier est alors votre nom de domaine, environ une dizaine d’euros par an pour un .fr, à votre nom), "
         "ou le payer au mois, sans engagement, avec l’hébergement, le nom de domaine et les petites modifications compris. Au mois, le site est à vous après 12 mois."),
        ("Comment se passe le paiement ?",
         "Rien à payer avant : vous payez quand votre site est prêt et qu’il vous plaît. En une fois, par carte ou par virement (ou en 3 fois sans frais) ; au mois, le premier mois à la mise en ligne, puis chaque mois. Votre site passe alors sur votre nom de domaine. "
         "Astelsia est une entreprise individuelle française, avec un SIRET (132&nbsp;960&nbsp;097&nbsp;00013) écrit sur chaque devis et chaque facture."),
        ("Et si le site ne me plaît pas ?",
         "Vous validez la maquette avant la création, puis vous avez deux séries de retouches. "
         "Vous ne payez qu’à la fin, si le site vous plaît : s’il ne vous plaît pas, vous ne payez rien."),
        ("Puis-je voir mon site avant de m’engager ?",
         "Oui. Sur <a href=\"/maquette/\">astelsia.fr/maquette</a>, vous tapez le nom de votre commerce et votre maquette se dessine en direct, sur ordinateur et téléphone. "
         "C’est offert, sans inscription, et rien n’est enregistré."),
    ]),
    ("Google et visibilité", [
        ("Un site m’aide-t-il vraiment à être trouvé sur Google ?",
         "Oui. Quand quelqu’un cherche « coiffeur » ou « pizzeria » suivi d’une ville, Google montre des fiches et des sites : un site clair à votre nom vous donne une place de plus. "
         "Les sites Astelsia sont pensés pour ça : rapides, parfaits sur téléphone, avec vos horaires, vos prix et votre adresse écrits clairement."),
        ("Combien de temps faut-il pour apparaître sur Google ?",
         "Sur le nom de votre commerce, souvent quelques jours. Sur une recherche plus large (« coiffeur + votre ville »), cela prend plus de temps et dépend de la concurrence autour de vous. "
         "Un site soigné et une fiche Google bien remplie accélèrent les choses."),
        ("Quelqu’un peut-il me garantir la première place sur Google ?",
         "Non, et méfiez-vous de ceux qui la promettent : personne ne contrôle le classement de Google. "
         "Ce qui marche, c’est un site clair, une fiche Google complète et de vrais avis. C’est ce que nous faisons, sans promesse impossible."),
        ("Comment apparaître sur Google Maps ?",
         "Avec une fiche Google Business Profile, gratuite, à créer au nom de votre commerce. "
         "Votre site s’y relie : les clients passent de la carte à vos prestations, vos photos et votre téléphone. Nous vous expliquons comment la remplir."),
        ("Mon site peut-il être cité par l’IA de Google ou par les assistants ?",
         "Les assistants s’appuient sur des pages claires, où les informations sont écrites noir sur blanc : horaires, prix, adresse, ce que vous proposez. "
         "C’est exactement la façon dont nous construisons nos sites, avec en plus des données structurées que Google lit directement."),
        ("Comment avoir plus d’avis Google ?",
         "En les demandant au bon moment, après une bonne expérience, avec un lien direct ou un QR code au comptoir. "
         "N’achetez jamais d’avis : c’est interdit et Google les supprime. Avec chaque site, Astelsia vous offre un flyer avec QR code vers votre site."),
    ]),
    ("Réseaux et plateformes", [
        ("J’ai déjà une page Facebook ou Instagram, ai-je besoin d’un site ?",
         "Les deux se complètent. Facebook et Instagram servent à votre actualité ; le site est votre vitrine : il vous appartient, il est trouvé sur Google "
         "et il se lit sans compte, sans algorithme ni publicité d’un concurrent à côté. Nous ajoutons bien sûr les liens vers vos réseaux."),
        ("Je suis sur Planity ou Treatwell : à quoi sert un site ?",
         "Planity, c’est votre carnet de rendez-vous ; le site, c’est votre vitrine sur Google, sans les autres salons à côté, "
         "qui donne envie aux clientes et les envoie directement réserver sur votre Planity."),
        ("Je suis sur Uber Eats ou Deliveroo : ai-je besoin d’un site ?",
         "Les plateformes de livraison prennent une commission sur chaque commande et montrent vos concurrents juste à côté de vous. "
         "Votre site présente votre carte et vos horaires, renvoie vers vos plateformes. La commande en ligne en direct, sans commission, se fait sur devis."),
        ("Site ou fiche Google : par quoi commencer ?",
         "Par la fiche Google, gratuite : c’est elle qui s’affiche sur Maps. Le site vient ensuite la compléter avec tout ce qu’une fiche ne montre pas bien : "
         "vos prestations détaillées, vos photos, votre histoire, et vos boutons pour appeler, réserver ou commander."),
    ]),
    ("Contenu du site", [
        ("Que doit contenir le site d’un commerce ?",
         "Ce que vos clients cherchent, dans cet ordre : vos prestations ou votre carte avec les prix, vos horaires, l’adresse et l’itinéraire, "
         "un bouton pour appeler, des photos et vos avis. Pas plus. Nos <a href=\"/maquette/coiffeur/\">guides par métier</a> détaillent ce qui compte chez vous."),
        ("Une seule page suffit-elle ?",
         "Souvent, oui : une page claire suffit pour être trouvé et appelé. "
         "Votre site s’adapte à ce que vous proposez : carte, galerie, avis, contact, en une page ou en plusieurs si besoin."),
        ("Je n’ai pas de belles photos, comment faire ?",
         "Votre téléphone suffit : prenez vos réalisations ou vos plats près d’une fenêtre, en lumière du jour. "
         "En attendant, nous utilisons des photos d’illustration libres de droits, jamais celles d’un autre commerce."),
        ("Mes clients pourront-ils réserver ou commander en ligne ?",
         "Oui, sur devis : ils choisissent le jour et l’heure, sans commission. "
         "Si vous utilisez déjà Planity, Treatwell, Uber Eats ou Deliveroo, votre site y renvoie d’un bouton."),
        ("Le site sera-t-il adapté au téléphone ?",
         "Oui, il est même conçu d’abord pour le téléphone, puisque c’est là que vos clients vous cherchent. Vous voyez les deux versions dès votre maquette."),
        ("Puis-je modifier mon site moi-même ?",
         "Vous n’avez rien à apprendre : vous nous écrivez, on modifie. Les petites corrections (une faute, un horaire, un prix) sont offertes pendant 30 jours après la mise en ligne, "
         "puis 10&nbsp;€ la petite modification ; avec le site au mois, jusqu’à 3 petites modifications par mois sont comprises."),
    ]),
    ("Nom de domaine, hébergement, règles", [
        ("Le site et le nom de domaine m’appartiennent-ils ?",
         "Oui. Votre site et votre nom de domaine sont à votre nom. Vous ne dépendez ni d’une plateforme, ni de nous."),
        ("Qu’est-ce qu’un nom de domaine, et combien ça coûte ?",
         "C’est l’adresse de votre site, par exemple votre-commerce.fr. Un .fr coûte environ une dizaine d’euros par an. "
         "S’il est déjà pris, on choisit une variante claire, souvent avec votre ville."),
        ("Où le site est-il hébergé ?",
         "Nos sites sont légers et hébergés sur une infrastructure fiable et rapide. L’hébergement de base est offert ; "
         "avec le site au mois, on s’occupe aussi de votre nom de domaine, des mises à jour et de la sécurité."),
        ("Faut-il des mentions légales et un bandeau cookies ?",
         "Des mentions légales, oui : nous les rédigeons avec vous (qui édite le site, qui l’héberge). "
         "Un bandeau cookies n’est nécessaire que si le site dépose des traceurs (publicité, certaines mesures d’audience) : nos sites n’en déposent pas par défaut."),
        ("Que se passe-t-il si j’arrête le site au mois ?",
         "Votre nom de domaine reste à vous. Après 12 mois, le site aussi : vous renouvelez simplement votre nom de domaine vous-même, et vous pouvez nous demander les fichiers de votre site. Avant 12 mois, le site est mis en pause, et vous pouvez le reprendre quand vous voulez."),
    ]),
    ("Délais et déroulé", [
        ("Combien de temps faut-il pour créer un site ?",
         "Comptez environ une semaine, une fois vos photos et vos textes reçus. "
         "Le délai exact est fixé ensemble et écrit sur le devis."),
        ("Comment se passe la création d’un site avec Astelsia ?",
         "1. Vous créez votre maquette en deux minutes. 2. On en parle, par message ou au téléphone. "
         "3. On construit le vrai site avec vos photos et vos textes, vous le validez. 4. Il est en ligne, à votre nom."),
        ("Que dois-je préparer ?",
         "Le nom de votre commerce, vos horaires, vos prestations ou votre carte avec les prix, 3 à 10 photos, et votre logo si vous en avez un. Le reste, on s’en occupe."),
        ("Faut-il se rencontrer ? Où travaillez-vous ?",
         "Partout en France, à distance : par message, au téléphone ou en visio, au moment qui vous arrange. Vous n’avez pas à vous déplacer."),
    ]),
    ("Astelsia", [
        ("Qui est Astelsia ?",
         "Astelsia crée les sites des commerces de proximité partout en France : salons de coiffure, barbiers, instituts, restaurants, pizzerias, boulangeries, fleuristes, boutiques. "
         "C’est une entreprise individuelle française (SIRET 132&nbsp;960&nbsp;097&nbsp;00013), avec une méthode simple : la maquette d’abord, offerte, puis un prix fixe."),
        ("Pourquoi passer par Astelsia plutôt que créer mon site moi-même ?",
         "Les outils à faire soi-même demandent du temps, et souvent un abonnement mensuel pour avoir votre propre adresse. "
         "Avec Astelsia, le site est fait pour vous, à prix fixe, sans abonnement obligatoire, et vous voyez le résultat avant de payer."),
        ("Comment contacter Astelsia ?",
         "Par WhatsApp ou téléphone au <a href=\"tel:+33623672692\">06&nbsp;23&nbsp;67&nbsp;26&nbsp;92</a>, par mail à <a href=\"mailto:contact@astelsia.fr\">contact@astelsia.fr</a>, "
         "ou directement depuis votre maquette avec le bouton « Je veux ce site »."),
    ]),
]


def texte(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", h))).strip()


def ancre(t):
    t = t.lower()
    for a, b in (("é", "e"), ("è", "e"), ("ê", "e"), ("à", "a"), ("ç", "c"), ("ô", "o"), ("î", "i"), ("’", "-"), ("'", "-")):
        t = t.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def page():
    n = sum(len(q) for _, q in QUESTIONS)
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "url": URL,
           "mainEntity": [{"@type": "Question", "name": texte(q), "acceptedAnswer": {"@type": "Answer", "text": texte(r)}} for _, qs in QUESTIONS for q, r in qs]}
    fil = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Astelsia", "item": "https://astelsia.fr/"},
        {"@type": "ListItem", "position": 2, "name": "Vos questions", "item": URL}]}
    sommaire = "".join(f'<a href="#{ancre(t)}">{html.escape(t)}</a>' for t, _ in QUESTIONS)
    blocs = ""
    for t, qs in QUESTIONS:
        items = "".join(f'<details id="{ancre(q)}"><summary><h3>{html.escape(q)}</h3></summary><p>{r}</p></details>' for q, r in qs)
        blocs += f'<section class="theme" id="{ancre(t)}" aria-labelledby="t-{ancre(t)}"><h2 id="t-{ancre(t)}">{html.escape(t)}</h2><div class="liste">{items}</div></section>\n'
    titre = "Vos questions sur le site de votre commerce — Astelsia"
    desc = f"Prix d’un site pour un commerce, Google, Planity, Uber Eats, nom de domaine, délais : {n} réponses claires d’Astelsia."
    return f"""<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{titre}</title>
  <meta name="description" content="{html.escape(desc)}">
  <meta name="theme-color" content="#f6f1ea">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'">
  <link rel="canonical" href="{URL}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{URL}">
  <meta property="og:title" content="{titre}">
  <meta property="og:description" content="{html.escape(desc)}">
  <meta property="og:image" content="https://astelsia.fr/assets/og-site.jpg">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="icon" href="/assets/favicon-192.png" type="image/png" sizes="192x192">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/national/national.css?v=9">
  <script type="application/ld+json">{json.dumps(faq, ensure_ascii=False)}</script>
  <script type="application/ld+json">{json.dumps(fil, ensure_ascii=False)}</script>
</head>
<body class="page-questions">
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete">
<div class="tete__in">
<a class="logo" href="/" aria-label="Astelsia, accueil">Astelsia</a>
<nav class="tete__nav" aria-label="Navigation principale">
<a href="/#styles">Exemples</a><a href="/#tarifs">Tarifs</a><a href="/questions/" aria-current="page">Questions</a>
</nav>
<a class="bouton bouton--petit" href="/maquette/">Créer ma maquette</a>
</div>
</header>
<main id="contenu" class="questions">
<div class="questions__tete">
<h1>Vos questions sur <em>le site de votre commerce.</em></h1>
<p>Les réponses claires, sans jargon. Une autre question&nbsp;? <a href="https://wa.me/33623672692" rel="noopener">Écrivez-nous</a>.</p>
<nav class="questions__sommaire" aria-label="Thèmes">{sommaire}</nav>
</div>
{blocs}<section class="fin" aria-labelledby="fin-titre">
<div class="fin__in">
<h2 id="fin-titre">Le mieux, c’est <em>de le voir.</em></h2>
<a class="bouton bouton--peche" href="/maquette/">Créer ma maquette</a>
</div>
</section>
</main>
<footer class="pied">
<div class="pied__in">
<p class="logo">Astelsia</p>
<nav aria-label="Pied de page"><a href="/maquette/">Créer ma maquette</a><a href="/questions/">Questions</a><a href="/maquette/coiffeur/">Coiffure</a><a href="/maquette/restaurant/">Restaurant</a><a href="/maquette/boulangerie/">Boulangerie</a><a href="mailto:contact@astelsia.fr">contact@astelsia.fr</a><a href="https://wa.me/33623672692" rel="noopener">WhatsApp</a><a href="/cgv.html">CGV</a><a href="/mentions-legales.html">Mentions légales</a></nav>
<p class="pied__legal">Astelsia, entreprise individuelle · SIRET 132 960 097 00013 · Partout en France</p>
</div>
</footer>
</body>
</html>
"""


if __name__ == "__main__":
    os.makedirs(os.path.join(RACINE, "questions"), exist_ok=True)
    open(os.path.join(RACINE, "questions", "index.html"), "w", encoding="utf-8").write(page())
    print(sum(len(q) for _, q in QUESTIONS), "questions → questions/index.html")
