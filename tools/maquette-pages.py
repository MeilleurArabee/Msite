"""Génère les pages du simulateur « Votre maquette » (astelsia.fr/maquette/) :
- maquette/index.html : le simulateur, tous métiers ;
- maquette/<métier>/index.html : la même chose, ouverte sur un métier, avec un guide utile pour ce métier
  (pour que Google amène les commerçants qui cherchent « site pour salon de coiffure », etc.) ;
- maquette/apercu/index.html : le site en grand, en plein écran.
Lancer : python3 tools/maquette-pages.py  (puis ajouter les nouvelles pages au sitemap au moment de la mise en ligne)."""
import html, json, os

ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSP = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; "
       "frame-src 'self'; connect-src https://recherche-entreprises.api.gouv.fr; object-src 'none'; base-uri 'self'; form-action 'self'")
V = "10"

# slug d'URL → (clé du métier dans site.js, « votre … », guide : 5 points précis, phrase de fin)
PAGES = {
    "coiffeur": ("coiffure", "salon de coiffure", [
        ("Vos prestations et vos prix", "Coupe, couleur, balayage, enfant : vos clientes veulent savoir avant d’appeler."),
        ("Vos horaires, à jour", "C’est la question n°1. Un salon fermé le lundi doit le dire clairement."),
        ("Des photos de vos réalisations", "Une coupe réussie en photo convainc plus qu’un long texte."),
        ("Comment prendre rendez-vous", "Un bouton pour appeler, un lien vers votre agenda en ligne si vous en avez un."),
        ("Où vous trouver", "Adresse, plan, stationnement : on vient plus facilement quand on sait où se garer."),
    ]),
    "barbier": ("barbier", "barbier", [
        ("Vos prestations", "Coupe, taille de barbe, rasage à l’ancienne : chacune avec son prix."),
        ("Votre ambiance", "Le fauteuil, les outils, la serviette chaude : montrez ce qui vous rend différent."),
        ("Vos horaires", "Beaucoup passent à la pause de midi ou en fin de journée : soyez précis."),
        ("Avec ou sans rendez-vous", "Dites-le clairement, ça évite les appels pour rien."),
        ("Où vous trouver", "Adresse, plan, et le petit repère qui aide à vous trouver."),
    ]),
    "institut-de-beaute": ("beaute", "institut de beauté", [
        ("Votre carte de soins", "Visage, épilations, ongles, massages : avec durée et prix."),
        ("Les produits que vous utilisez", "Les clientes y font attention, et c’est un vrai argument."),
        ("Des photos de l’institut", "Une cabine propre et chaleureuse rassure avant la première visite."),
        ("Les bons cadeaux", "Ils se vendent toute l’année : anniversaires, fête des mères, Noël."),
        ("Comment réserver", "Un numéro, un lien de réservation, et vos horaires."),
    ]),
    "restaurant": ("restaurant", "restaurant", [
        ("Votre carte, lisible sur téléphone", "Pas un PDF à zoomer : vos plats, vos prix, en clair."),
        ("Vos horaires de service", "Midi, soir, jours de fermeture : c’est ce qu’on cherche en premier."),
        ("Des photos de vos plats et de la salle", "On choisit un restaurant avec les yeux."),
        ("Comment réserver ou commander", "Un bouton pour appeler, et vos liens de livraison si vous en avez."),
        ("Où vous trouver", "Adresse, plan, parking, terrasse : tout ce qui aide à se décider."),
    ]),
    "pizzeria": ("pizzeria", "pizzeria", [
        ("Votre carte de pizzas", "Avec les ingrédients et les prix, lisible d’une main."),
        ("À emporter ou en livraison", "Le numéro pour commander, bien visible, et vos plateformes."),
        ("Vos horaires du soir", "Les commandes se décident vite : soyez précis à l’heure près."),
        ("Ce qui fait votre pâte", "Levain, farine, four à bois : c’est ce qui vous distingue."),
        ("Où vous trouver", "Adresse et plan pour ceux qui passent récupérer leur commande."),
    ]),
    "snack": ("snack", "snack", [
        ("Votre menu, en photos", "Burgers, assiettes, formules : la photo fait vendre."),
        ("Vos formules et vos prix", "Menu midi, menu étudiant : on compare avant de venir."),
        ("Commander à emporter", "Le numéro bien visible, et vos liens de livraison."),
        ("Vos horaires", "Midi, soir, tard le week-end : dites-le."),
        ("Halal, végétarien, sans gluten", "Si vous en proposez, écrivez-le : on le cherche."),
    ]),
    "creperie": ("creperie", "crêperie", [
        ("Votre carte de galettes et de crêpes", "Avec les garnitures et les prix."),
        ("Vos produits", "Blé noir, cidre, producteurs de la région : c’est votre histoire."),
        ("Vos horaires", "Midi, soir, saison : beaucoup de visiteurs vous cherchent en vacances."),
        ("Groupes et à emporter", "Dites si vous accueillez les groupes ou faites des crêpes à emporter."),
        ("Où vous trouver", "Adresse, plan, et terrasse si vous en avez une."),
    ]),
    "boulangerie": ("boulangerie", "boulangerie", [
        ("Vos pains et vos spécialités", "Levain, tradition, pains spéciaux : ce que vous faites mieux que les autres."),
        ("Vos horaires d’ouverture", "Tôt le matin, dimanche, jour de fermeture : on vérifie avant de sortir."),
        ("Les commandes", "Gâteaux, pièces montées, grosses commandes : comment vous les passer."),
        ("Des photos de la vitrine", "Viennoiseries et pâtisseries donnent envie de passer."),
        ("Où vous trouver", "Adresse, plan, et si l’on peut se garer devant."),
    ]),
    "patisserie": ("patisserie", "pâtisserie", [
        ("Vos créations, en photos", "Entremets, petits gâteaux : la photo est votre meilleure vendeuse."),
        ("Les gâteaux sur commande", "Anniversaires, mariages : délais, nombre de parts, comment commander."),
        ("Vos horaires", "Et les jours où l’on peut récupérer une commande."),
        ("Ce qui vous inspire", "Votre parcours, vos produits : les clients aiment savoir qui fait leurs gâteaux."),
        ("Où vous trouver", "Adresse et plan."),
    ]),
    "boucherie": ("boucherie", "boucherie", [
        ("Vos viandes et leur origine", "Éleveurs, races, région : c’est ce qui fait la différence."),
        ("Vos spécialités maison", "Charcuterie, plats préparés, marinades."),
        ("Les commandes", "Pour les fêtes, les barbecues, les grandes tablées : comment commander."),
        ("Vos horaires", "Avec les jours de marché si vous y êtes."),
        ("Où vous trouver", "Adresse, plan, stationnement."),
    ]),
    "traiteur": ("traiteur", "traiteur", [
        ("Vos formules et vos plateaux", "Avec ce qu’ils contiennent et pour combien de personnes."),
        ("Comment commander", "Délais, quantités minimum, livraison ou retrait."),
        ("Des photos de vos réceptions", "Un buffet réussi en photo vaut tous les discours."),
        ("Vos produits", "Producteurs, fait maison, de saison."),
        ("Vos horaires et votre zone", "Jusqu’où vous livrez, et quand on peut passer."),
    ]),
    "bar": ("bar", "bar", [
        ("Votre carte", "Bières, vins, cocktails, planches : avec les prix."),
        ("Vos soirées et vos événements", "Concerts, matchs, quiz : c’est ce qui fait venir du monde."),
        ("Vos horaires", "Surtout le soir et le week-end."),
        ("Votre ambiance en photos", "Terrasse, comptoir, salle : on choisit un bar pour l’ambiance."),
        ("Où vous trouver", "Adresse, plan, transports."),
    ]),
    "fleuriste": ("fleuriste", "boutique de fleurs", [
        ("Vos bouquets, en photos", "Le style d’une fleuriste se voit en un coup d’œil."),
        ("Les commandes et la livraison", "Délais, zone, comment commander un bouquet pour quelqu’un."),
        ("Mariages et événements", "Comment vous contacter pour en parler."),
        ("Vos horaires", "Dimanche matin, fêtes : on achète souvent des fleurs à la dernière minute."),
        ("Où vous trouver", "Adresse et plan."),
    ]),
}


FEMININ = {"pizzeria", "crêperie", "boulangerie", "pâtisserie", "boucherie", "boutique de fleurs"}


def tete(titre, desc, canon, extra=""):
    return f"""<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{html.escape(titre)}</title>
  <meta name="description" content="{html.escape(desc)}">
  <meta name="theme-color" content="#f4ece2">
  <meta http-equiv="Content-Security-Policy" content="{CSP}">
  <link rel="canonical" href="https://astelsia.fr{canon}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://astelsia.fr{canon}">
  <meta property="og:title" content="{html.escape(titre)}">
  <meta property="og:description" content="{html.escape(desc)}">
  <meta property="og:image" content="https://astelsia.fr/assets/og-site.jpg">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="icon" href="/assets/favicon-192.png" type="image/png" sizes="192x192">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/maquette/simulateur.css?v={V}">
  <link rel="stylesheet" href="/assets/maquette/appareils.css?v={V}">{extra}
</head>
"""


def simulateur(metier, h1, lead, guide_html, canon, titre, desc):
    return tete(titre, desc, canon) + f"""<body data-metier="{metier}">
  <header class="top">
    <a class="top__logo" href="/">Astelsia</a>
    <nav class="top__nav" aria-label="Navigation"><a href="/#tarifs">Tarifs</a><a href="/questions/">Questions</a></nav>
  </header>

  <main class="sim">
    <section class="sim__panel" aria-labelledby="titre">
      <h1 id="titre" class="sim__title">{h1}</h1>
      <p class="sim__lead">{lead}</p>
      <div class="outils" role="toolbar" aria-label="Outils">
        <button type="button" class="chip" id="surprise"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l10 10h3M4 17h3l3-3m4-4 3-3h3M17 4l3 3-3 3M17 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Surprenez-moi</button>
        <button type="button" class="chip" id="annuler" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Annuler</button>
        <button type="button" class="chip" id="garder">Garder cette version</button>
        <button type="button" class="chip" id="mes-versions" aria-expanded="false" aria-controls="versions" hidden>Mes versions</button>
      </div>
      <div class="versions" id="versions" hidden></div>

      <form class="sim__form" id="form" novalidate>
        <details class="etape" open>
          <summary><span class="etape__n">1</span>Votre commerce</summary>
          <div class="etape__corps">
            <div class="field field--nom">
              <label class="field__label" for="nom">Nom du commerce</label>
              <input class="field__input" id="nom" name="n" type="text" maxlength="34" autocomplete="off" placeholder="Ex. : Le Fournil" enterkeyhint="next" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="suggestions">
              <ul class="suggestions" id="suggestions" role="listbox" aria-label="Commerces trouvés dans l’annuaire public" hidden></ul>
              <span class="field__hint field__hint--ok" id="trouve" role="status"></span>
            </div>
            <label class="field">
              <span class="field__label">Métier</span>
              <select class="field__input" id="metier" name="m"></select>
            </label>
            <div class="field__duo">
              <label class="field">
                <span class="field__label">Ville</span>
                <input class="field__input" id="ville" name="v" type="text" maxlength="34" autocomplete="address-level2" placeholder="Ex. : Lorient" enterkeyhint="next">
              </label>
              <label class="field">
                <span class="field__label">Téléphone <span class="field__opt">(facultatif)</span></span>
                <input class="field__input" id="telephone" data-cle="tel" type="tel" maxlength="20" autocomplete="off" placeholder="06 12 34 56 78">
              </label>
            </div>
            <p class="sim__exemples"><span>Pas d’idée&nbsp;? Essayez avec</span> <span class="sim__ex" id="exemples"></span></p>
          </div>
        </details>

        <details class="etape">
          <summary><span class="etape__n">2</span>Le style</summary>
          <div class="etape__corps">
            <div class="field">
              <span class="field__label">Choisissez un style</span>
              <div class="styles" id="styles" role="radiogroup" aria-label="Styles"></div>
            </div>
            <fieldset class="field">
              <legend class="field__label">Couleur</legend>
              <div class="photos">
                <label class="couleur"><input type="color" id="couleur" value="#8a5fb0"><span>Votre couleur</span></label>
                <button class="chip" type="button" id="couleur-style">Couleurs du style</button>
              </div>
            </fieldset>
            <fieldset class="field"><legend class="field__label">Police des titres</legend><div class="chips" data-un="f" data-liste="POLICES"></div></fieldset>
            <fieldset class="field"><legend class="field__label">Mise en page</legend><div class="chips" data-un="l" data-liste="MISES"></div></fieldset>
            <div class="field__duo">
              <fieldset class="field"><legend class="field__label">Coins</legend><div class="chips" data-un="k" data-choix='[["","Du style"],["rond","Arrondis"],["droit","Droits"]]'></div></fieldset>
              <fieldset class="field"><legend class="field__label">Fond</legend><div class="chips" data-un="o" data-choix='[["","Du style"],["clair","Clair"],["sombre","Sombre"]]'></div></fieldset>
            </div>
            <div class="field__duo">
              <fieldset class="field"><legend class="field__label">Taille du titre</legend><div class="chips" data-un="ts" data-choix='[["","Normale"],["s","Petite"],["l","Grande"]]'></div></fieldset>
              <fieldset class="field"><legend class="field__label">Apparition animée</legend><div class="chips" data-un="anim" data-choix='[["","Oui"],["non","Non"]]'></div></fieldset>
            </div>
          </div>
        </details>

        <details class="etape">
          <summary><span class="etape__n">3</span>Photos et logo</summary>
          <div class="etape__corps">
            <div class="field">
              <span class="field__label">Photo principale</span>
              <div class="photos">
                <label class="chip chip--file"><input type="file" id="ma-photo" accept="image/*"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>Mettre ma photo</label>
                <button class="chip" type="button" id="autre-photo">Retirer ma photo</button>
                <span class="photos__ok" id="ma-photo-nom" role="status"></span>
              </div>
            </div>
            <div class="field">
              <span class="field__label">Galerie <span class="field__opt">(jusqu’à 4 photos)</span></span>
              <div class="photos">
                <label class="chip chip--file"><input type="file" id="ma-galerie" accept="image/*" multiple><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z M4 15l5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>Ajouter des photos</label>
                <span class="photos__ok" id="galerie-nb" role="status"></span>
              </div>
            </div>
            <div class="field">
              <span class="field__label">Logo <span class="field__opt">(facultatif)</span></span>
              <div class="photos">
                <label class="chip chip--file"><input type="file" id="mon-logo" accept="image/*"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4 7.2 18.9l.9-5.4-3.9-3.8 5.4-.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>Mettre mon logo</label>
                <button class="chip" type="button" id="sans-logo" hidden>Retirer le logo</button>
              </div>
            </div>
            <span class="field__hint">Vos photos restent dans votre téléphone, rien n’est envoyé. Sans photo, le site prend le fond du style choisi.</span>
          </div>
        </details>

        <details class="etape">
          <summary><span class="etape__n">4</span>Les textes</summary>
          <div class="etape__corps">
            <label class="field">
              <span class="field__label">Votre phrase d’accueil</span>
              <textarea class="field__input field__input--long" id="accroche" data-cle="t" maxlength="120" rows="2"></textarea>
            </label>
            <div class="field">
              <span class="field__label" id="prestations-titre">Vos 3 prestations</span>
              <div class="prestations" id="prestations"></div>
            </div>
            <label class="field">
              <span class="field__label">Votre histoire <span class="field__opt">(facultatif, ajoute une section)</span></span>
              <textarea class="field__input field__input--long" id="histoire" data-cle="h" maxlength="400" rows="3" placeholder="Ex. : Après 10 ans chez les autres, j’ai ouvert mon salon pour…"></textarea>
            </label>
            <div class="field">
              <span class="field__label">Votre note Google <span class="field__opt">(la vraie, si vous en avez une)</span></span>
              <div class="field__duo">
                <input class="field__input" id="note" inputmode="decimal" maxlength="3" placeholder="Note, ex. : 4,8" aria-label="Note Google">
                <input class="field__input" id="nb-avis" inputmode="numeric" maxlength="5" placeholder="Nombre d’avis" aria-label="Nombre d’avis">
              </div>
            </div>
            <label class="field">
              <span class="field__label">Bandeau d’annonce <span class="field__opt">(facultatif)</span></span>
              <input class="field__input" id="annonce" data-cle="an" maxlength="80" placeholder="Ex. : Ouvert le dimanche matin">
            </label>
          </div>
        </details>

        <details class="etape">
          <summary><span class="etape__n">5</span>Les rubriques</summary>
          <div class="etape__corps">
            <fieldset class="field"><legend class="field__label">À afficher, dans cet ordre</legend><ol class="ordre" id="ordre"></ol></fieldset>
            <fieldset class="field"><legend class="field__label">Vos réseaux</legend><div class="chips" data-plusieurs="rs" data-liste="RESEAUX"></div></fieldset>
            <fieldset class="field"><legend class="field__label">Vous êtes aussi sur</legend><div class="chips" data-plusieurs="pl" data-liste="PLATEFORMES"></div></fieldset>
            <fieldset class="field"><legend class="field__label">Bouton WhatsApp flottant</legend><div class="chips" data-un="wa" data-choix='[["","Non"],["1","Oui"]]'></div></fieldset>
          </div>
        </details>


        <details class="etape">
          <summary><span class="etape__n">6</span>Votre demande <span class="field__opt">(facultatif)</span></summary>
          <div class="etape__corps">
            <fieldset class="field sim__besoins">
          <legend class="field__label">Ce qui compte pour vous</legend>
          <div class="chips" id="besoins"></div>
        </fieldset>
            <fieldset class="field sim__reponse">
              <legend class="field__label">Comment préférez-vous qu’on vous réponde&nbsp;?</legend>
              <div class="chips" id="reponse"></div>
            </fieldset>
          </div>
        </details>
      </form>


      <div class="sim__actions">
        <a class="btn btn--primary" id="veux" href="#" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
          <span>Je veux ce site</span>
        </a>
        <a class="btn btn--quiet" id="grand" href="#" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>Voir en grand</span>
        </a>
      </div>
      <p class="sim__alt"><button type="button" class="link" id="proche">Montrer à un proche</button><span aria-hidden="true"> · </span><a id="affiche" href="#" target="_blank" rel="noopener">Affiche vitrine</a><span aria-hidden="true"> · </span><a id="mail" href="#">Par mail</a><span aria-hidden="true"> · </span><button type="button" class="link" id="copier">Copier le lien</button><span class="sim__copied" id="copie" role="status"></span></p>
      <p class="sim__note">Offerte, sans engagement. Rien n’est enregistré.</p>
    </section>

    <section class="stage" aria-label="Aperçu de votre site">
      <div class="revelation" id="revelation" hidden aria-hidden="true"><ol><li>Votre nom</li><li>Votre métier</li><li>Vos couleurs</li><li>Vos photos</li></ol></div>
      <div class="stage__pc incline"><div class="ordi" id="appareil-pc"><div class="ordi__ecran"><i class="ordi__camera"></i><div class="ordi__fenetre"><div class="ordi__barre" aria-hidden="true"><span class="ordi__feux"><i></i><i></i><i></i></span><span class="ordi__milieu"><span class="ordi__onglet"><i></i><span class="onglet">Votre commerce</span></span><span class="ordi__adresse"><svg viewBox="0 0 10 13"><path d="M2 5.5V4a3 3 0 0 1 6 0v1.5M1 5.5h8V12H1z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span class="domaine" id="url">votre-commerce.fr</span></span></span><span class="ordi__actions"><svg viewBox="0 0 16 16"><path d="M8 2v8M5 5l3-3 3 3M3 9v5h10V9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span></div><div class="ordi__vue stage__screen--pc"><iframe id="pc" title="Votre site sur ordinateur" tabindex="-1" aria-hidden="true"></iframe></div></div></div><div class="ordi__charniere"></div><div class="ordi__socle"></div></div></div>
      <div class="stage__phone incline"><div class="tel" id="appareil-tel"><span class="tel__bt tel__bt--action"></span><span class="tel__bt tel__bt--haut"></span><span class="tel__bt tel__bt--bas"></span><span class="tel__bt tel__bt--marche"></span><span class="tel__lunette"></span><div class="tel__ecran"><iframe id="tel" title="Votre site sur téléphone" tabindex="-1" aria-hidden="true"></iframe><div class="tel__statut" id="statut"><b class="tel__heure">9:41</b><span class="tel__icones"><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.3 6.8a6.6 6.6 0 0 1 9.4 0l1.6-1.6a8.9 8.9 0 0 0-12.6 0zM.9 4.4a10 10 0 0 1 14.2 0l.9-.9A11.3 11.3 0 0 0 0 3.5z" fill="currentColor"/></svg><svg viewBox="0 0 27 12" aria-hidden="true"><rect x=".5" y=".5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="20" height="8" rx="2" fill="currentColor"/><path d="M25 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" fill="currentColor" opacity=".5"/></svg></span></div><i class="tel__ile"></i><div class="tel__safari"><div class="tel__adresse"><svg viewBox="0 0 10 13" aria-hidden="true"><path d="M2 5.5V4a3 3 0 0 1 6 0v1.5M1 5.5h8V12H1z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span class="domaine">votre-commerce.fr</span></div></div><i class="tel__barre"></i></div></div></div>
      <div class="stage__options" role="group" aria-label="Couleur du téléphone"><span>Téléphone</span><button type="button" data-tel="" aria-pressed="true" aria-label="Titane noir"><i class="p-noir"></i></button><button type="button" data-tel="naturel" aria-pressed="false" aria-label="Titane naturel"><i class="p-naturel"></i></button><button type="button" data-tel="blanc" aria-pressed="false" aria-label="Blanc"><i class="p-blanc"></i></button></div>
    </section>
  </main>
{guide_html}
  <footer class="bas">
    <p>Astelsia crée des sites pour les commerces, partout en France · <a href="/mentions-legales.html">Mentions légales</a></p>
  </footer>
  <script src="/assets/maquette/site.js?v={V}"></script>
  <script src="/assets/maquette/simulateur.js?v={V}"></script>
</body>
</html>
"""


RESA = {"coiffeur": "Planity", "barbier": "Planity", "institut-de-beaute": "Planity", "restaurant": "Uber Eats", "pizzeria": "Uber Eats", "snack": "Uber Eats"}


def faq_metier(slug, votre, points):
    """4 questions propres au métier (1/12) : visibles sur la page + données FAQPage pour Google et son IA. Réponses vraies, prix réels."""
    d = "d’une" if votre in FEMININ else "d’un"
    mon = "ma" if votre in FEMININ else "mon"
    quoi = ", ".join(t[0].lower() + t[1:] for t, _ in points[:4])
    plat = RESA.get(slug)
    q = [
        (f"Combien coûte un site pour {d[2:]} {votre} ?",
         f"Chez Astelsia, le site {d} {votre} coûte 149,90 € en une fois, ou 19,90 € par mois sans engagement (hébergement et jusqu’à 3 petites modifications par mois compris), et rien à payer avant que le site vous plaise : c’est notre prix de démarrage pour nos 3 premiers commerçants, "
         f"puis 249,90 € ou 24,90 € par mois. Prix fixes, et la maquette est offerte : vous la voyez en haut de cette page avant de payer quoi que ce soit."),
        (f"Que doit montrer le site {d} {votre} ?",
         f"Ce que vos clients cherchent avant de venir : {quoi}. Pas plus : un site court et clair se lit mieux sur téléphone, et Google comprend mieux ce que vous proposez."),
        (f"Ai-je besoin d’un site si je suis déjà sur {plat or 'Facebook'} ?",
         (f"Oui, les deux se complètent : {plat} sert à {'réserver' if plat == 'Planity' else 'commander'}, le site est votre vitrine sur Google, sans vos concurrents à côté, "
          f"et il envoie vos clients directement vers votre {plat}.") if plat else
         "Oui, les deux se complètent : Facebook sert à votre actualité, le site est votre vitrine sur Google, à votre nom, lisible sans compte et sans publicité d’un concurrent à côté."),
        (f"En combien de temps {mon} {votre} peut-{'elle' if votre in FEMININ else 'il'} avoir son site ?",
         "Comptez environ une semaine, une fois vos photos et vos textes reçus. Le délai exact est écrit sur le devis."),
    ]
    items = "".join(f'<details><summary><h3>{html.escape(a)}</h3></summary><p>{html.escape(b)}</p></details>' for a, b in q)
    service = {"@context": "https://schema.org", "@type": "Service", "name": f"Création de site internet pour {votre}",
               "serviceType": "Création de site vitrine", "areaServed": {"@type": "Country", "name": "France"},
               "provider": {"@type": "ProfessionalService", "@id": "https://astelsia.fr/#astelsia", "name": "Astelsia", "url": "https://astelsia.fr/"},
               "url": f"https://astelsia.fr/maquette/{slug}/",
               "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "EUR"} for n, p in (("Votre site, en une fois", "149.90"), ("Votre site, au mois", "19.90"))]}
    data = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": a, "acceptedAnswer": {"@type": "Answer", "text": b}} for a, b in q]}
    return (f'\n    <h2 class="guide__titre guide__titre--faq">Questions <em>fréquentes</em></h2>\n    <div class="liste">{items}</div>'
            f'\n    <p class="guide__plus"><a href="/questions/">Toutes les questions sur le site de votre commerce</a></p>'
            f'\n    <script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>'
            f'\n    <script type="application/ld+json">{json.dumps(service, ensure_ascii=False)}</script>')


def guide(slug, votre, points):
    autres = " ".join(f'<a href="/maquette/{s}/">{html.escape(p[1])}</a>' for s, p in PAGES.items() if s != slug)
    nb = lambda x: html.escape(x).replace(" :", "\u00a0:").replace(" ?", "\u00a0?")  # pas de « : » seul en début de ligne
    lis = "\n".join(f"        <li><b>{nb(t)}</b><span>{nb(d)}</span></li>" for t, d in points)
    return f"""
  <section class="guide" aria-labelledby="guide-titre">
    <h2 id="guide-titre" class="guide__titre">Ce que le site {"d’une" if votre in FEMININ else "d’un"} {html.escape(votre)} doit <em>montrer</em></h2>
    <p class="guide__lead">Avant de pousser votre porte, vos clients vous cherchent sur leur téléphone. Voici ce qu’ils veulent trouver, dans cet ordre.</p>
    <ol class="guide__liste">
{lis}
    </ol>
{faq_metier(slug, votre, points)}
    <nav class="guide__autres" aria-label="Autres métiers"><span>Autres métiers :</span> {autres}</nav>
  </section>
"""


def ecrire(chemin, texte):
    os.makedirs(os.path.dirname(chemin), exist_ok=True)
    open(chemin, "w", encoding="utf-8").write(texte)


def main():
    racine = os.path.join(ICI, "maquette")
    # la page principale
    ecrire(os.path.join(racine, "index.html"), simulateur(
        "coiffure", "Le site de votre commerce, <em>sous vos yeux</em>",
        "Tapez son nom, choisissez un style. C’est offert.",
        "", "/maquette/", "Votre maquette de site offerte, en direct — Astelsia",
        "Tapez le nom de votre commerce : la maquette de votre site se dessine en direct, sur ordinateur et téléphone. Offerte, sans engagement."))
    # une page par métier
    for slug, (cle, votre, points) in PAGES.items():
        ecrire(os.path.join(racine, slug, "index.html"), simulateur(
            cle, f"Le site de votre {html.escape(votre)}, <em>sous vos yeux</em>",
            "Tapez son nom, choisissez un style. C’est offert.",
            guide(slug, votre, points), f"/maquette/{slug}/",
            f"Site pour {votre}, maquette offerte — Astelsia",
            f"Site internet pour {votre} : votre maquette en 30 secondes, offerte. Puis le vrai site à prix fixe, à votre nom, partout en France."))
    # l'aperçu en grand
    ecrire(os.path.join(racine, "apercu", "index.html"), tete("Votre site — maquette Astelsia", "Aperçu d’une maquette de site réalisée avec Astelsia.", "/maquette/apercu/",
        '\n  <meta name="robots" content="noindex">') + f"""<body class="apercu">
  <iframe id="site" class="apercu__site" title="Votre site"></iframe>
  <div class="apercu__barre" role="region" aria-label="Maquette Astelsia">
    <span class="apercu__info" id="info">Maquette offerte par <a href="/">Astelsia</a></span>
    <a class="btn btn--quiet btn--petit" id="modifier" href="/maquette/">Modifier</a>
    <a class="btn btn--primary btn--petit" id="veux" href="#" target="_blank" rel="noopener">Je veux ce site</a>
  </div>
  <script src="/assets/maquette/site.js?v={V}"></script>
  <script src="/assets/maquette/apercu.js?v={V}"></script>
</body>
</html>
""")
    ecrire(os.path.join(racine, "affiche", "index.html"), tete("Affiche pour votre vitrine — Astelsia", "Une affiche A4 à imprimer, avec le QR code de votre futur site.", "/maquette/affiche/",
        '\n  <meta name="robots" content="noindex">\n  <link rel="stylesheet" href="/assets/maquette/affiche.css?v=' + V + '">') + f"""<body class="affiche-page">
  <div class="affiche__outils">
    <a class="btn btn--quiet btn--petit" id="retour" href="/maquette/">Retour</a>
    <button class="btn btn--primary btn--petit" type="button" id="imprimer">Imprimer l’affiche</button>
  </div>
  <article class="affiche" id="affiche">
    <div class="affiche__photo" id="photo"></div>
    <div class="affiche__corps">
      <p class="affiche__sur" id="sur">Bientôt en ligne</p>
      <h1 class="affiche__nom" id="nom"></h1>
      <p class="affiche__lieu" id="lieu"></p>
      <div class="affiche__qr"><div id="qr"></div><p>Scannez pour découvrir<br>notre futur site</p></div>
    </div>
    <p class="affiche__pied">Site imaginé avec Astelsia · astelsia.fr</p>
  </article>
  <script src="/assets/maquette/site.js?v={V}"></script>
  <script src="/assets/maquette/vendor/qrcode.js?v={V}"></script>
  <script src="/assets/maquette/affiche.js?v={V}"></script>
</body>
</html>
""")
    print("Pages :", 3 + len(PAGES), "→ urls pour le sitemap :")
    print(json.dumps(["/maquette/"] + [f"/maquette/{s}/" for s in PAGES], ensure_ascii=False))


if __name__ == "__main__":
    main()
