---
name: livraison-client
description: Checklist complète pour livrer le site d'un client Astelsia, du devis signé à l'avis Google. À utiliser dès qu'un client a signé ou payé l'acompte.
---
# Livrer un site client sans rien oublier
1. Devis signé + acompte (bot : « X a payé l'acompte ») → chantier ouvert (data/chantiers.json).
2. Contenus (bot : « contenus X ») : nom exact, horaires, prestations/carte AVEC prix (recopiés tels quels), 3 à 10 photos, logo, téléphone, adresse, réseaux, plateformes (Planity, Uber Eats…). Jamais la photo d'un autre commerce ; sinon photos libres de droits.
3. Construire à partir de SA maquette (moteur du simulateur, nos 15 styles) ; skills unslop + impeccable + frontend-design ; animations seulement via animations-reactbits (fluidité mesurée). Site intemporel (pas de « Noël » dessus).
4. Pour Google : titre « Métier à Ville — Nom », description, données LocalBusiness (nom, adresse, téléphone, horaires, prix, sameAs), sitemap, mentions légales (éditeur, hébergeur), aucun traceur = pas de bandeau cookies. Skills seo-local et seo-schema. Partir de `modele-localbusiness.json` (ce dossier) : @type selon le métier (HairSalon, BarberShop, BeautySalon, Restaurant, FastFoodRestaurant, Bakery, Florist, Store), rien d'inventé : tout champ inconnu est supprimé, jamais d'avis ni de note dans les données (Google les ignore sur son propre site et c'est risqué) ; NAP identique au caractère près sur le site, la fiche Google et Facebook.
5. Contrôle (skill controle-site, `node tools/controle.js` adapté aux pages du client) : téléphone + PC, aucune erreur, fluidité, liens, appel/itinéraire en un geste.
6. Adresse de test (validation) → 2 séries de retouches → validation écrite du client.
7. Nom de domaine à SON nom (variante avec la ville si pris), mise en ligne, HTTPS.
8. Fiche Google Business reliée au site (skill fiche-google) ; demande d'indexation Search Console.
9. Badge discret « Site réalisé par Astelsia » en bas (avec son accord) ; flyer A5 avec QR code offert.
10. Facture de solde (bot) → 30 jours de petites corrections offertes → proposer Sérénité.
11. Demander un avis Google (lien direct), jamais en échange d'une remise. Mettre son site en exemple sur astelsia.fr (avec son accord).
