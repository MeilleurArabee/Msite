/* =========================================================
   Astelsia — le moteur des maquettes (partagé par le simulateur et l'aperçu en grand).
   window.Maquette = { METIERS, AMBIANCES, page(etat), lien(etat, page), nom(etat) }
   etat = { n: nom, m: métier, v: ville, a: ambiance, p: n° de photo, maPhoto: url d'une photo du commerçant (reste dans son appareil) }
   Les textes suivent la formule Business : jamais « Réserver » (c'est la formule Signature).
   ========================================================= */
(function () {
  'use strict';
  var RACINE = new URL('/', location.href).href;
  var PH = RACINE + 'assets/maquette/photos/';

  var METIERS = {
    coiffure: { nom: 'Coiffeur · coiffeuse', exemple: 'Maison Lila', mot: 'Salon de coiffure', accroche: 'Des coupes qui vous ressemblent, dans un salon où l’on prend le temps.',
      cta: 'Nos prestations', section: 'Le salon', items: [['Coupe & coiffage', 'Femme, homme, enfant'], ['Couleur', 'Balayage, ombré, soin'], ['Mariage & soirée', 'Chignons, essais sur rendez-vous']],
      photos: ['coiffure-1', 'coiffure-2'], galerie: ['coiffure-2', 'beaute-2', 'coiffure-1'], ambiance: 'lavande', horaires: [['Mardi – vendredi', '9 h – 19 h'], ['Samedi', '8 h 30 – 17 h'], ['Dimanche, lundi', 'Fermé']] },
    barbier: { nom: 'Barbier', exemple: 'Le Comptoir du Barbier', mot: 'Barbier', accroche: 'Taille de barbe, coupe et rasage, dans les règles de l’art.',
      cta: 'Nos prestations', section: 'Le fauteuil', items: [['Coupe homme', 'Ciseaux ou tondeuse'], ['Taille de barbe', 'Serviette chaude'], ['Rasage traditionnel', 'Au coupe-chou']],
      photos: ['barbier-1'], galerie: ['barbier-1', 'coiffure-1', 'bar-2'], ambiance: 'doree', horaires: [['Mardi – samedi', '9 h 30 – 19 h 30'], ['Dimanche, lundi', 'Fermé']] },
    beaute: { nom: 'Institut de beauté', exemple: 'Institut Rose Thé', mot: 'Institut de beauté', accroche: 'Une parenthèse pour vous, à deux pas de chez vous.',
      cta: 'Nos soins', section: 'Nos soins', items: [['Soins du visage', 'Éclat, hydratation'], ['Épilations', 'Douces et précises'], ['Ongles', 'Manucure, semi-permanent']],
      photos: ['beaute-1', 'beaute-2'], galerie: ['beaute-2', 'beaute-1', 'fleuriste-1'], ambiance: 'lavande', horaires: [['Mardi – vendredi', '10 h – 19 h'], ['Samedi', '9 h – 17 h'], ['Dimanche, lundi', 'Fermé']] },
    restaurant: { nom: 'Restaurant', exemple: 'La Table d’Ici', mot: 'Restaurant', accroche: 'Une cuisine de saison, faite maison, à partager.',
      cta: 'Voir la carte', section: 'La carte', items: [['Entrées', 'Selon le marché'], ['Plats', 'Faits maison'], ['Desserts', 'Le chef a du talent']],
      photos: ['restaurant-1', 'restaurant-2', 'restaurant-3'], galerie: ['restaurant-2', 'restaurant-3', 'restaurant-1'], ambiance: 'doree', horaires: [['Mardi – samedi', '12 h – 14 h · 19 h – 22 h'], ['Dimanche', '12 h – 14 h 30'], ['Lundi', 'Fermé']] },
    pizzeria: { nom: 'Pizzeria', exemple: 'Pizzeria Bella', mot: 'Pizzeria', accroche: 'Pâte maison, produits frais, cuisson minute.',
      cta: 'Voir la carte', section: 'Nos pizzas', items: [['Les classiques', 'Margherita, reine…'], ['Les maison', 'Nos recettes'], ['À emporter', 'Prêtes en 15 minutes']],
      photos: ['pizzeria-1'], galerie: ['pizzeria-1', 'restaurant-2', 'restaurant-3'], ambiance: 'doree', horaires: [['Mardi – dimanche', '18 h 30 – 22 h 30'], ['Lundi', 'Fermé']] },
    snack: { nom: 'Snack · burger · kebab', exemple: 'Le Spot', mot: 'Snack', accroche: 'Généreux, rapide, fait maison.',
      cta: 'Voir le menu', section: 'Le menu', items: [['Burgers', 'Pain brioché, steak frais'], ['Assiettes', 'Copieuses'], ['À emporter', 'Ou en livraison']],
      photos: ['snack-1', 'snack-2'], galerie: ['snack-2', 'snack-1', 'bar-1'], ambiance: 'doree', horaires: [['Lundi – samedi', '11 h 30 – 14 h 30 · 18 h – 23 h'], ['Dimanche', '18 h – 23 h']] },
    creperie: { nom: 'Crêperie', exemple: 'Ty Krampouezh', mot: 'Crêperie', accroche: 'Galettes et crêpes, faites minute, comme à la maison.',
      cta: 'Voir la carte', section: 'Nos galettes', items: [['Galettes', 'Blé noir, garnies'], ['Crêpes', 'Beurre-sucre et gourmandes'], ['Cidre', 'De producteurs locaux']],
      photos: ['creperie-1', 'creperie-2'], galerie: ['creperie-2', 'creperie-1', 'restaurant-3'], ambiance: 'doree', horaires: [['Mercredi – dimanche', '12 h – 14 h · 19 h – 21 h 30'], ['Lundi, mardi', 'Fermé']] },
    boulangerie: { nom: 'Boulangerie', exemple: 'Le Fournil', mot: 'Boulangerie', accroche: 'Le bon pain, fait maison, chaque matin.',
      cta: 'Nos produits', section: 'Nos produits', items: [['Pains', 'Au levain, tradition'], ['Viennoiseries', 'Pur beurre'], ['Pâtisseries', 'Du jour']],
      photos: ['boulangerie-1', 'boulangerie-2'], galerie: ['boulangerie-2', 'patisserie-1', 'boulangerie-1'], ambiance: 'doree', horaires: [['Mardi – samedi', '6 h 30 – 19 h 30'], ['Dimanche', '7 h – 13 h'], ['Lundi', 'Fermé']] },
    patisserie: { nom: 'Pâtisserie', exemple: 'Maison Sucre', mot: 'Pâtisserie', accroche: 'Des gâteaux qui font des souvenirs.',
      cta: 'Nos créations', section: 'Nos créations', items: [['Entremets', 'Sur commande'], ['Petits gâteaux', 'Chaque jour'], ['Gâteaux d’anniversaire', 'Personnalisés']],
      photos: ['patisserie-1'], galerie: ['patisserie-1', 'creperie-2', 'boulangerie-2'], ambiance: 'lavande', horaires: [['Mardi – samedi', '8 h – 19 h'], ['Dimanche', '8 h – 13 h'], ['Lundi', 'Fermé']] },
    boucherie: { nom: 'Boucherie · charcuterie', exemple: 'Boucherie du Marché', mot: 'Boucherie', accroche: 'Des viandes choisies, découpées devant vous.',
      cta: 'Nos produits', section: 'Le comptoir', items: [['Viandes', 'D’éleveurs de la région'], ['Charcuterie maison', 'Pâtés, saucisses'], ['Plats préparés', 'Pour le midi']],
      photos: ['boucherie-1'], galerie: ['boucherie-1', 'traiteur-1', 'epicerie-1'], ambiance: 'sauge', horaires: [['Mardi – samedi', '8 h – 12 h 30 · 15 h – 19 h'], ['Dimanche', '8 h – 12 h 30'], ['Lundi', 'Fermé']] },
    traiteur: { nom: 'Traiteur · épicerie fine', exemple: 'Les Saveurs de Léa', mot: 'Traiteur', accroche: 'De bons produits pour vos tables et vos fêtes.',
      cta: 'Nos produits', section: 'À découvrir', items: [['Plateaux', 'Pour vos réceptions'], ['Épicerie fine', 'Producteurs choisis'], ['Sur commande', 'Repas de famille']],
      photos: ['traiteur-1', 'epicerie-1'], galerie: ['epicerie-1', 'traiteur-1', 'boucherie-1'], ambiance: 'sauge', horaires: [['Mardi – samedi', '9 h – 19 h'], ['Dimanche', '9 h – 12 h 30'], ['Lundi', 'Fermé']] },
    bar: { nom: 'Bar · café', exemple: 'Le Comptoir', mot: 'Bar', accroche: 'Un café le matin, un verre le soir, toujours une bonne ambiance.',
      cta: 'La carte', section: 'Au comptoir', items: [['Cafés', 'Torréfiés près d’ici'], ['Bières & vins', 'Une belle sélection'], ['Planches', 'À partager']],
      photos: ['bar-1', 'bar-2'], galerie: ['bar-2', 'restaurant-2', 'bar-1'], ambiance: 'mer', horaires: [['Mardi – jeudi', '8 h – 23 h'], ['Vendredi, samedi', '8 h – 1 h'], ['Dimanche', '9 h – 20 h']] },
    fleuriste: { nom: 'Fleuriste', exemple: 'Pivoine & Cie', mot: 'Fleuriste', accroche: 'Des bouquets de saison, composés avec soin.',
      cta: 'Nos bouquets', section: 'L’atelier', items: [['Bouquets', 'De saison'], ['Mariages', 'Sur rendez-vous'], ['Plantes', 'Et conseils d’entretien']],
      photos: ['fleuriste-1'], galerie: ['fleuriste-1', 'paysage-4', 'paysage-1'], ambiance: 'sauge', horaires: [['Mardi – samedi', '9 h – 19 h'], ['Dimanche', '9 h – 13 h'], ['Lundi', 'Fermé']] },
    autre: { nom: 'Autre commerce', exemple: 'Votre commerce', mot: 'Commerce', accroche: 'Un commerce de proximité, avec le sourire en plus.',
      cta: 'Découvrir', section: 'Ce que nous proposons', items: [['Nos produits', 'Choisis avec soin'], ['Nos services', 'Sur mesure'], ['Nos conseils', 'Toujours gratuits']],
      photos: ['paysage-1', 'paysage-2', 'paysage-3', 'paysage-4'], galerie: ['paysage-2', 'paysage-3', 'paysage-4'], ambiance: 'lavande', horaires: [['Mardi – samedi', '9 h – 19 h'], ['Dimanche, lundi', 'Fermé']] }
  };

  var AMBIANCES = {
    doree:   { nom: 'Heure dorée', pastille: 'linear-gradient(135deg,#ffd9a0,#c9824a)', teinte: '#c98b4a', lumiere: '#ffcf8a', fond: '#fbf4ea', encre: '#3b2618', accent: '#a65f2a', bouton: '#ffd9a0', boutonTexte: '#3b2618' },
    lavande: { nom: 'Lavande',     pastille: 'linear-gradient(135deg,#f6c6de,#8a5fb0)', teinte: '#8a5fb0', lumiere: '#ffc2dc', fond: '#f7f1fa', encre: '#3a2350', accent: '#9a4f86', bouton: '#ffd3ea', boutonTexte: '#3a2350' },
    mer:     { nom: 'Bord de mer', pastille: 'linear-gradient(135deg,#bfe3ff,#2f6f8f)', teinte: '#3d6f8f', lumiere: '#bfe3ff', fond: '#eef4f6', encre: '#18323f', accent: '#2f6f8f', bouton: '#d8eefc', boutonTexte: '#18323f' },
    sauge:   { nom: 'Sauge',       pastille: 'linear-gradient(135deg,#e6edcf,#5d7d4f)', teinte: '#6f8f6a', lumiere: '#f0e6c8', fond: '#f2f3ec', encre: '#24301f', accent: '#5d7d4f', bouton: '#e6edcf', boutonTexte: '#24301f' }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function metier(e) { return METIERS[e.m] || METIERS.coiffure; }
  function ambiance(e) { return AMBIANCES[e.a] || AMBIANCES[metier(e).ambiance]; }
  function nom(e) { return (e.n || '').trim() || metier(e).exemple; }
  function titre(n) { var m = esc(n).split(' '); return m.length < 2 ? m[0] : m.slice(0, -1).join(' ') + ' <em>' + m[m.length - 1] + '</em>'; }
  function lieu(e) { var v = (e.v || '').trim(); return v ? metier(e).mot + ' à ' + esc(v) : metier(e).mot; }
  function adresse(e) {   // la vraie adresse si le commerce a été trouvé dans l'annuaire public, sinon une adresse indicative
    var v = (e.v || '').trim();
    if ((e.r || '').trim()) return esc(e.r.trim()) + (v ? ', ' + esc(v) : '');
    return v ? 'Centre-ville, ' + esc(v) : 'Votre adresse ici';
  }
  function pied(e) { var v = (e.v || '').trim(); return v ? metier(e).mot + ' · ' + esc(v) : metier(e).mot; }

  /* =========================================================
     LES STYLES (30/11, demande du gérant : « au moins 10 styles qui collent à notre direction artistique, innove »)
     Fonds tirés de la banque d'inspirations d'Anas (ses images Gemini) ; jamais la photo d'un autre commerce.
     Chaque style = une tête de site (hero), une typographie, une palette, un fond. Tout reste modifiable.
     ========================================================= */
  var ART = RACINE + 'assets/maquette/art/';
  var POLICES_F = {   // police des titres : [famille, graisse, italique de la fin du titre, espacement]
    'fraunces-i': ['F', 400, 1, '-.02em'], 'fraunces': ['F', 500, 0, '-.015em'], 'instrument-i': ['IS', 400, 1, '-.01em'],
    'instrument': ['IS', 400, 0, '-.01em'], 'fredoka': ['FR', 600, 0, '-.01em'], 'bricolage': ['BG', 600, 0, '-.035em'], 'manrope': ['M', 600, 0, '-.035em']
  };
  var POLICES = { '': 'Celle du style', 'fraunces-i': 'Élégante', 'instrument-i': 'Raffinée', 'fraunces': 'Classique', 'bricolage': 'Moderne', 'fredoka': 'Ronde', 'manrope': 'Simple' };
  var MISES = { '': 'Celle du style', plein: 'Plein écran', duo: 'Côte à côte', arche: 'Arche', carte: 'Carte', cadre: 'Encadrée', affiche: 'Affiche', bento: 'Mosaïque' };
  var STYLES = {
    doree:    { nom: 'Heure dorée',   art: ['doree-pc'],              hero: 'duo',     titre: 'fraunces-i',   p: { fond: '#fbf1e4', encre: '#3b2618', accent: '#b0632a', bouton: '#f4c27f', boutonTexte: '#3b2618', teinte: '#c98b4a' } },
    chateau:  { nom: 'Château',       art: ['chateau-pc'],            hero: 'arche',   titre: 'fraunces',     p: { fond: '#f4efe3', encre: '#26301f', accent: '#9b6a1f', bouton: '#2f3d26', boutonTexte: '#f4efe3', teinte: '#a37a2c' }, orne: 1 },
    eau:      { nom: 'Sous l’eau',    art: ['eau-pc', 'eau-tel'],     hero: 'plein',   titre: 'instrument-i', p: { fond: '#eaf4f4', encre: '#0f2e35', accent: '#1d7a83', bouton: '#bff0ea', boutonTexte: '#0f2e35', teinte: '#1d7a83' }, verre: 1 },
    aurore:   { nom: 'Aurore',        art: ['aurore-pc', 'aurore-tel'], hero: 'cadre', titre: 'instrument',   p: { fond: '#0e1c22', encre: '#e8f1ee', accent: '#7fd6c0', bouton: '#cdeee4', boutonTexte: '#0e1c22', teinte: '#2f7f74' }, sombre: 1 },
    nuage:    { nom: 'Nuage',         art: ['nuage-pc'],              hero: 'carte',   titre: 'fraunces',     p: { fond: '#eef4fa', encre: '#1d2c40', accent: '#4a73a8', bouton: '#1d2c40', boutonTexte: '#eef4fa', teinte: '#7aa0c8' }, verre: 1 },
    rose:     { nom: 'Rose poudré',   art: ['rose-pc'],               hero: 'carte',   titre: 'instrument-i', p: { fond: '#fbf0f2', encre: '#4a2133', accent: '#c0567f', bouton: '#4a2133', boutonTexte: '#fbf0f2', teinte: '#d88aa6' }, verre: 1 },
    prairie:  { nom: 'Prairie',       art: ['prairie-pc'],            hero: 'duo',     titre: 'fraunces-i',   p: { fond: '#f3f2e8', encre: '#25301f', accent: '#5d7d4f', bouton: '#e2e8c8', boutonTexte: '#25301f', teinte: '#7c9a5c' }, gauche: 1 },
    lavande:  { nom: 'Lavande',       art: ['lavande-pc'],            hero: 'duo',     titre: 'fraunces-i',   p: { fond: '#f6f1fa', encre: '#3a2350', accent: '#8a4f9a', bouton: '#ffd3ea', boutonTexte: '#3a2350', teinte: '#8a5fb0' } },
    etoiles:  { nom: 'Nuit étoilée',  art: ['etoiles-pc', 'etoiles-tel'], hero: 'plein', titre: 'instrument-i', p: { fond: '#17122a', encre: '#f1ecfa', accent: '#e8c27a', bouton: '#e8c27a', boutonTexte: '#17122a', teinte: '#5b4a9a' }, sombre: 1 },
    affiche:  { nom: 'Affiche',       art: ['arches-pc'],             hero: 'affiche', titre: 'instrument',   p: { fond: '#ece6da', encre: '#1c1a24', accent: '#5a4a8a', bouton: '#1c1a24', boutonTexte: '#ece6da', teinte: '#5a4a8a' }, droit: 1 },
    soie:     { nom: 'Soie',          art: ['soie-pc'],               hero: 'cadre',   titre: 'instrument-i', p: { fond: '#eef0fa', encre: '#1e2350', accent: '#5160c0', bouton: '#d7dcff', boutonTexte: '#1e2350', teinte: '#5160c0' } },
    bonbon:   { nom: 'Bonbon',        art: [],                        hero: 'bonbon',  titre: 'fredoka',      p: { fond: '#fff4ec', encre: '#3d1f3a', accent: '#ff7a59', bouton: '#ff8a5c', boutonTexte: '#ffffff', teinte: '#ff9ec4' } },
    mosaique: { nom: 'Mosaïque',      art: ['escalier-pc'],           hero: 'bento',   titre: 'bricolage',    p: { fond: '#f2efe9', encre: '#1d1b22', accent: '#5b47c7', bouton: '#1d1b22', boutonTexte: '#f2efe9', teinte: '#7a68d8' } },
    eclat:    { nom: 'Éclat',         art: ['eclat-pc'],              hero: 'plein',   titre: 'bricolage',    p: { fond: '#10143a', encre: '#eef0ff', accent: '#ffd27a', bouton: '#ffd27a', boutonTexte: '#10143a', teinte: '#3a48b0' }, sombre: 1 },
    // 10/12, demande du gérant : styles inspirés de grands sites connus (awesome-design-md, licence MIT), sur la photo du métier.
    // Seules les couleurs et l'allure sont reprises : aucun nom, logo ni police de marque.
    comptoir: { nom: 'Comptoir',      art: [], photo: 1,              hero: 'duo',     titre: 'manrope',      p: { fond: '#f2f0eb', encre: '#1e3932', accent: '#00754a', bouton: '#00754a', boutonTexte: '#ffffff', teinte: '#cba258' } },
    corail:   { nom: 'Corail',        art: [], photo: 1,              hero: 'carte',   titre: 'manrope',      p: { fond: '#fff1ef', encre: '#222222', accent: '#e8364f', bouton: '#ff385c', boutonTexte: '#ffffff', teinte: '#ff385c' } },
    rosso:    { nom: 'Rosso',         art: [], photo: 1,              hero: 'plein',   titre: 'bricolage',    p: { fond: '#181818', encre: '#ffffff', accent: '#ff4a3d', bouton: '#da291c', boutonTexte: '#ffffff', teinte: '#da291c' }, sombre: 1, droit: 1 },
    neon:     { nom: 'Néon',          art: [], photo: 1,              hero: 'plein',   titre: 'bricolage',    p: { fond: '#121212', encre: '#ffffff', accent: '#1ed760', bouton: '#1ed760', boutonTexte: '#121212', teinte: '#1ed760' }, sombre: 1 },
    ornoir:   { nom: 'Or noir',       art: [], photo: 1,              hero: 'plein',   titre: 'manrope',      p: { fond: '#0b0b0b', encre: '#ffffff', accent: '#ffc000', bouton: '#ffc000', boutonTexte: '#000000', teinte: '#ffc000' }, sombre: 1, droit: 1 },
    couture:  { nom: 'Couture',       art: [], photo: 1,              hero: 'cadre',   titre: 'instrument-i', p: { fond: '#f8f7f5', encre: '#111111', accent: '#8a6d3b', bouton: '#111111', boutonTexte: '#f8f7f5', teinte: '#8a6d3b' }, droit: 1 },
    pastel:   { nom: 'Pastel',        art: [], photo: 1,              hero: 'carte',   titre: 'fredoka',      p: { fond: '#fffaf0', encre: '#2a1a14', accent: '#ff6b5a', bouton: '#ffb084', boutonTexte: '#2a1a14', teinte: '#ff6b5a' } },
    epingle:  { nom: 'Épingle',       art: [], photo: 1,              hero: 'bento',   titre: 'manrope',      p: { fond: '#f1f0ea', encre: '#262622', accent: '#e60023', bouton: '#e60023', boutonTexte: '#ffffff', teinte: '#e60023' } },
    braise:   { nom: 'Braise',        art: [], photo: 1,              hero: 'duo',     titre: 'manrope',      p: { fond: '#f3f0ee', encre: '#141413', accent: '#cf4500', bouton: '#f37338', boutonTexte: '#141413', teinte: '#cf4500' } },
    photo:    { nom: 'Photo du métier', art: [],                      hero: 'plein',   titre: 'fraunces-i',   p: null, photo: 1 }
  };
  var ANCIENNES = { doree: 'doree', lavande: 'lavande', mer: 'eau', sauge: 'prairie' };   // vieux liens (?a=…) → styles
  var PLATEFORMES = { ubereats: 'Uber Eats', deliveroo: 'Deliveroo', planity: 'Planity', treatwell: 'Treatwell' };
  var RESEAUX = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  var RUBRIQUES = { offre: 'Prestations', galerie: 'Galerie', histoire: 'Notre histoire', infos: 'Horaires et plan', contact: 'Contact' };
  var ORDRE = ['offre', 'galerie', 'histoire', 'infos', 'contact'];
  function rgb(h) { h = String(h).replace('#', ''); return [0, 2, 4].map(function (k) { return parseInt(h.substr(k, 2), 16) || 0; }); }
  function hex(a) { return '#' + a.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join(''); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex(x.map(function (v, k) { return v + (y[k] - v) * t; })); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function style(e) { return STYLES[e.s] || STYLES[ANCIENNES[e.a]] || STYLES[{ coiffure: 'lavande', beaute: 'rose', barbier: 'etoiles', restaurant: 'doree', pizzeria: 'doree', snack: 'bonbon', creperie: 'chateau', boulangerie: 'doree', patisserie: 'rose', boucherie: 'prairie', traiteur: 'prairie', bar: 'etoiles', fleuriste: 'prairie' }[e.m]] || STYLES.lavande; }
  function palette(e) {   // couleurs du style, ou une palette entière tirée de SA couleur, en clair ou en sombre
    var S = style(e), P = {}, base = S.p || ambiance(e), k;
    for (k in base) P[k] = base[k];
    if (!S.p) { P.fond = base.fond; P.encre = base.encre; }
    if (/^[0-9a-f]{6}$/i.test(e.c || '')) {
      var c = '#' + e.c;
      P.teinte = c; P.bouton = mix(c, '#ffffff', .7); P.boutonTexte = mix(c, '#000000', .72);
      P.accent = lum(c) > .35 ? mix(c, '#000000', .45) : c; P.fond = mix(c, '#ffffff', .94); P.encre = mix(c, '#000000', .8);
    }
    var sombre = e.o ? e.o === 'sombre' : !!S.sombre;
    if (sombre && !(S.sombre && !e.c)) { P.fond = mix(P.teinte, '#000000', .86); P.encre = '#f1ecf4'; P.accent = mix(P.teinte, '#ffffff', .45); P.bouton = mix(P.teinte, '#ffffff', .65); P.boutonTexte = mix(P.teinte, '#000000', .8); }
    if (!sombre && S.sombre && e.o === 'clair') { P.fond = mix(P.teinte, '#ffffff', .93); P.encre = mix(P.teinte, '#000000', .8); P.accent = mix(P.teinte, '#000000', .3); }
    P.sombre = sombre;
    P.carte = sombre ? mix(P.fond, '#ffffff', .07) : (S.verre ? 'rgba(255,255,255,.72)' : '#ffffff');
    P.trait = sombre ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.08)';
    return P;
  }
  function liste(v, ok) { return String(v || '').split(',').filter(function (x) { return ok[x]; }); }
  function item(e, k) { var M = metier(e), v = e['i' + k]; if (v) { var p = v.split('~'); return p[0] ? [p[0], p[1] || '', p[2] || ''] : [M.items[k][0], p[1] || M.items[k][1], p[2] || '']; } return [M.items[k][0], M.items[k][1], '']; }
  function accroche(e) { return (e.t || '').trim() || metier(e).accroche; }
  function appeler(e) { return (e.tel || '').trim() ? 'Appeler le ' + esc(e.tel.trim()) : 'Appeler'; }
  function histoire(e) { return (e.h || '').trim() || ('Ici, vous racontez votre histoire : comment ' + esc(nom(e)) + ' est né, ce qui vous rend fier, ce qui fait revenir vos clients.'); }
  function noteGoogle(e) { var g = String(e.g || '').split('~'); return g[0] ? esc(g[0]) + ' ★ sur Google' + (g[1] ? ' · ' + esc(g[1]) + ' avis' : '') : ''; }
  function ordre(e) { var o = liste(e.ord, RUBRIQUES); ORDRE.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }

  /* Le site complet. pleinEcran : l'aperçu en grand (on peut le parcourir) ; sinon une vignette dans le simulateur. */
  function page(e, pleinEcran, editable, safe) {   // safe : hauteur de l'îlot du téléphone de l'aperçu (le menu passe dessous)
    var M = metier(e), S = style(e), A = palette(e), n = nom(e), sk = STYLES[e.s] ? e.s : Object.keys(STYLES).filter(function (k) { return STYLES[k] === S; })[0];
    var hero = MISES[e.l] && e.l ? e.l : S.hero;
    var pol = POLICES_F[POLICES[e.f] && e.f ? e.f : S.titre];
    var tf = function (taille) { return pol[1] + ' ' + taille + '/1.02 ' + pol[0] + ',' + (pol[0] === 'BG' || pol[0] === 'FR' || pol[0] === 'M' ? 'system-ui,sans-serif' : 'Georgia,serif'); };
    var it = pol[2] ? 'italic' : 'normal';
    var droit = e.k ? e.k === 'droit' : !!S.droit, R = droit ? 4 : 20, RB = droit ? 4 : 28;
    var ts = { s: .8, m: 1, l: 1.22 }[e.ts] || 1;
    // l'image de tête : SA photo, sinon le fond du style (ses images), sinon (style « photo ») une photo d'ambiance du métier
    var artPc = e.maPhoto || (S.art[0] ? ART + S.art[0] + '.webp' : (S.photo ? PH + M.photos[(e.p || 0) % M.photos.length] + '.webp' : ''));
    var artTel = e.maPhoto || (S.art[1] ? ART + S.art[1] + '.webp' : artPc);
    var teint = S.photo && !e.maPhoto ? .34 : (e.c && !e.maPhoto ? .28 : (e.maPhoto ? .1 : 0));
    var cache = liste(e.x, RUBRIQUES), pl = liste(e.pl, PLATEFORMES), rs = liste(e.rs, RESEAUX);
    var an = (e.an || '').trim(), note = noteGoogle(e), sur = A.sombre ? '#ffffff' : A.encre;
    var galerie = (e.galerie && e.galerie.length ? e.galerie : []).slice(0, 4);
    var marque = e.logo ? '<img class="logo" src="' + e.logo + '" alt="' + esc(n) + '">' : '<b class="mq" data-b="nom">' + esc(n) + '</b>';
    var surImage = hero === 'plein';   // le menu est posé sur l'image : en blanc (ailleurs il est sur le fond)
    var css = [
      "@font-face{font-family:F;src:url(assets/fonts/fraunces.woff2) format('woff2');font-weight:100 900}",
      "@font-face{font-family:F;src:url(assets/fonts/fraunces-italic.woff2) format('woff2');font-weight:100 900;font-style:italic}",
      "@font-face{font-family:M;src:url(assets/fonts/manrope.woff2) format('woff2');font-weight:200 800}",
      "@font-face{font-family:IS;src:url(assets/fonts/instrument-serif.woff2) format('woff2')}",
      "@font-face{font-family:IS;src:url(assets/fonts/instrument-serif-italic.woff2) format('woff2');font-style:italic}",
      "@font-face{font-family:FR;src:url(assets/fonts/fredoka.woff2) format('woff2');font-weight:300 700}",
      "@font-face{font-family:BG;src:url(assets/fonts/bricolage.woff2) format('woff2');font-weight:200 800}",
      ':root{--fond:' + A.fond + ';--encre:' + A.encre + ';--accent:' + A.accent + ';--bouton:' + A.bouton + ';--btxt:' + A.boutonTexte + ';--carte:' + A.carte + ';--trait:' + A.trait + ';--r:' + R + 'px;--rb:' + RB + 'px}',
      '*{box-sizing:border-box}html{scroll-behavior:smooth}html,body{margin:0}body{font:400 16px/1.55 M,system-ui,sans-serif;color:var(--encre);background:var(--fond)}a{color:inherit;text-decoration:none}',
      'h1,h2,h3,.mq,li b,footer>b,.num{font-family:' + pol[0] + ',' + (pol[0] === 'BG' || pol[0] === 'FR' || pol[0] === 'M' ? 'system-ui,sans-serif' : 'Georgia,serif') + ';font-weight:' + pol[1] + ';letter-spacing:' + pol[3] + '}',
      'h1 em,h2 em{font-style:' + it + '}h2 em,.hero:not(.sur) h1 em{color:var(--accent)}',
      '.an{position:relative;z-index:6;text-align:center;font-size:14px;padding:8px 16px;background:var(--encre);color:var(--fond)}',
      'nav{position:' + (pleinEcran ? 'fixed' : 'absolute') + ';top:' + (an ? 52 : 20) + 'px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:28px;padding:10px 12px 10px 22px;border-radius:' + (droit ? 6 : 32) + 'px;white-space:nowrap;z-index:5;' +
        (surImage ? 'background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);color:#fff;' : 'background:' + (A.sombre ? 'rgba(20,16,30,.72)' : 'rgba(255,255,255,.78)') + ';border:1px solid var(--trait);color:var(--encre);') +
        'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}',
      'nav.s{background:' + (A.sombre ? 'rgba(20,16,30,.88)' : 'rgba(255,255,255,.9)') + ';color:var(--encre);border-color:var(--trait)}',
      'nav .mq{font-size:20px}nav .logo{height:30px;width:auto;display:block}nav a{font-size:15px;opacity:.88}',
      'nav .c{font-size:14px;padding:8px 16px;border-radius:' + (droit ? 4 : 20) + 'px;opacity:1;' + (surImage ? 'background:#fff;color:#1b1424' : 'background:var(--encre);color:var(--fond)') + '}nav.s .c{background:var(--encre);color:var(--fond)}',
      '.hero{position:relative;min-height:' + (pleinEcran ? '100vh' : '100vh') + ';overflow:hidden}',
      '.art{position:absolute;inset:0;background:url(' + artPc + ') center/cover}',
      teint ? '.art:after{content:"";position:absolute;inset:0;background:' + A.teinte + ';mix-blend-mode:color;opacity:' + teint + '}' : '',
      '.voile{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.26),rgba(0,0,0,.05) 38%,rgba(0,0,0,.42))}',
      '.lieu{font-size:15px;letter-spacing:.02em;opacity:.88;margin:0 0 16px}',
      'h1{font-size:' + Math.round(104 * ts) + 'px;line-height:1;margin:0 0 20px}',
      '.acc{font-size:20px;margin:0 0 32px;max-width:540px;opacity:.92}',
      '.btns{display:flex;gap:12px;flex-wrap:wrap}.b{display:inline-block;padding:15px 26px;border-radius:var(--rb);font-weight:500;font-size:16px}',
      '.b1{background:var(--bouton);color:var(--btxt)}.b2{border:1px solid currentColor;opacity:.9}',
      '.note{display:inline-flex;align-items:center;gap:8px;font-size:14px;margin-top:24px;padding:6px 14px;border-radius:20px;border:1px solid currentColor;opacity:.85}',
      /* --- têtes de site --- */
      '.plein{display:grid;place-items:center;text-align:center;color:#fff}.plein .in{position:relative;padding:0 24px;max-width:980px}.plein .acc{margin-inline:auto}.plein .btns{justify-content:center}.plein h1{text-shadow:0 2px 28px rgba(0,0,0,.2)}',
      '.duo{display:grid;grid-template-columns:1.05fr 1fr;align-items:center}.duo .in{padding:110px 56px 56px 64px}.duo .vis{position:relative;align-self:stretch;margin:24px 24px 24px 0;border-radius:calc(var(--r) + 8px);overflow:hidden}',
      S.gauche ? '.duo{grid-template-columns:1fr 1.05fr}.duo .vis{order:-1;margin:24px 0 24px 24px}' : '',
      '.arche{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:24px;padding:96px 64px 48px}.arche .vis{position:relative;height:78vh;border-radius:999px 999px var(--r) var(--r);overflow:hidden;border:1px solid var(--trait);box-shadow:0 24px 48px -28px rgba(0,0,0,.4)}',
      '.orne{display:flex;align-items:center;gap:12px;color:var(--accent);margin:0 0 20px;font-size:14px;letter-spacing:.08em}.orne:before,.orne:after{content:"";height:1px;width:40px;background:currentColor;opacity:.6}',
      '.carte-h{display:grid;place-items:center;padding:96px 24px 48px}.carte-h .boite{position:relative;text-align:center;max-width:640px;padding:48px 40px;border-radius:calc(var(--r) + 12px);background:' + (A.sombre ? 'rgba(20,16,30,.55)' : 'rgba(255,255,255,.55)') + ';border:1px solid rgba(255,255,255,.6);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}.carte-h .acc{margin-inline:auto}.carte-h .btns{justify-content:center}.carte-h h1{font-size:' + Math.round(80 * ts) + 'px}',
      '.cadre{padding:' + (an ? 124 : 92) + 'px 24px 24px;display:flex}.cadre .vis{position:relative;flex:1;border-radius:calc(var(--r) + 8px);overflow:hidden;display:flex;align-items:flex-end;color:#fff}.cadre .in{position:relative;padding:48px;max-width:760px}',
      '.affiche{padding:' + (an ? 112 : 88) + 'px 48px 32px;display:grid;grid-template-columns:1.2fr 1fr;grid-template-rows:auto 1fr;gap:16px 40px}',
      '.affiche h1{grid-column:1/-1;font-size:' + Math.round(150 * ts) + 'px;line-height:.92;margin:0;border-bottom:1px solid var(--encre);padding-bottom:20px}',
      '.affiche .meta{display:grid;grid-template-columns:1fr 1fr;gap:16px 24px;align-content:start;font-size:14px}.affiche .meta div{border-top:1px solid var(--trait);padding-top:10px}.affiche .meta b{display:block;font-weight:500;margin-bottom:2px}',
      '.affiche .vis{position:relative;min-height:340px;border-radius:999px 999px 0 0;overflow:hidden;grid-row:2}.affiche .in{grid-row:2;align-self:end}',
      '.bonbon{display:grid;place-items:center;text-align:center;background:linear-gradient(170deg,#ffe2cc 0%,#ffd0e1 45%,#e4d6ff 100%)}.bonbon .in{position:relative;z-index:1;padding:0 24px;max-width:860px}.bonbon .acc{margin-inline:auto}.bonbon .btns{justify-content:center}',
      '.bulle{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff 0,rgba(255,255,255,.4) 18%,transparent 42%),radial-gradient(circle at 50% 50%,var(--c1),var(--c2));box-shadow:inset -12px -16px 32px rgba(0,0,0,.08)}',
      '.bento{display:grid;grid-template-columns:1.6fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:14px;padding:' + (an ? 112 : 88) + 'px 24px 24px;height:100vh;min-height:620px}',
      '.bento>div{border-radius:calc(var(--r) + 4px);background:var(--carte);border:1px solid var(--trait);padding:24px;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}',
      '.bento .t-main{grid-row:1/3;color:#fff;justify-content:flex-end}.bento .t-main .in{position:relative}.bento .t-main h1{font-size:' + Math.round(84 * ts) + 'px}',
      '.bento .t-main h1 em{color:inherit}.bento .t-acc{background:var(--accent);color:#fff}.bento .num{font-size:40px;line-height:1}.bento small{opacity:.72;font-size:14px}',
      /* --- sections --- */
      '.infos{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 40px;padding:22px 24px;background:var(--carte);font-size:15px;border-bottom:1px solid var(--trait)}.infos div{display:flex;gap:8px;align-items:center}',
      '.infos i{width:8px;height:8px;border-radius:4px;background:#3f9a5f;display:inline-block}',
      '.plats{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;padding:20px 24px 0;font-size:14px}.plats span{opacity:.7;align-self:center}.plats b{font-weight:500;padding:8px 16px;border-radius:var(--rb);background:var(--carte);border:1px solid var(--trait)}',
      'section{max-width:1040px;margin:0 auto;padding:72px 32px}h2{font-size:42px;line-height:1.08;margin:0 0 32px;text-align:center}',
      'ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}li{background:var(--carte);border-radius:var(--r);padding:26px 24px;display:grid;gap:6px;border:1px solid var(--trait)}',
      'li b{font-size:24px;line-height:1.15}li span{opacity:.72}li i{font-style:normal;color:var(--accent);font-weight:600;margin-top:6px}',
      '.gal{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:200px 200px;gap:12px}.g{border-radius:var(--r);background:center/cover;position:relative;overflow:hidden}.g:first-child{grid-row:span 2}',
      '.g.vide{background:var(--carte);border:1px dashed var(--trait);display:grid;place-items:center;color:inherit;opacity:.75;font-size:14px}',
      '.hist{display:grid;grid-template-columns:1fr 1.3fr;gap:40px;align-items:center}.hist .g{min-height:300px}.hist p{font-size:19px;line-height:1.6;margin:0}.hist h2{text-align:left;margin-bottom:16px}',
      '.duo2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}.carte{background:var(--carte);border-radius:var(--r);padding:28px;border:1px solid var(--trait)}',
      '.carte h3{font-size:26px;margin:0 0 16px}table{width:100%;border-collapse:collapse;font-size:15px}td{padding:10px 0;border-bottom:1px solid var(--trait)}td+td{text-align:right;opacity:.82}',
      '.plan{position:relative;min-height:220px;border-radius:calc(var(--r) - 6px);overflow:hidden;background:var(--fond);background-image:linear-gradient(90deg,var(--trait) 1px,transparent 1px),linear-gradient(0deg,var(--trait) 1px,transparent 1px),linear-gradient(35deg,transparent 46%,var(--carte) 46%,var(--carte) 54%,transparent 54%),linear-gradient(-20deg,transparent 47%,var(--carte) 47%,var(--carte) 52%,transparent 52%);background-size:40px 40px,40px 40px,100% 100%,100% 100%}',
      '.pin{position:absolute;left:50%;top:46%;width:28px;height:28px;margin:-28px 0 0 -14px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--accent);box-shadow:0 6px 12px rgba(0,0,0,.2)}.pin:after{content:"";position:absolute;inset:9px;border-radius:50%;background:#fff}.adr{margin:16px 0 0;font-size:15px}',
      '.fin{text-align:center;background:' + (A.sombre ? 'var(--carte)' : 'var(--encre)') + ';color:' + (A.sombre ? 'var(--encre)' : 'var(--fond)') + ';border-radius:calc(var(--r) + 8px);padding:56px 24px;margin:0 auto 72px;max-width:976px}.fin h2{color:inherit;margin-bottom:12px}.fin h2 em{color:inherit}.fin p{opacity:.8;margin:0 0 28px}.fin .b{margin:4px 6px}',
      'footer{text-align:center;padding:0 24px 48px;font-size:14px}footer>b{font-size:22px;display:block;margin-bottom:4px}footer>span{opacity:.72}.rs{display:flex;justify-content:center;gap:16px;margin-top:12px;opacity:.8}.rs a{text-decoration:underline;text-underline-offset:3px}',
      '.wa{position:fixed;right:20px;bottom:' + (pleinEcran ? 96 : 20) + 'px;z-index:8;width:56px;height:56px;border-radius:28px;background:#25a55f;color:#fff;display:grid;place-items:center;box-shadow:0 10px 24px -8px rgba(0,0,0,.35)}.wa svg{width:26px;height:26px}',
      pleinEcran ? 'body{padding-bottom:88px}' : '',
      editable ? '[contenteditable]{outline:1px dashed transparent;outline-offset:4px;border-radius:4px;cursor:text;transition:outline-color .2s}[contenteditable]:hover{outline-color:currentColor}[contenteditable]:focus{outline:2px solid ' + A.accent + ';}' : '',
      e.anim === 'non' ? '' : '@media(prefers-reduced-motion:no-preference){.in>*{animation:monte .9s cubic-bezier(.2,.8,.2,1) both}.in>*:nth-child(2){animation-delay:.08s}.in>*:nth-child(3){animation-delay:.16s}.in>*:nth-child(4){animation-delay:.24s}@keyframes monte{from{opacity:0;transform:translateY(16px)}}}',
      '@media(max-width:600px){nav{gap:14px;top:' + ((an ? 48 : 14) + (safe || 0)) + 'px;padding:8px 8px 8px 18px;max-width:calc(100% - 28px)}nav a:not(.c){display:none}nav .mq{font-size:18px;overflow:hidden;text-overflow:ellipsis}' +
        '.an{font-size:12px;padding:' + (8 + (safe || 0)) + 'px 12px 8px}.carte-h{padding-top:' + (96 + (safe || 0)) + 'px}' + (safe ? 'body{padding-bottom:80px}' : '') + '.art{background-image:url(' + artTel + ')}h1{font-size:' + Math.round(54 * ts) + 'px}.acc{font-size:17px}.hero{min-height:88vh}' +
        '.duo,.arche{grid-template-columns:1fr;padding:0}.duo .vis,.arche .vis{order:-1;margin:' + ((an ? 100 : 76) + (safe || 0)) + 'px 14px 0;min-height:40vh;height:40vh}.duo .in,.arche .in{padding:24px 22px 32px}.arche .vis{border-radius:999px 999px var(--r) var(--r)}' +
        '.carte-h .boite{padding:32px 22px}.carte-h h1{font-size:' + Math.round(48 * ts) + 'px}.cadre{padding:' + ((an ? 100 : 76) + (safe || 0)) + 'px 12px 12px}.cadre .in{padding:28px 20px}' +
        '.affiche{grid-template-columns:1fr;padding:' + ((an ? 100 : 76) + (safe || 0)) + 'px 20px 24px}.affiche h1{font-size:' + Math.round(68 * ts) + 'px}.affiche .vis{grid-row:auto;min-height:260px}.affiche .in{grid-row:auto}' +
        '.bento .num{font-size:26px!important}.bento>div:not(.t-main){min-height:120px;padding:16px}.bento{grid-template-columns:1fr 1fr;grid-template-rows:auto;height:auto;padding:' + ((an ? 100 : 76) + (safe || 0)) + 'px 12px 12px}.bento .t-main{grid-column:1/-1;grid-row:auto;min-height:60vh}.bento .t-main h1{font-size:' + Math.round(48 * ts) + 'px}' +
        '.infos{flex-direction:column;align-items:center;gap:10px;padding:18px}section{padding:48px 20px}h2{font-size:32px}ul{grid-template-columns:1fr;gap:12px}li{padding:20px}' +
        '.gal{grid-template-columns:1fr 1fr;grid-template-rows:200px 130px}.g:first-child{grid-row:auto;grid-column:span 2}.hist{grid-template-columns:1fr;gap:20px}.hist .g{min-height:200px}.fin{margin:0 16px 48px;padding:44px 20px}}',
      '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}'
    ].join('');
    var lieuTxt = '<p class="lieu" data-b="lieu">' + lieu(e) + '</p>';
    var btns = '<div class="btns"><a class="b b1" href="#offre">' + M.cta + '</a><a class="b b2" href="#infos">Nous trouver</a></div>';
    var noteTxt = note ? '<div><span class="note" data-b="note">' + note + '</span></div>' : '';
    var texte = function (pre) { return '<div class="in">' + (pre || '') + lieuTxt + '<h1 data-b="titre">' + titre(n) + '</h1><p class="acc" data-b="acc">' + esc(accroche(e)) + '</p>' + btns + noteTxt + '</div>'; };
    var art = '<div class="art"></div>';
    var tete;
    if (hero === 'duo') tete = '<header class="hero duo">' + texte() + '<div class="vis">' + art + '</div></header>';
    else if (hero === 'arche') tete = '<header class="hero arche">' + texte(S.orne ? '<p class="orne">Depuis toujours</p>' : '') + '<div class="vis">' + art + '</div></header>';
    else if (hero === 'carte') tete = '<header class="hero carte-h">' + art + '<div class="boite">' + texte() + '</div></header>';
    else if (hero === 'cadre') tete = '<header class="hero cadre sur"><div class="vis">' + art + '<div class="voile"></div>' + texte() + '</div></header>';
    else if (hero === 'affiche') {
      var h0 = M.horaires[0];
      tete = '<header class="hero affiche"><h1 data-b="titre">' + titre(n) + '</h1><div class="vis">' + art + '</div>' +
        '<div class="in">' + lieuTxt + '<p class="acc" data-b="acc">' + esc(accroche(e)) + '</p><div class="meta"><div><b>Ouvert</b>' + h0[0] + '<br>' + h0[1] + '</div><div><b>Adresse</b><span data-b="adresse">' + adresse(e) + '</span></div>' +
        '<div><b>Téléphone</b><span data-b="tel">' + appeler(e) + '</span></div><div><b>' + M.section + '</b>' + esc(item(e, 0)[0]) + ', ' + esc(item(e, 1)[0]).toLowerCase() + '…</div></div><br>' + btns + noteTxt + '</div></header>';
    }
    else if (hero === 'bonbon') {
      var b = function (x, y, t, c1, c2) { return '<i class="bulle" style="left:' + x + '%;top:' + y + '%;width:' + t + 'px;height:' + t + 'px;--c1:' + c1 + ';--c2:' + c2 + '"></i>'; };
      tete = '<header class="hero bonbon">' + (e.maPhoto ? art + '<div class="voile"></div>' : b(8, 18, 120, '#ffb38a', '#ff7a59') + b(80, 14, 90, '#ffc2e0', '#ff7fb0') + b(72, 66, 150, '#d9c8ff', '#9f86ff') + b(14, 70, 70, '#ffe6a8', '#ffc34d') + b(46, 82, 48, '#c8f0ff', '#7fc8ff')) + texte() + '</header>';
    }
    else if (hero === 'bento') {
      var h1 = M.horaires[0];
      tete = '<header class="hero bento"><div class="t-main">' + art + '<div class="voile"></div>' + texte() + '</div>' +
        '<div><small>Ouvert</small><span class="num">' + h1[1].split('·')[0].trim() + '</span><small>' + h1[0] + '</small></div>' +
        '<div class="t-acc"><small>' + M.section + '</small><span class="num" style="font-size:28px">' + esc(item(e, 0)[0]) + '</span><small>' + esc(item(e, 0)[1]) + '</small></div>' +
        '<div><div class="plan" style="position:absolute;inset:0;border-radius:0"><span class="pin"></span></div><small style="position:relative;background:var(--carte);padding:4px 10px;border-radius:12px;width:fit-content" data-b="adresse">' + adresse(e) + '</small></div>' +
        '<div><small>Une question ?</small><span class="num" style="font-size:24px" data-b="tel">' + appeler(e) + '</span></div></header>';
    }
    else tete = '<header class="hero plein sur">' + art + '<div class="voile"></div>' + texte() + '</header>';
    // sections, dans l'ordre choisi
    var items = [0, 1, 2].map(function (k) { var x = item(e, k); return '<li><b data-b="i' + k + 't">' + esc(x[0]) + '</b><span data-b="i' + k + 'd">' + esc(x[1]) + '</span>' + (x[2] ? '<i data-b="i' + k + 'p">' + esc(x[2]) + '</i>' : '') + '</li>'; }).join('');
    var tuiles = [0, 1, 2].map(function (k) {
      if (galerie[k]) return '<div class="g" style="background-image:url(' + galerie[k] + ')"></div>';
      if (k === 0 && e.maPhoto) return '<div class="g" style="background-image:url(' + e.maPhoto + ')"></div>';
      return '<div class="g vide">Votre photo</div>';
    }).join('');
    var hor = M.horaires.map(function (h) { return '<tr><td>' + h[0] + '</td><td>' + h[1] + '</td></tr>'; }).join('');
    var blocs = {
      offre: '<section id="offre"><h2>' + M.section.replace(/(\S+)$/, '<em>$1</em>') + '</h2><ul>' + items + '</ul></section>',
      galerie: '<section><h2>En <em>images</em></h2><div class="gal">' + tuiles + '</div></section>',
      histoire: (e.h || '').trim() ? '<section><div class="hist"><div class="g' + (galerie[3] || e.maPhoto ? '' : ' vide') + '"' + (galerie[3] || e.maPhoto ? ' style="background-image:url(' + (galerie[3] || e.maPhoto) + ')"' : '') + '>' + (galerie[3] || e.maPhoto ? '' : 'Votre photo') + '</div><div><h2>Notre <em>histoire</em></h2><p data-b="h">' + histoire(e) + '</p></div></div></section>' : '',
      infos: '<section id="infos"><div class="duo2"><div class="carte"><h3>Horaires</h3><table>' + hor + '</table></div><div class="carte"><h3>Nous trouver</h3><div class="plan"><span class="pin"></span></div><p class="adr" data-b="adresse">' + adresse(e) + '</p></div></div></section>',
      contact: '<div class="fin" id="contact"><h2>Une <em>question</em> ?</h2><p>Appelez-nous ou écrivez-nous, on vous répond vite.</p><span class="b b1" data-b="tel">' + appeler(e) + '</span><span class="b b2">Écrire un message</span></div>'
    };
    var corps = ordre(e).filter(function (x) { return cache.indexOf(x) < 0; }).map(function (x) { return blocs[x]; }).join('');
    var html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + RACINE + '"><title>' + esc(n) + '</title><style>' + css + '</style></head><body data-style="' + sk + '">' +
      '<div style="position:relative">' + (an ? '<div class="an" data-b="an">' + esc(an) + '</div>' : '') +
      '<nav id="nav">' + marque + '<a href="#offre">' + M.section + '</a><a href="#infos">Horaires</a><a class="c" href="#contact">Nous contacter</a></nav>' + tete + '</div>' +
      '<div class="infos"><div><i></i>Ouvert aujourd’hui</div><div data-b="adresse">' + adresse(e) + '</div><div data-b="tel">' + appeler(e) + '</div></div>' +
      (pl.length ? '<div class="plats"><span>Retrouvez-nous aussi sur</span>' + pl.map(function (x) { return '<b>' + PLATEFORMES[x] + '</b>'; }).join('') + '</div>' : '') +
      corps +
      '<footer><b data-b="nom">' + esc(n) + '</b><span data-b="pied">' + pied(e) + '</span>' + (rs.length ? '<div class="rs">' + rs.map(function (x) { return '<a>' + RESEAUX[x] + '</a>'; }).join('') + '</div>' : '') + '</footer>' +
      (e.wa === '1' ? '<a class="wa" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></a>' : '') +
      '</body></html>';
    // dans le simulateur : on touche un texte du site et on tape par-dessus (le titre, l'accroche, les prestations, l'histoire, le bandeau)
    if (editable) html = html.replace(/data-b="(titre|acc|i[012][tdp]|h|an)"/g, 'data-b="$1" contenteditable="plaintext-only" spellcheck="false"');
    return html;
  }

  /* Remplace seulement les textes (pendant la saisie) : pas de rechargement, pas de clignotement. */
  function textes(doc, e) {
    if (!doc || !doc.body) return;
    var n = nom(e), set = function (sel, h) { doc.querySelectorAll(sel).forEach(function (x) { x.innerHTML = h; }); };
    set('[data-b="nom"]', esc(n)); set('[data-b="adresse"]', adresse(e)); set('[data-b="titre"]', titre(n));
    set('[data-b="lieu"]', lieu(e)); set('[data-b="pied"]', pied(e)); set('[data-b="acc"]', esc(accroche(e))); set('[data-b="tel"]', appeler(e));
    set('[data-b="an"]', esc((e.an || '').trim())); set('[data-b="h"]', histoire(e)); set('[data-b="note"]', noteGoogle(e));
    [0, 1, 2].forEach(function (k) { var x = item(e, k); set('[data-b="i' + k + 't"]', esc(x[0])); set('[data-b="i' + k + 'd"]', esc(x[1])); set('[data-b="i' + k + 'p"]', esc(x[2])); });
  }

  /* Liens : le simulateur (pour modifier) ou l'aperçu en grand (pour montrer). Tout le site tient dans l'adresse (sauf ses photos). */
  var CLES = ['n', 'm', 'v', 's', 'a', 'p', 'r', 'c', 'f', 'l', 'k', 'o', 'ts', 't', 'i0', 'i1', 'i2', 'an', 'tel', 'h', 'g', 'x', 'ord', 'rs', 'pl', 'wa', 'anim'];
  function lien(e, cible) {
    var q = new URLSearchParams();
    CLES.forEach(function (k) { var v = e[k]; if (v !== undefined && v !== null && String(v).trim() !== '' && !(k === 'p' && !v)) q.set(k, String(v).trim()); });
    if (!q.get('m')) q.set('m', e.m);
    return 'https://astelsia.fr/maquette/' + (cible === 'apercu' ? 'apercu/' : '') + '?' + q.toString();
  }
  function depuisAdresse(q, defaut) {
    var g = function (k, max) { return (q.get(k) || '').slice(0, max || 40); };
    return { n: g('n', 34), v: g('v', 34), m: METIERS[q.get('m')] ? q.get('m') : (defaut || 'coiffure'),
      s: STYLES[q.get('s')] ? q.get('s') : '', a: AMBIANCES[q.get('a')] ? q.get('a') : '', p: Math.max(0, parseInt(q.get('p'), 10) || 0), r: g('r', 60),
      c: /^[0-9a-f]{6}$/i.test(q.get('c') || '') ? q.get('c') : '', f: POLICES[q.get('f')] && q.get('f') ? q.get('f') : '', l: MISES[q.get('l')] && q.get('l') ? q.get('l') : '',
      k: { droit: 1, rond: 1 }[q.get('k')] ? q.get('k') : '', o: { sombre: 1, clair: 1 }[q.get('o')] ? q.get('o') : '', ts: { s: 1, l: 1 }[q.get('ts')] ? q.get('ts') : '',
      t: g('t', 120), an: g('an', 80), tel: g('tel', 20), h: g('h', 400), g: g('g', 16),
      i0: g('i0', 80), i1: g('i1', 80), i2: g('i2', 80), x: liste(q.get('x'), RUBRIQUES).join(','), ord: liste(q.get('ord'), RUBRIQUES).join(','),
      rs: liste(q.get('rs'), RESEAUX).join(','), pl: liste(q.get('pl'), PLATEFORMES).join(','), wa: q.get('wa') === '1' ? '1' : '', anim: q.get('anim') === 'non' ? 'non' : '' };
  }

  /* Code d'activité officiel (NAF) → métier du simulateur */
  function depuisNaf(naf) {
    var n = String(naf || '').replace(/\./g, '').toUpperCase();
    var t = { '9602A': 'coiffure', '9602B': 'beaute', '9604Z': 'beaute', '5610A': 'restaurant', '5610B': 'restaurant', '5610C': 'snack', '5621Z': 'traiteur',
      '5630Z': 'bar', '1071C': 'boulangerie', '4724Z': 'boulangerie', '1071D': 'patisserie', '4722Z': 'boucherie', '1013B': 'boucherie', '4776Z': 'fleuriste',
      '4729Z': 'traiteur', '4711B': 'traiteur' };
    return t[n] || '';
  }

  function statutBlanc(e) {   // icônes de la barre d'état du téléphone : blanches si le haut du site est sombre (photo, nuit, bandeau foncé)
    var S = style(e), hero = MISES[e.l] && e.l ? e.l : S.hero, A = palette(e);
    if ((e.an || '').trim()) return !A.sombre;
    return A.sombre || hero === 'plein' || hero === 'cadre' || hero === 'bento';
  }
  window.Maquette = { statutBlanc: statutBlanc, depuisNaf: depuisNaf, palette: palette, STYLES: STYLES, ART: ART, style: style, ordre: ordre, POLICES: POLICES, MISES: MISES, PLATEFORMES: PLATEFORMES, RESEAUX: RESEAUX, RUBRIQUES: RUBRIQUES, item: item, METIERS: METIERS, AMBIANCES: AMBIANCES, page: page, textes: textes, lien: lien, nom: nom, metier: metier, slug: slug, depuisAdresse: depuisAdresse };
})();
