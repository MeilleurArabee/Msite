/* =========================================================
   Astelsia — « Votre maquette » : le commerçant tape son nom, son métier, sa ville,
   et voit son futur site se dessiner en direct (ordinateur + téléphone).
   Tout se passe dans le navigateur : aucune donnée n'est envoyée nulle part.
   « Je veux ce site » ouvre WhatsApp vers Astelsia avec un message prêt ; « Partager » envoie le lien.
   Lien direct : /maquette/?n=Le%20Fournil&m=boulangerie&v=Lorient&a=doree
   ========================================================= */
(function () {
  'use strict';
  var TEL = '33623672692';            // le numéro public d'Astelsia (WhatsApp)
  var MAIL = 'contact@astelsia.fr';
  var BASE = new URL('../', location.href).href;   // racine du site, pour les polices et les photos de l'aperçu
  var P = BASE + 'assets/maquette/photos/';

  /* ---------- Métiers : textes au format Business (pas de réservation en ligne) ---------- */
  var METIERS = {
    coiffure: { nom: 'Coiffeur · coiffeuse', exemple: 'Maison Lila', mot: 'Salon de coiffure', accroche: 'Des coupes qui vous ressemblent, dans un salon où l’on prend le temps.',
      cta: 'Nos prestations', section: 'Le salon', items: [['Coupe & coiffage', 'Femme, homme, enfant'], ['Couleur', 'Balayage, ombré, soin'], ['Mariage & soirée', 'Chignons, essais sur rendez-vous']], photos: ['coiffure-1', 'coiffure-2'], ambiance: 'lavande' },
    barbier: { nom: 'Barbier', exemple: 'Le Comptoir du Barbier', mot: 'Barbier', accroche: 'Taille de barbe, coupe et rasage, dans les règles de l’art.',
      cta: 'Nos prestations', section: 'Le fauteuil', items: [['Coupe homme', 'Ciseaux ou tondeuse'], ['Taille de barbe', 'Serviette chaude'], ['Rasage traditionnel', 'Au coupe-chou']], photos: ['barbier-1'], ambiance: 'doree' },
    beaute: { nom: 'Institut de beauté', exemple: 'Institut Rose Thé', mot: 'Institut de beauté', accroche: 'Une parenthèse pour vous, à deux pas de chez vous.',
      cta: 'Nos soins', section: 'Nos soins', items: [['Soins du visage', 'Éclat, hydratation'], ['Épilations', 'Douces et précises'], ['Ongles', 'Manucure, semi-permanent']], photos: ['beaute-1', 'beaute-2'], ambiance: 'lavande' },
    restaurant: { nom: 'Restaurant', exemple: 'La Table d’Ici', mot: 'Restaurant', accroche: 'Une cuisine de saison, faite maison, à partager.',
      cta: 'Voir la carte', section: 'La carte', items: [['Entrées', 'Selon le marché'], ['Plats', 'Faits maison'], ['Desserts', 'Le chef a du talent']], photos: ['restaurant-1', 'restaurant-2', 'restaurant-3'], ambiance: 'doree' },
    pizzeria: { nom: 'Pizzeria', exemple: 'Pizzeria Bella', mot: 'Pizzeria', accroche: 'Pâte maison, produits frais, cuisson minute.',
      cta: 'Voir la carte', section: 'Nos pizzas', items: [['Les classiques', 'Margherita, reine…'], ['Les maison', 'Nos recettes'], ['À emporter', 'Prêtes en 15 minutes']], photos: ['pizzeria-1'], ambiance: 'doree' },
    snack: { nom: 'Snack · burger · kebab', exemple: 'Le Spot', mot: 'Snack', accroche: 'Généreux, rapide, fait maison.',
      cta: 'Voir le menu', section: 'Le menu', items: [['Burgers', 'Pain brioché, steak frais'], ['Assiettes', 'Copieuses'], ['À emporter', 'Ou en livraison']], photos: ['snack-1', 'snack-2'], ambiance: 'doree' },
    creperie: { nom: 'Crêperie', exemple: 'Ty Krampouezh', mot: 'Crêperie', accroche: 'Galettes et crêpes, faites minute, comme à la maison.',
      cta: 'Voir la carte', section: 'Nos galettes', items: [['Galettes', 'Blé noir, garnies'], ['Crêpes', 'Beurre-sucre et gourmandes'], ['Cidre', 'De producteurs locaux']], photos: ['creperie-1', 'creperie-2'], ambiance: 'doree' },
    boulangerie: { nom: 'Boulangerie', exemple: 'Le Fournil', mot: 'Boulangerie', accroche: 'Le bon pain, fait maison, chaque matin.',
      cta: 'Nos produits', section: 'Nos produits', items: [['Pains', 'Au levain, tradition'], ['Viennoiseries', 'Pur beurre'], ['Pâtisseries', 'Du jour']], photos: ['boulangerie-1', 'boulangerie-2'], ambiance: 'doree' },
    patisserie: { nom: 'Pâtisserie', exemple: 'Maison Sucre', mot: 'Pâtisserie', accroche: 'Des gâteaux qui font des souvenirs.',
      cta: 'Nos créations', section: 'Nos créations', items: [['Entremets', 'Sur commande'], ['Petits gâteaux', 'Chaque jour'], ['Gâteaux d’anniversaire', 'Personnalisés']], photos: ['patisserie-1'], ambiance: 'lavande' },
    boucherie: { nom: 'Boucherie · charcuterie', exemple: 'Boucherie du Marché', mot: 'Boucherie', accroche: 'Des viandes choisies, découpées devant vous.',
      cta: 'Nos produits', section: 'Le comptoir', items: [['Viandes', 'D’éleveurs de la région'], ['Charcuterie maison', 'Pâtés, saucisses'], ['Plats préparés', 'Pour le midi']], photos: ['boucherie-1'], ambiance: 'sauge' },
    traiteur: { nom: 'Traiteur · épicerie fine', exemple: 'Les Saveurs de Léa', mot: 'Traiteur', accroche: 'De bons produits pour vos tables et vos fêtes.',
      cta: 'Nos produits', section: 'À découvrir', items: [['Plateaux', 'Pour vos réceptions'], ['Épicerie fine', 'Producteurs choisis'], ['Sur commande', 'Repas de famille']], photos: ['traiteur-1', 'epicerie-1'], ambiance: 'sauge' },
    bar: { nom: 'Bar · café', exemple: 'Le Comptoir', mot: 'Bar', accroche: 'Un café le matin, un verre le soir, toujours une bonne ambiance.',
      cta: 'La carte', section: 'Au comptoir', items: [['Cafés', 'Torréfiés près d’ici'], ['Bières & vins', 'Une belle sélection'], ['Planches', 'À partager']], photos: ['bar-1', 'bar-2'], ambiance: 'mer' },
    fleuriste: { nom: 'Fleuriste', exemple: 'Pivoine & Cie', mot: 'Fleuriste', accroche: 'Des bouquets de saison, composés avec soin.',
      cta: 'Nos bouquets', section: 'L’atelier', items: [['Bouquets', 'De saison'], ['Mariages', 'Sur rendez-vous'], ['Plantes', 'Et conseils d’entretien']], photos: ['fleuriste-1'], ambiance: 'sauge' },
    autre: { nom: 'Autre commerce', exemple: 'Votre commerce', mot: 'Commerce', accroche: 'Un commerce de proximité, avec le sourire en plus.',
      cta: 'Découvrir', section: 'Ce que nous proposons', items: [['Nos produits', 'Choisis avec soin'], ['Nos services', 'Sur mesure'], ['Nos conseils', 'Toujours gratuits']], photos: ['paysage-1', 'paysage-2', 'paysage-3', 'paysage-4'], ambiance: 'lavande' }
  };

  /* ---------- Ambiances : étalonnage de la photo + couleurs du site ---------- */
  var AMBIANCES = {
    doree:   { nom: 'Heure dorée',  pastille: 'linear-gradient(135deg,#ffd9a0,#c9824a)', teinte: '#c98b4a', lumiere: '#ffcf8a', fond: '#fbf4ea', encre: '#3b2618', accent: '#a65f2a', bouton: '#ffd9a0', boutonTexte: '#3b2618' },
    lavande: { nom: 'Lavande',      pastille: 'linear-gradient(135deg,#f6c6de,#8a5fb0)', teinte: '#8a5fb0', lumiere: '#ffc2dc', fond: '#f7f1fa', encre: '#3a2350', accent: '#9a4f86', bouton: '#ffd3ea', boutonTexte: '#3a2350' },
    mer:     { nom: 'Bord de mer',  pastille: 'linear-gradient(135deg,#bfe3ff,#2f6f8f)', teinte: '#3d6f8f', lumiere: '#bfe3ff', fond: '#eef4f6', encre: '#18323f', accent: '#2f6f8f', bouton: '#d8eefc', boutonTexte: '#18323f' },
    sauge:   { nom: 'Sauge',        pastille: 'linear-gradient(135deg,#e6edcf,#5d7d4f)', teinte: '#6f8f6a', lumiere: '#f0e6c8', fond: '#f2f3ec', encre: '#24301f', accent: '#5d7d4f', bouton: '#e6edcf', boutonTexte: '#24301f' }
  };

  var $ = function (id) { return document.getElementById(id); };
  var etat = { n: '', m: 'coiffure', v: '', a: '', photo: 0 };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function nomAffiche() { return etat.n.trim() || METIERS[etat.m].exemple; }
  function titre(nom) {  // la fin du nom en italique, comme les maquettes « rêve »
    var mots = esc(nom).split(' ');
    if (mots.length < 2) return mots[0];
    return mots.slice(0, -1).join(' ') + ' <em>' + mots[mots.length - 1] + '</em>';
  }

  /* ---------- Le site, tel qu'il s'affiche dans l'aperçu ---------- */
  function page() {
    var M = METIERS[etat.m], A = AMBIANCES[etat.a || M.ambiance], nom = nomAffiche(), ville = etat.v.trim();
    var photo = P + M.photos[etat.photo % M.photos.length] + '.webp';
    var lieu = ville ? M.mot + ' à ' + esc(ville) : M.mot;
    var items = M.items.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('');
    return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><base href="' + BASE + '"><style>' +
      "@font-face{font-family:F;src:url(assets/fonts/fraunces.woff2) format('woff2');font-weight:100 900}" +
      "@font-face{font-family:F;src:url(assets/fonts/fraunces-italic.woff2) format('woff2');font-weight:100 900;font-style:italic}" +
      "@font-face{font-family:M;src:url(assets/fonts/manrope.woff2) format('woff2');font-weight:200 800}" +
      '*{box-sizing:border-box}html,body{margin:0}body{font:400 16px/1.5 M,system-ui,sans-serif;color:' + A.encre + ';background:' + A.fond + '}' +
      '.hero{position:relative;height:100vh;min-height:560px;display:grid;place-items:center;text-align:center;color:#fff;overflow:hidden}' +
      '.ph{position:absolute;inset:0;background:url(' + photo + ') center/cover;transform:scale(1.04);animation:z 1.2s cubic-bezier(.2,.8,.2,1) forwards}' +
      '@keyframes z{to{transform:scale(1)}}' +
      '.t1{position:absolute;inset:0;background:' + A.teinte + ';mix-blend-mode:color;opacity:.38}' +
      '.t2{position:absolute;inset:0;background:' + A.lumiere + ';mix-blend-mode:soft-light;opacity:.5}' +
      '.t3{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28),rgba(0,0,0,.08) 35%,rgba(0,0,0,.42))}' +
      'nav{position:absolute;top:24px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:32px;padding:12px 16px 12px 24px;border-radius:32px;' +
      'background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);white-space:nowrap;z-index:2}' +
      'nav b{font:500 20px/1 F,serif}nav span{font-size:15px;opacity:.9}nav i{font-style:normal;font-size:14px;background:#fff;color:' + A.encre + ';padding:8px 16px;border-radius:20px}' +
      '.in{position:relative;z-index:1;padding:0 24px;max-width:960px}' +
      '.lieu{font-size:15px;letter-spacing:.02em;opacity:.92;margin:0 0 16px}' +
      'h1{font:400 clamp(48px,9vw,112px)/1 F,serif;letter-spacing:-.02em;margin:0 0 20px;text-shadow:0 2px 24px rgba(0,0,0,.18)}h1 em{font-style:italic}' +
      '.acc{font-size:clamp(17px,2vw,21px);margin:0 auto 32px;max-width:560px;opacity:.95}' +
      '.btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}' +
      '.b{display:inline-block;padding:16px 28px;border-radius:28px;font-weight:500;font-size:16px}' +
      '.b1{background:' + A.bouton + ';color:' + A.boutonTexte + '}.b2{border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.12)}' +
      '.infos{display:flex;justify-content:center;gap:48px;padding:24px;background:#fff;font-size:15px;border-bottom:1px solid rgba(0,0,0,.06)}' +
      '.infos div{display:flex;gap:8px;align-items:center}.infos i{width:8px;height:8px;border-radius:4px;background:#3f9a5f;display:inline-block}' +
      'section{max-width:1040px;margin:0 auto;padding:72px 32px}h2{font:400 40px/1.1 F,serif;margin:0 0 32px;text-align:center}h2 em{color:' + A.accent + '}' +
      'ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}' +
      'li{background:#fff;border-radius:20px;padding:28px 24px;display:grid;gap:8px;border:1px solid rgba(0,0,0,.05)}li b{font:500 22px/1.2 F,serif}li span{opacity:.72}' +
      'footer{text-align:center;padding:32px 24px 48px;font-size:14px;opacity:.72}footer b{font:500 20px F,serif;display:block;margin-bottom:4px;opacity:1}' +
      '@media(max-width:600px){nav{gap:16px;top:16px;padding:10px 10px 10px 20px;max-width:calc(100% - 32px)}nav span{display:none}nav b{font-size:18px;overflow:hidden;text-overflow:ellipsis}' +
      '.hero{min-height:640px;height:88vh}h1{font-size:54px}.infos{flex-direction:column;gap:12px;align-items:center;padding:20px}' +
      'section{padding:48px 20px}h2{font-size:32px}ul{grid-template-columns:1fr;gap:12px}li{padding:20px}}' +
      '</style></head><body>' +
      '<header class="hero"><div class="ph"></div><div class="t1"></div><div class="t2"></div><div class="t3"></div>' +
      '<nav><b data-b="nom">' + esc(nom) + '</b><span>' + M.section + '</span><span>Infos</span><i>Nous contacter</i></nav>' +
      '<div class="in"><p class="lieu" data-b="lieu">' + lieu + '</p><h1 data-b="titre">' + titre(nom) + '</h1><p class="acc">' + M.accroche + '</p>' +
      '<div class="btns"><span class="b b1">' + M.cta + '</span><span class="b b2">Nous trouver</span></div></div></header>' +
      '<div class="infos"><div><i></i>Ouvert aujourd’hui</div><div data-b="ville">' + (ville ? 'Centre-ville, ' + esc(ville) : 'Votre adresse ici') + '</div><div>Appeler</div></div>' +
      '<section><h2>' + M.section.replace(/(\S+)$/, '<em>$1</em>') + '</h2><ul>' + items + '</ul></section>' +
      '<footer><b data-b="nom">' + esc(nom) + '</b><span data-b="pied">' + (ville ? M.mot + ' · ' + esc(ville) : M.mot) + '</span></footer>' +
      '</body></html>';
  }

  /* ---------- Aperçus : on réécrit la page quand le métier ou l'ambiance changent, sinon on remplace juste les textes ---------- */
  var cadres = [$('pc'), $('tel')], largeurs = [1280, 390], hauteurs = [800, 800];
  function ecrire() { cadres.forEach(function (f) { f.srcdoc = page(); }); }
  function textes() {
    var M = METIERS[etat.m], nom = nomAffiche(), ville = etat.v.trim();
    cadres.forEach(function (f) {
      var d = f.contentDocument; if (!d || !d.body) return;
      d.querySelectorAll('[data-b="nom"]').forEach(function (e) { e.textContent = nom; });
      var t = d.querySelector('[data-b="titre"]'); if (t) t.innerHTML = titre(nom);
      var l = d.querySelector('[data-b="lieu"]'); if (l) l.textContent = ville ? M.mot + ' à ' + ville : M.mot;
      var v = d.querySelector('[data-b="ville"]'); if (v) v.textContent = ville ? 'Centre-ville, ' + ville : 'Votre adresse ici';
      var p = d.querySelector('[data-b="pied"]'); if (p) p.textContent = ville ? M.mot + ' · ' + ville : M.mot;
    });
    $('url').textContent = (slug(nom) || 'votre-commerce') + '.fr';
  }
  function echelle() {
    cadres.forEach(function (f, k) {
      var w = f.parentElement.clientWidth, s = w / largeurs[k];
      f.style.width = largeurs[k] + 'px'; f.style.height = (f.parentElement.clientHeight / s) + 'px';
      f.style.transform = 'scale(' + s + ')';
    });
  }

  /* ---------- Formulaire ---------- */
  var sel = $('metier');
  Object.keys(METIERS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = METIERS[k].nom; sel.appendChild(o); });
  var zone = $('ambiances');
  Object.keys(AMBIANCES).forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'swatch'; b.dataset.a = k;
    b.innerHTML = '<i style="background:' + AMBIANCES[k].pastille + '"></i>' + AMBIANCES[k].nom;
    b.addEventListener('click', function () { etat.a = k; majAmbiance(); ecrire(); lien(); });
    zone.appendChild(b);
  });
  function majAmbiance() {
    var a = etat.a || METIERS[etat.m].ambiance;
    zone.querySelectorAll('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a ? 'true' : 'false'); });
  }

  /* ---------- Lien de la maquette, partage, « je le veux » ---------- */
  function url() {
    var q = new URLSearchParams();
    if (etat.n.trim()) q.set('n', etat.n.trim());
    q.set('m', etat.m);
    if (etat.v.trim()) q.set('v', etat.v.trim());
    if (etat.a) q.set('a', etat.a);
    return 'https://astelsia.fr/maquette/?' + q.toString();
  }
  function lien() {
    try { history.replaceState(null, '', '?' + url().split('?')[1]); } catch (e) {}
    var M = METIERS[etat.m], nom = nomAffiche(), ville = etat.v.trim();
    var qui = nom + ' (' + M.mot.toLowerCase() + (ville ? ' à ' + ville : '') + ')';
    $('veux').href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent('Bonjour Astelsia, j’aimerais le site de ' + qui + '. Ma maquette : ' + url());
    $('mail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Je veux le site de ' + nom) +
      '&body=' + encodeURIComponent('Bonjour,\n\nJ’aimerais le site de ' + qui + '.\nMa maquette : ' + url() + '\n\nMon numéro : ');
  }
  $('partager').addEventListener('click', function () {
    var texte = 'Regarde le site que j’ai imaginé pour ' + nomAffiche() + ' : ';
    if (navigator.share) { navigator.share({ title: nomAffiche(), text: texte, url: url() }).catch(function () {}); }
    else { window.open('https://wa.me/?text=' + encodeURIComponent(texte + url()), '_blank', 'noopener'); }
  });
  $('copier').addEventListener('click', function () {
    var ok = function () { $('copie').textContent = 'Copié'; setTimeout(function () { $('copie').textContent = ''; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(url()).then(ok, function () {}); else window.prompt('Le lien de votre maquette :', url());
  });

  /* ---------- Saisie en direct ---------- */
  var minuteur;
  $('nom').addEventListener('input', function (e) { etat.n = e.target.value; textes(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300); });
  $('ville').addEventListener('input', function (e) { etat.v = e.target.value; textes(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300); });
  sel.addEventListener('change', function () { etat.m = sel.value; etat.photo = 0; majAmbiance(); ecrire(); textes(); lien(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); document.activeElement.blur(); });
  // toucher la photo de l'aperçu ne fait rien ; un bouton discret change de photo : on garde simple, la photo change avec le métier
  window.addEventListener('resize', echelle);
  if (window.ResizeObserver) new ResizeObserver(echelle).observe(document.querySelector('.stage'));

  /* ---------- Départ : lien reçu (?n=&m=&v=&a=) ou page vierge ---------- */
  var q = new URLSearchParams(location.search);
  etat.n = (q.get('n') || '').slice(0, 34); etat.v = (q.get('v') || '').slice(0, 34);
  etat.m = METIERS[q.get('m')] ? q.get('m') : 'coiffure';
  etat.a = AMBIANCES[q.get('a')] ? q.get('a') : '';
  $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m;
  majAmbiance(); echelle(); ecrire(); cadres[0].addEventListener('load', textes); lien();
})();
