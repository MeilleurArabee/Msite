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

  /* ---------- Personnalisation : couleurs libres, police, mise en page, coins, fond ---------- */
  var POLICES = { elegante: 'Élégante', moderne: 'Moderne', classique: 'Classique' };
  var MISES = { plein: 'Plein écran', duo: 'Côte à côte', cadre: 'Encadrée' };
  var PLATEFORMES = { ubereats: 'Uber Eats', deliveroo: 'Deliveroo', planity: 'Planity', treatwell: 'Treatwell' };
  var RESEAUX = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  var RUBRIQUES = { galerie: 'Galerie', horaires: 'Horaires', plan: 'Plan', contact: 'Contact' };
  function rgb(h) { h = String(h).replace('#', ''); return [0, 2, 4].map(function (k) { return parseInt(h.substr(k, 2), 16) || 0; }); }
  function hex(a) { return '#' + a.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join(''); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex(x.map(function (v, k) { return v + (y[k] - v) * t; })); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function palette(e) {   // l'ambiance choisie, ou une palette entière tirée de SA couleur
    var A = ambiance(e), P = {};
    for (var k in A) P[k] = A[k];
    if (/^[0-9a-f]{6}$/i.test(e.c || '')) {
      var c = '#' + e.c;
      P.teinte = c; P.lumiere = mix(c, '#ffffff', .6); P.bouton = mix(c, '#ffffff', .72); P.boutonTexte = mix(c, '#000000', .72);
      P.accent = lum(c) > .35 ? mix(c, '#000000', .45) : c; P.fond = mix(c, '#ffffff', .94); P.encre = mix(c, '#000000', .8);
    }
    P.carte = '#ffffff';
    if (e.o === 'sombre') { P.fond = mix(P.teinte, '#000000', .88); P.encre = '#f4ece2'; P.carte = mix(P.teinte, '#000000', .78); P.accent = mix(P.teinte, '#ffffff', .45); }
    return P;
  }
  function liste(v, ok) { return String(v || '').split(',').filter(function (x) { return ok[x]; }); }
  function item(e, k) { var M = metier(e), v = e['i' + k]; if (v) { var p = v.split('~'); return [p[0] || M.items[k][0], p[1] || '']; } return M.items[k]; }
  function accroche(e) { return (e.t || '').trim() || metier(e).accroche; }
  function appeler(e) { return (e.tel || '').trim() ? 'Appeler le ' + esc(e.tel.trim()) : 'Appeler'; }

  /* Le site complet. pleinEcran : l'aperçu en grand (on peut le parcourir) ; sinon une vignette dans le simulateur. */
  function page(e, pleinEcran) {
    var M = metier(e), A = palette(e), n = nom(e);
    var photo = e.maPhoto || (PH + M.photos[(e.p || 0) % M.photos.length] + '.webp');
    var force = e.maPhoto ? .14 : (/^[0-9a-f]{6}$/i.test(e.c || '') ? .3 : .38);   // la photo du commerçant est à peine teintée : c'est SA boutique
    var cache = liste(e.x, RUBRIQUES), pl = liste(e.pl, PLATEFORMES), rs = liste(e.rs, RESEAUX);
    var mise = MISES[e.l] ? e.l : 'plein', droit = e.k === 'droit', R = droit ? 6 : 20, RB = droit ? 6 : 28;
    var police = POLICES[e.f] ? e.f : 'elegante';
    var tf = police === 'moderne' ? '600 {s}/1.02 M,system-ui,sans-serif' : (police === 'classique' ? '500 {s}/1.05 F,serif' : '400 {s}/1 F,serif');
    var ls = police === 'moderne' ? '-.035em' : '-.02em';
    var emStyle = police === 'elegante' ? 'italic' : 'normal';
    var items = [0, 1, 2].map(function (k) { var x = item(e, k); return '<li><b data-b="i' + k + 't">' + esc(x[0]) + '</b><span data-b="i' + k + 'd">' + esc(x[1]) + '</span></li>'; }).join('');
    var gal = (e.maPhoto ? [e.maPhoto].concat(M.galerie.slice(0, 2).map(function (g) { return PH + g + '.webp'; })) : M.galerie.map(function (g) { return PH + g + '.webp'; }))
      .map(function (u) { return '<div class="g" style="background-image:url(' + u + ')"></div>'; }).join('');
    var hor = M.horaires.map(function (h) { return '<tr><td>' + h[0] + '</td><td>' + h[1] + '</td></tr>'; }).join('');
    var sec = M.section.replace(/(\S+)$/, '<em>$1</em>');
    var an = (e.an || '').trim();
    var surFond = mise !== 'plein';   // texte foncé sur le fond (pas sur la photo)
    var marque = e.logo ? '<img class="logo" src="' + e.logo + '" alt="' + esc(n) + '">' : '<b data-b="nom">' + esc(n) + '</b>';
    var css = '<style>' +
      "@font-face{font-family:F;src:url(assets/fonts/fraunces.woff2) format('woff2');font-weight:100 900}" +
      "@font-face{font-family:F;src:url(assets/fonts/fraunces-italic.woff2) format('woff2');font-weight:100 900;font-style:italic}" +
      "@font-face{font-family:M;src:url(assets/fonts/manrope.woff2) format('woff2');font-weight:200 800}" +
      '*{box-sizing:border-box}html{scroll-behavior:smooth}html,body{margin:0}body{font:400 16px/1.5 M,system-ui,sans-serif;color:' + A.encre + ';background:' + A.fond + '}a{color:inherit;text-decoration:none}' +
      '.an{position:absolute;top:0;left:0;right:0;z-index:6;text-align:center;font-size:14px;padding:8px 16px;background:' + A.encre + ';color:' + A.fond + '}' +
      '.hero{position:relative;height:100vh;min-height:560px;overflow:hidden}' +
      '.ph{position:absolute;inset:0;background:url(' + photo + ') center/cover' + (pleinEcran ? ';transform:scale(1.04);animation:z 1.2s cubic-bezier(.2,.8,.2,1) forwards' : '') + '}@keyframes z{to{transform:scale(1)}}' +
      '.t1{position:absolute;inset:0;background:' + A.teinte + ';mix-blend-mode:color;opacity:' + force + '}' +
      '.t2{position:absolute;inset:0;background:' + A.lumiere + ';mix-blend-mode:soft-light;opacity:' + (force + .12) + '}' +
      '.t3{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.3),rgba(0,0,0,.08) 35%,rgba(0,0,0,.45))}' +
      'nav{position:' + (pleinEcran ? 'fixed' : 'absolute') + ';top:' + (an ? 52 : 24) + 'px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:32px;padding:12px 16px 12px 24px;border-radius:' + (droit ? 8 : 32) + 'px;' +
      'background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);white-space:nowrap;z-index:5;color:#fff}' +
      'nav.s{background:' + (e.o === 'sombre' ? 'rgba(20,16,24,.86)' : 'rgba(255,255,255,.86)') + ';color:' + A.encre + ';border-color:rgba(0,0,0,.06)}' +
      'nav b{font:' + tf.replace('{s}', '20px') + '}nav .logo{height:28px;width:auto;display:block}nav a{font-size:15px;opacity:.9}' +
      'nav .c{font-size:14px;background:#fff;color:' + (e.o === 'sombre' ? '#1b1424' : A.encre) + ';padding:8px 16px;border-radius:' + (droit ? 6 : 20) + 'px;opacity:1}nav.s .c{background:' + A.encre + ';color:' + A.fond + '}' +
      '.in{position:relative;z-index:1;padding:0 24px;max-width:960px}.lieu{font-size:15px;letter-spacing:.02em;opacity:.92;margin:0 0 16px}' +
      'h1{font:' + tf.replace('{s}', 'clamp(48px,9vw,112px)') + ';letter-spacing:' + ls + ';margin:0 0 20px}h1 em{font-style:' + emStyle + '}' +
      '.acc{font-size:clamp(17px,2vw,21px);margin:0 0 32px;max-width:560px;opacity:.95}.btns{display:flex;gap:12px;flex-wrap:wrap}' +
      '.b{display:inline-block;padding:16px 28px;border-radius:' + RB + 'px;font-weight:500;font-size:16px}.b1{background:' + A.bouton + ';color:' + A.boutonTexte + '}' +
      '.b2{border:1px solid currentColor;background:rgba(255,255,255,.12)}' +
      /* mise en page plein écran */
      '.plein{display:grid;place-items:center;text-align:center;color:#fff}.plein .acc{margin-left:auto;margin-right:auto}.plein .btns{justify-content:center}.plein h1{text-shadow:0 2px 24px rgba(0,0,0,.18)}' +
      /* côte à côte */
      '.duo-h{display:grid;grid-template-columns:1.05fr 1fr;align-items:center;background:' + A.fond + ';color:' + A.encre + '}.duo-h .in{padding:96px 56px 48px 64px}' +
      '.duo-h .vis{position:relative;height:calc(100% - 48px);margin:24px 24px 24px 0;border-radius:' + (R + 8) + 'px;overflow:hidden}.duo-h h1 em,.cadre-h h1 em{color:' + A.accent + '}' +
      /* encadrée */
      '.cadre-h{background:' + A.fond + ';color:#fff;padding:' + (an ? 120 : 96) + 'px 24px 24px}.cadre-h .vis{position:relative;height:100%;border-radius:' + (R + 8) + 'px;overflow:hidden;display:flex;align-items:flex-end}' +
      '.cadre-h .in{padding:48px;max-width:760px}.cadre-h h1 em{color:#fff}' +
      (surFond ? 'nav{background:rgba(255,255,255,.7);color:' + A.encre + ';border-color:rgba(0,0,0,.06)}nav .c{background:' + A.encre + ';color:' + A.fond + '}' : '') +
      (e.o === 'sombre' && surFond ? 'nav{background:rgba(20,16,24,.7)}' : '') +
      '.infos{display:flex;justify-content:center;gap:48px;padding:24px;background:' + A.carte + ';font-size:15px;border-bottom:1px solid rgba(127,127,127,.12)}.infos div{display:flex;gap:8px;align-items:center}' +
      '.infos i{width:8px;height:8px;border-radius:4px;background:#3f9a5f;display:inline-block}' +
      '.plats{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 24px 0;font-size:14px}.plats span{opacity:.7}.plats b{font-weight:500;padding:8px 16px;border-radius:' + (droit ? 6 : 20) + 'px;background:' + A.carte + ';border:1px solid rgba(127,127,127,.15)}' +
      'section{max-width:1040px;margin:0 auto;padding:72px 32px}h2{font:' + tf.replace('{s}', '40px') + ';letter-spacing:' + ls + ';margin:0 0 32px;text-align:center}h2 em{color:' + A.accent + ';font-style:' + emStyle + '}' +
      'ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}li{background:' + A.carte + ';border-radius:' + R + 'px;padding:28px 24px;display:grid;gap:8px;border:1px solid rgba(127,127,127,.1)}' +
      'li b{font:' + tf.replace('{s}', '22px') + '}li span{opacity:.72}' +
      '.gal{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:200px 200px;gap:12px}.g{border-radius:' + R + 'px;background:center/cover}.g:first-child{grid-row:span 2}' +
      '.duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;align-items:stretch}.carte{background:' + A.carte + ';border-radius:' + R + 'px;padding:28px;border:1px solid rgba(127,127,127,.1)}' +
      '.carte h3{font:' + tf.replace('{s}', '24px') + ';margin:0 0 16px}table{width:100%;border-collapse:collapse;font-size:15px}td{padding:10px 0;border-bottom:1px solid rgba(127,127,127,.15)}td+td{text-align:right;opacity:.8}' +
      '.plan{position:relative;min-height:220px;border-radius:' + Math.max(4, R - 6) + 'px;overflow:hidden;background:' + A.fond + ';' +
      'background-image:linear-gradient(90deg,rgba(127,127,127,.12) 1px,transparent 1px),linear-gradient(0deg,rgba(127,127,127,.12) 1px,transparent 1px),linear-gradient(35deg,transparent 46%,' + A.carte + ' 46%,' + A.carte + ' 54%,transparent 54%),linear-gradient(-20deg,transparent 47%,' + A.carte + ' 47%,' + A.carte + ' 52%,transparent 52%);' +
      'background-size:40px 40px,40px 40px,100% 100%,100% 100%}.pin{position:absolute;left:50%;top:46%;width:28px;height:28px;margin:-28px 0 0 -14px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:' + A.accent + ';box-shadow:0 6px 12px rgba(0,0,0,.2)}' +
      '.pin:after{content:"";position:absolute;inset:9px;border-radius:50%;background:#fff}.adr{margin:16px 0 0;font-size:15px}' +
      '.fin{text-align:center;background:' + (e.o === 'sombre' ? A.carte : A.encre) + ';color:#fff;border-radius:' + (R + 8) + 'px;padding:56px 24px;margin:0 auto 72px;max-width:976px}.fin h2{color:#fff;margin-bottom:12px}.fin p{opacity:.8;margin:0 0 28px}' +
      '.fin .b{margin:4px 6px}.fin .b2{color:#fff}' +
      'footer{text-align:center;padding:0 24px 48px;font-size:14px}footer>b{font:' + tf.replace('{s}', '20px') + ';display:block;margin-bottom:4px}footer>span{opacity:.72}' +
      '.rs{display:flex;justify-content:center;gap:16px;margin-top:12px;opacity:.8}.rs a{text-decoration:underline;text-underline-offset:3px}' +
      (pleinEcran ? 'body{padding-bottom:88px}' : '') +
      '@media(max-width:600px){nav{gap:16px;top:' + (an ? 48 : 16) + 'px;padding:10px 10px 10px 20px;max-width:calc(100% - 32px)}nav a:not(.c){display:none}nav b{font-size:18px;overflow:hidden;text-overflow:ellipsis}' +
      '.an{font-size:12px;padding:8px 12px}.hero{min-height:640px;height:88vh}h1{font-size:54px}.infos{flex-direction:column;gap:12px;align-items:center;padding:20px}' +
      '.duo-h{grid-template-columns:1fr;grid-template-rows:44% 1fr;align-items:stretch}.duo-h .vis{order:-1;margin:' + (an ? 104 : 80) + 'px 16px 0;height:auto;min-height:200px}.duo-h .in{align-self:center}.duo-h .in{padding:24px 24px 32px}' +
      '.cadre-h{padding:' + (an ? 104 : 80) + 'px 12px 12px}.cadre-h .in{padding:28px 20px}' +
      'section{padding:48px 20px}h2{font-size:32px}ul{grid-template-columns:1fr;gap:12px}li{padding:20px}.gal{grid-template-columns:1fr 1fr;grid-template-rows:220px 140px}.g:first-child{grid-row:auto;grid-column:span 2}' +
      '.fin{margin:0 16px 48px;padding:44px 20px}}@media(prefers-reduced-motion:reduce){.ph{animation:none;transform:none}html{scroll-behavior:auto}}' +
      '</style>';
    var calques = '<div class="ph"></div><div class="t1"></div><div class="t2"></div>';
    var texte = '<div class="in"><p class="lieu" data-b="lieu">' + lieu(e) + '</p><h1 data-b="titre">' + titre(n) + '</h1><p class="acc" data-b="acc">' + esc(accroche(e)) + '</p>' +
      '<div class="btns"><a class="b b1" href="#offre">' + M.cta + '</a><a class="b b2" href="#infos">Nous trouver</a></div></div>';
    var hero = mise === 'plein'
      ? '<header class="hero plein">' + calques + '<div class="t3"></div>' + texte + '</header>'
      : mise === 'duo'
        ? '<header class="hero duo-h">' + texte + '<div class="vis">' + calques + '</div></header>'
        : '<header class="hero cadre-h"><div class="vis">' + calques + '<div class="t3"></div>' + texte + '</div></header>';
    var voir = { galerie: cache.indexOf('galerie') < 0, horaires: cache.indexOf('horaires') < 0, plan: cache.indexOf('plan') < 0, contact: cache.indexOf('contact') < 0 };
    return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + RACINE + '"><title>' + esc(n) + '</title>' + css + '</head><body>' +
      '<div style="position:relative">' + (an ? '<div class="an" data-b="an">' + esc(an) + '</div>' : '') +
      '<nav id="nav"' + (surFond ? ' class="s"' : '') + '>' + marque + '<a href="#offre">' + M.section + '</a>' + (voir.horaires || voir.plan ? '<a href="#infos">Horaires</a>' : '') + '<a class="c" href="#contact">Nous contacter</a></nav>' +
      hero + '</div>' +
      '<div class="infos"><div><i></i>Ouvert aujourd’hui</div><div data-b="adresse">' + adresse(e) + '</div><div data-b="tel">' + appeler(e) + '</div></div>' +
      (pl.length ? '<div class="plats"><span>Retrouvez-nous aussi sur</span>' + pl.map(function (x) { return '<b>' + PLATEFORMES[x] + '</b>'; }).join('') + '</div>' : '') +
      '<section id="offre"><h2>' + sec + '</h2><ul>' + items + '</ul></section>' +
      (voir.galerie ? '<section><h2>En <em>images</em></h2><div class="gal">' + gal + '</div></section>' : '') +
      (voir.horaires || voir.plan ? '<section id="infos"><div class="duo">' +
        (voir.horaires ? '<div class="carte"><h3>Horaires</h3><table>' + hor + '</table></div>' : '') +
        (voir.plan ? '<div class="carte"><h3>Nous trouver</h3><div class="plan"><span class="pin"></span></div><p class="adr" data-b="adresse">' + adresse(e) + '</p></div>' : '') +
        '</div></section>' : '') +
      (voir.contact ? '<div class="fin" id="contact"><h2>Une <em>question</em> ?</h2><p>Appelez-nous ou écrivez-nous, on vous répond vite.</p><span class="b b1" data-b="tel">' + appeler(e) + '</span><span class="b b2">Écrire un message</span></div>' : '') +
      '<footer><b data-b="nom">' + esc(n) + '</b><span data-b="pied">' + pied(e) + '</span>' +
      (rs.length ? '<div class="rs">' + rs.map(function (x) { return '<a>' + RESEAUX[x] + '</a>'; }).join('') + '</div>' : '') + '</footer>' +
      '</body></html>';
  }

  /* Remplace seulement les textes (pendant la saisie) : pas de rechargement, pas de clignotement. */
  function textes(doc, e) {
    if (!doc || !doc.body) return;
    var n = nom(e), set = function (sel, h) { doc.querySelectorAll(sel).forEach(function (x) { x.innerHTML = h; }); };
    set('[data-b="nom"]', esc(n)); set('[data-b="adresse"]', adresse(e)); set('[data-b="titre"]', titre(n));
    set('[data-b="lieu"]', lieu(e)); set('[data-b="pied"]', pied(e)); set('[data-b="acc"]', esc(accroche(e))); set('[data-b="tel"]', appeler(e));
    set('[data-b="an"]', esc((e.an || '').trim()));
    [0, 1, 2].forEach(function (k) { var x = item(e, k); set('[data-b="i' + k + 't"]', esc(x[0])); set('[data-b="i' + k + 'd"]', esc(x[1])); });
  }

  /* Liens : le simulateur (pour modifier) ou l'aperçu en grand (pour montrer). Tout le site tient dans l'adresse. */
  var CLES = ['n', 'm', 'v', 'a', 'p', 'r', 'c', 'f', 'l', 'k', 'o', 't', 'i0', 'i1', 'i2', 'an', 'tel', 'x', 'rs', 'pl'];
  function lien(e, cible) {
    var q = new URLSearchParams();
    CLES.forEach(function (k) { var v = e[k]; if (v !== undefined && v !== null && String(v).trim() !== '' && !(k === 'p' && !v)) q.set(k, String(v).trim()); });
    if (!q.get('m')) q.set('m', e.m);
    return 'https://astelsia.fr/maquette/' + (cible === 'apercu' ? 'apercu/' : '') + '?' + q.toString();
  }
  function depuisAdresse(q, defaut) {
    var g = function (k, max) { return (q.get(k) || '').slice(0, max || 40); };
    var e = { n: g('n', 34), v: g('v', 34), m: METIERS[q.get('m')] ? q.get('m') : (defaut || 'coiffure'),
      a: AMBIANCES[q.get('a')] ? q.get('a') : '', p: Math.max(0, parseInt(q.get('p'), 10) || 0), r: g('r', 60),
      c: /^[0-9a-f]{6}$/i.test(q.get('c') || '') ? q.get('c') : '', f: POLICES[q.get('f')] ? q.get('f') : '', l: MISES[q.get('l')] ? q.get('l') : '',
      k: q.get('k') === 'droit' ? 'droit' : '', o: q.get('o') === 'sombre' ? 'sombre' : '', t: g('t', 120), an: g('an', 80), tel: g('tel', 20),
      i0: g('i0', 70), i1: g('i1', 70), i2: g('i2', 70), x: liste(q.get('x'), RUBRIQUES).join(','), rs: liste(q.get('rs'), RESEAUX).join(','), pl: liste(q.get('pl'), PLATEFORMES).join(',') };
    return e;
  }

  /* Code d'activité officiel (NAF) → métier du simulateur */
  function depuisNaf(naf) {
    var n = String(naf || '').replace(/\./g, '').toUpperCase();
    var t = { '9602A': 'coiffure', '9602B': 'beaute', '9604Z': 'beaute', '5610A': 'restaurant', '5610B': 'restaurant', '5610C': 'snack', '5621Z': 'traiteur',
      '5630Z': 'bar', '1071C': 'boulangerie', '4724Z': 'boulangerie', '1071D': 'patisserie', '4722Z': 'boucherie', '1013B': 'boucherie', '4776Z': 'fleuriste',
      '4729Z': 'traiteur', '4711B': 'traiteur' };
    return t[n] || '';
  }

  window.Maquette = { depuisNaf: depuisNaf, POLICES: POLICES, MISES: MISES, PLATEFORMES: PLATEFORMES, RESEAUX: RESEAUX, RUBRIQUES: RUBRIQUES, item: item, METIERS: METIERS, AMBIANCES: AMBIANCES, page: page, textes: textes, lien: lien, nom: nom, metier: metier, slug: slug, depuisAdresse: depuisAdresse };
})();
