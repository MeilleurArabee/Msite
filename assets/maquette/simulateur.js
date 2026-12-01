/* =========================================================
   Astelsia — « Votre maquette » : le commerçant voit son futur site se dessiner en direct (ordinateur + téléphone),
   et le personnalise entièrement : 15 styles (fonds tirés de la banque d'inspirations d'Astelsia), couleur, police,
   mise en page, coins, fond, taille, photos, galerie, logo, textes, prix, histoire, note Google, rubriques et leur ordre…
   - Son commerce peut être retrouvé dans l'annuaire public des entreprises (api.gouv.fr) : seule requête qui sort de la page.
   - Ses photos et son logo restent dans son appareil.
   - « Je veux ce site » ouvre WhatsApp vers Astelsia avec un message prêt.
   Lien direct : /maquette/?n=Le%20Fournil&m=boulangerie&v=Lorient&s=doree   (tout le site tient dans l'adresse, sauf les photos)
   ========================================================= */
(function () {
  'use strict';
  var TEL = '33623672692';            // le numéro public d'Astelsia (WhatsApp)
  var MAIL = 'contact@astelsia.fr';
  var ANNUAIRE = 'https://recherche-entreprises.api.gouv.fr/search';
  var Q = window.Maquette;
  var $ = function (id) { return document.getElementById(id); };
  var BESOINS = ['Être trouvé sur Google', 'Plus de clients', 'Montrer mes photos', 'Mes horaires et ma carte en ligne', 'Des commandes ou des demandes en ligne'];
  var REPONSES = [['message', 'Par message'], ['midi', 'Rappelez-moi ce midi'], ['soir', 'Rappelez-moi ce soir'], ['demain', 'Rappelez-moi demain matin']];
  var EXEMPLES = [{ n: 'Le Fournil', m: 'boulangerie', v: 'Lorient', s: 'doree' }, { n: 'Maison Lila', m: 'coiffure', v: 'Vannes', s: 'lavande' }, { n: 'Chez Momo', m: 'snack', v: 'Nantes', s: 'bonbon' }];
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var etat = Q.depuisAdresse(new URLSearchParams(location.search), document.body.dataset.metier);
  etat.galerie = [];
  var besoins = [], reponse = 'message', minuteur, minuteurA, minuteurC;

  /* ---------- Aperçus ---------- */
  var cadres = [$('pc'), $('tel')], largeurs = [1280, 390];
  function ecrire() { cadres.forEach(function (f, k) { f.srcdoc = Q.page(etat, false, true, k ? 50 : 0); }); appareils(); }   // téléphone : le menu passe sous l'îlot

  /* ---------- Les appareils : barre d'état, îlot, onglet et adresse à son nom ---------- */
  function appareils() {
    var dom = (Q.slug(Q.nom(etat)) || 'votre-commerce') + '.fr', A = Q.palette(etat);
    document.querySelectorAll('.domaine').forEach(function (x) { x.textContent = dom; });
    document.querySelectorAll('.onglet').forEach(function (x) { x.textContent = Q.nom(etat); });
    document.querySelectorAll('.ordi__onglet i').forEach(function (x) { x.style.background = A.accent; });
    var st = $('statut'); if (st) st.classList.toggle('tel__statut--sombre', !Q.statutBlanc(etat));
    var h = new Date(); document.querySelectorAll('.tel__heure').forEach(function (x) { x.textContent = h.getHours() + ':' + String(h.getMinutes()).padStart(2, '0'); });
  }
  document.querySelectorAll('[data-tel]').forEach(function (b) {
    b.addEventListener('click', function () {
      $('appareil-tel').className = 'tel' + (b.dataset.tel ? ' tel--' + b.dataset.tel : '');
      document.querySelectorAll('[data-tel]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  });
  // inclinaison douce des appareils qui suit la souris (jamais au toucher, jamais si l'appareil demande moins d'animations)
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    var scene = document.querySelector('.stage'), inc = document.querySelectorAll('.incline');
    scene.addEventListener('pointermove', function (ev) {
      var r = scene.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
      inc.forEach(function (el, k) { el.style.transform = 'perspective(1400px) rotateY(' + (x * (k ? 7 : 4)).toFixed(2) + 'deg) rotateX(' + (-y * (k ? 5 : 3)).toFixed(2) + 'deg)'; });
    });
    scene.addEventListener('pointerleave', function () { inc.forEach(function (el) { el.style.transform = ''; }); });
  }
  function textes() {
    cadres.forEach(function (f) { try { Q.textes(f.contentDocument, etat); } catch (e) {} });
    appareils();
  }
  cadres.forEach(function (f) { f.addEventListener('load', function () { textes(); brancherEdition(f); }); });

  /* ---------- Édition directe : on touche un texte du site dans l'aperçu et on tape par-dessus ---------- */
  function brancherEdition(f) {
    var d; try { d = f.contentDocument; } catch (e) { return; }
    if (!d || !d.body) return;
    d.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.dataset && ev.target.dataset.b !== 'h') { ev.preventDefault(); ev.target.blur(); } });
    d.addEventListener('input', function (ev) {
      var el = ev.target, k = el.dataset && el.dataset.b; if (!k) return;
      var t = el.textContent.replace(/\s+/g, ' ').trim(), autre = cadres.filter(function (x) { return x !== f; })[0];
      if (k === 'titre') { etat.n = t.slice(0, 34); $('nom').value = etat.n; }
      else if (k === 'acc') { etat.t = t.slice(0, 120); $('accroche').value = etat.t; }
      else if (k === 'h') { etat.h = t.slice(0, 400); $('histoire').value = etat.h; }
      else if (k === 'an') { etat.an = t.slice(0, 80); $('annonce').value = etat.an; }
      else if (/^i[012][tdp]$/.test(k)) {
        var n = +k[1], j = 'tdp'.indexOf(k[2]), v = Q.item(etat, n); v[j] = t.slice(0, 34); etat['i' + n] = v.join('~').replace(/~+$/, '');
        var c = $('prestations').children[n].children; c[j].value = v[j];
      }
      try { Q.textes(autre.contentDocument, etat); } catch (e) {}
      appareils();
      bientot();
    });
  }
  function echelle() {
    cadres.forEach(function (f, k) {
      var s = f.parentElement.clientWidth / largeurs[k];
      f.style.width = largeurs[k] + 'px'; f.style.height = (f.parentElement.clientHeight / s) + 'px'; f.style.transform = 'scale(' + s + ')';
    });
  }
  function bientot(f) { clearTimeout(minuteur); minuteur = setTimeout(f || lien, 300); }

  /* ---------- La révélation : une seule fois, de vraies étapes, puis le rideau se lève ---------- */
  var revele = false, attente;
  function reveler() {
    if (revele || calme) { revele = true; return; }
    revele = true;
    var r = $('revelation'), li = r.querySelectorAll('li');
    r.hidden = false; r.classList.remove('fini');
    li.forEach(function (x, k) { setTimeout(function () { x.classList.add('ok'); }, 220 * (k + 1)); });
    setTimeout(function () { r.classList.add('fini'); }, 220 * (li.length + 1) + 150);
    setTimeout(function () { r.hidden = true; }, 220 * (li.length + 1) + 900);
  }
  function peutReveler() { clearTimeout(attente); if (!revele && (etat.n || '').trim().length >= 3) attente = setTimeout(reveler, 700); }

  /* ---------- 1. Le commerce ---------- */
  var sel = $('metier');
  Object.keys(Q.METIERS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = Q.METIERS[k].nom; sel.appendChild(o); });

  /* ---------- 2. Le style : 15 cartes, couleur libre, réglages en puces ---------- */
  var zs = $('styles');
  Object.keys(Q.STYLES).forEach(function (k) {
    var S = Q.STYLES[k], b = document.createElement('button');
    b.type = 'button'; b.className = 'style'; b.dataset.s = k; b.setAttribute('role', 'radio');
    var fond = S.art[0] ? 'url(' + Q.ART + S.art[0] + '.webp) center/cover' : (k === 'bonbon' ? 'linear-gradient(170deg,#ffe2cc,#ffd0e1 45%,#e4d6ff)' : 'url(/assets/maquette/photos/' + Q.METIERS[etat.m].photos[0] + '.webp) center/cover');
    b.innerHTML = '<i style="background:' + fond + '"></i><span></span>'; b.querySelector('span').textContent = S.nom;
    b.addEventListener('click', function () { etat.s = k; etat.a = ''; etat.c = ''; majStyle(); ecrire(); lien(); });
    zs.appendChild(b);
  });
  function majStyle() {
    var actuel = Q.style(etat);
    zs.querySelectorAll('.style').forEach(function (b) { b.setAttribute('aria-checked', Q.STYLES[b.dataset.s] === actuel ? 'true' : 'false'); });
    $('couleur').parentElement.classList.toggle('actif', !!etat.c);
    if (etat.c) $('couleur').value = '#' + etat.c;
  }
  $('couleur').addEventListener('input', function (e) { etat.c = e.target.value.slice(1); majStyle(); clearTimeout(minuteurC); minuteurC = setTimeout(function () { ecrire(); lien(); }, 120); });
  $('couleur-style').addEventListener('click', function () { etat.c = ''; majStyle(); ecrire(); lien(); });

  function majPuces() {
    document.querySelectorAll('[data-un],[data-plusieurs]').forEach(function (z) {
      z.querySelectorAll('.chip').forEach(function (b) {
        var v = b.dataset.v, on = z.dataset.un ? (etat[z.dataset.un] || '') === v : (etat[z.dataset.plusieurs] || '').split(',').indexOf(v) >= 0;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  }
  document.querySelectorAll('[data-un],[data-plusieurs]').forEach(function (z) {
    var choix = z.dataset.choix ? JSON.parse(z.dataset.choix) : Object.keys(Q[z.dataset.liste]).map(function (k) { return [k, Q[z.dataset.liste][k]]; });
    choix.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.v = c[0]; b.textContent = c[1];
      b.addEventListener('click', function () {
        if (z.dataset.un) etat[z.dataset.un] = c[0];
        else { var cle = z.dataset.plusieurs, l = (etat[cle] || '').split(',').filter(Boolean), i = l.indexOf(c[0]); if (i < 0) l.push(c[0]); else l.splice(i, 1); etat[cle] = l.join(','); }
        majPuces(); ecrire(); lien();
      });
      z.appendChild(b);
    });
  });

  /* ---------- 3. Photos, galerie, logo (restent dans l'appareil ; copies réduites pour l'aperçu en grand) ---------- */
  function reduire(src, max, type, rendu) {
    var img = new Image();
    img.onload = function () {
      try {
        var r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); rendu(c.toDataURL(type, .8));
      } catch (e) {}
    };
    img.src = src;
  }
  function garder(cle, v) { try { localStorage.setItem(cle, v); } catch (e) {} }
  $('ma-photo').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    if (etat.maPhoto) URL.revokeObjectURL(etat.maPhoto);
    etat.maPhoto = URL.createObjectURL(f); $('ma-photo-nom').textContent = 'Votre photo est sur le site';
    ecrire(); lien(); reduire(etat.maPhoto, 1400, 'image/jpeg', function (d) { garder('astelsia-photo', d); });
  });
  $('autre-photo').addEventListener('click', function () {
    if (etat.maPhoto) URL.revokeObjectURL(etat.maPhoto); etat.maPhoto = ''; $('ma-photo').value = ''; $('ma-photo-nom').textContent = '';
    try { localStorage.removeItem('astelsia-photo'); } catch (e) {}
    ecrire(); lien();
  });
  $('ma-galerie').addEventListener('change', function (ev) {
    var fs = Array.prototype.slice.call(ev.target.files || []).filter(function (f) { return /^image\//.test(f.type); });
    fs.forEach(function (f) { if (etat.galerie.length >= 4) etat.galerie.shift(); etat.galerie.push(URL.createObjectURL(f)); });
    $('galerie-nb').textContent = etat.galerie.length + ' photo' + (etat.galerie.length > 1 ? 's' : '') + ' dans la galerie';
    ecrire(); lien();
    var copies = [];
    etat.galerie.forEach(function (u, k) { reduire(u, 900, 'image/jpeg', function (d) { copies[k] = d; if (copies.filter(Boolean).length === etat.galerie.length) garder('astelsia-galerie', JSON.stringify(copies)); }); });
  });
  $('mon-logo').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    if (etat.logo) URL.revokeObjectURL(etat.logo);
    etat.logo = URL.createObjectURL(f); $('sans-logo').hidden = false;
    ecrire(); lien(); reduire(etat.logo, 400, 'image/png', function (d) { garder('astelsia-logo', d); });
  });
  $('sans-logo').addEventListener('click', function () {
    if (etat.logo) URL.revokeObjectURL(etat.logo); etat.logo = ''; $('sans-logo').hidden = true; $('mon-logo').value = '';
    try { localStorage.removeItem('astelsia-logo'); } catch (e) {}
    ecrire(); lien();
  });

  /* ---------- 4. Les textes : accueil, prestations (avec prix), histoire, note Google, bandeau ---------- */
  var zp = $('prestations');
  [0, 1, 2].forEach(function (k) {
    var l = document.createElement('div'); l.className = 'prestation';
    l.innerHTML = '<input class="field__input" maxlength="34" aria-label="Prestation ' + (k + 1) + '"><input class="field__input field__input--fin" maxlength="34" aria-label="Détail ' + (k + 1) + '"><input class="field__input field__input--prix" maxlength="12" placeholder="Prix" aria-label="Prix ' + (k + 1) + '">';
    var c = l.children;
    var maj = function () {
      var avant = !!(etat['i' + k] || '').split('~')[2];
      var v = [c[0].value.trim(), c[1].value.trim(), c[2].value.trim()];
      etat['i' + k] = v.join('') ? v.join('~').replace(/~+$/, '') : '';
      if (!!v[2] !== avant) ecrire(); else textes();   // un prix apparaît ou disparaît : on redessine
      bientot();
    };
    [0, 1, 2].forEach(function (j) { c[j].addEventListener('input', maj); });
    zp.appendChild(l);
  });
  function majTextes() {   // les exemples du métier en grisé, et ce qu'il a déjà écrit
    var M = Q.metier(etat);
    $('accroche').placeholder = M.accroche; $('accroche').value = etat.t || '';
    $('prestations-titre').textContent = 'Vos 3 prestations (' + M.section.toLowerCase() + ')';
    zp.querySelectorAll('.prestation').forEach(function (l, k) {
      var v = (etat['i' + k] || '').split('~');
      l.children[0].placeholder = M.items[k][0]; l.children[1].placeholder = M.items[k][1];
      l.children[0].value = etat['i' + k] ? v[0] || '' : ''; l.children[1].value = etat['i' + k] ? v[1] || '' : ''; l.children[2].value = etat['i' + k] ? v[2] || '' : '';
    });
    $('annonce').value = etat.an || ''; $('telephone').value = etat.tel || ''; $('histoire').value = etat.h || '';
    var g = (etat.g || '').split('~'); $('note').value = g[0] || ''; $('nb-avis').value = g[1] || '';
  }
  ['accroche', 'annonce', 'telephone', 'histoire'].forEach(function (id) {
    $(id).addEventListener('input', function (e) {
      var cle = e.target.dataset.cle, avant = !!(etat[cle] || '').trim();
      etat[cle] = e.target.value;
      if ((cle === 'an' || cle === 'h') && avant !== !!etat[cle].trim()) ecrire(); else textes();   // une section apparaît ou disparaît
      bientot();
    });
  });
  ['note', 'nb-avis'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      var avant = !!etat.g, n = $('note').value.replace(/[^\d,.]/g, '').slice(0, 3), a = $('nb-avis').value.replace(/\D/g, '').slice(0, 5);
      etat.g = n ? n + (a ? '~' + a : '') : '';
      if (avant !== !!etat.g) ecrire(); else textes();
      bientot();
    });
  });

  /* ---------- 5. Les rubriques : afficher / cacher, et leur ordre ---------- */
  var zo = $('ordre');
  function majOrdre() {
    zo.innerHTML = '';
    var cache = (etat.x || '').split(',');
    Q.ordre(etat).forEach(function (k, i, tout) {
      var li = document.createElement('li'); li.className = 'ordre__l';
      var on = cache.indexOf(k) < 0;
      li.innerHTML = '<button type="button" class="chip" aria-pressed="' + on + '"></button><span class="ordre__f"><button type="button" class="fleche" aria-label="Monter"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="fleche" aria-label="Descendre"' + (i < tout.length - 1 ? '' : ' disabled') + '>↓</button></span>';
      li.querySelector('.chip').textContent = Q.RUBRIQUES[k] + (k === 'histoire' && !(etat.h || '').trim() ? ' (écrivez-la à l’étape 4)' : '');
      li.querySelector('.chip').addEventListener('click', function () {
        var l = (etat.x || '').split(',').filter(Boolean), j = l.indexOf(k); if (j < 0) l.push(k); else l.splice(j, 1); etat.x = l.join(',');
        majOrdre(); ecrire(); lien();
      });
      li.querySelectorAll('.fleche').forEach(function (f, d) {
        f.addEventListener('click', function () {
          var o = Q.ordre(etat), j = i + (d ? 1 : -1), t = o[i]; o[i] = o[j]; o[j] = t; etat.ord = o.join(',');
          majOrdre(); ecrire(); lien();
        });
      });
      zo.appendChild(li);
    });
  }

  /* ---------- Envoi : ce qui compte, comment répondre ---------- */
  function puces(id, liste, multiple, choix) {
    var z = $(id);
    liste.forEach(function (x) {
      var cle = Array.isArray(x) ? x[0] : x, txt = Array.isArray(x) ? x[1] : x;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = txt;
      b.setAttribute('aria-pressed', !multiple && cle === reponse ? 'true' : 'false');
      b.addEventListener('click', function () { choix(cle, b, z); lien(); });
      z.appendChild(b);
    });
  }
  puces('besoins', BESOINS, true, function (t, b) { var i = besoins.indexOf(t); if (i < 0) besoins.push(t); else besoins.splice(i, 1); b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false'); });
  puces('reponse', REPONSES, false, function (cle, b, z) { reponse = cle; z.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); });
  var ex = $('exemples');
  EXEMPLES.forEach(function (x) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'link'; b.textContent = x.n;
    b.addEventListener('click', function () {
      etat.n = x.n; etat.m = x.m; etat.v = x.v; etat.s = x.s; etat.r = ''; etat.c = '';
      $('nom').value = x.n; $('ville').value = x.v; sel.value = x.m; $('trouve').textContent = '';
      tout(); reveler();
    });
    ex.appendChild(b);
  });

  /* ---------- Annuaire public des entreprises : son commerce se remplit tout seul ---------- */
  var liste = $('suggestions'), requete, dernier = '';
  function joli(s) {
    s = String(s || '').trim(); if (!s || s !== s.toUpperCase()) return s;
    var petits = { de: 1, du: 1, des: 1, la: 1, le: 1, les: 1, et: 1, a: 1, au: 1, aux: 1, en: 1, sur: 1, d: 1, l: 1 };
    return s.toLowerCase().replace(/[^\s'’-]+/g, function (m, i) { return i > 0 && petits[m] ? m : m.charAt(0).toUpperCase() + m.slice(1); });
  }
  function fermer() { liste.hidden = true; liste.innerHTML = ''; $('nom').setAttribute('aria-expanded', 'false'); }
  function chercher() {
    var t = (etat.n || '').trim();
    if (t.length < 3 || t === dernier) { if (t.length < 3) fermer(); return; }
    dernier = t;
    if (requete) requete.abort();
    requete = window.AbortController ? new AbortController() : null;
    var q = t + ((etat.v || '').trim() ? ' ' + etat.v.trim() : '');
    fetch(ANNUAIRE + '?q=' + encodeURIComponent(q) + '&per_page=5&etat_administratif=A', requete ? { signal: requete.signal } : {})
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { montrer((j && j.results) || []); })
      .catch(function () { fermer(); });   // annuaire injoignable : on continue sans, rien ne casse
  }
  function montrer(res) {
    liste.innerHTML = '';
    var vus = {};
    res.forEach(function (x) {
      var et = (x.matching_etablissements && x.matching_etablissements[0]) || x.siege || {};
      var enseigne = (et.liste_enseignes && et.liste_enseignes[0]) || (x.siege && x.siege.liste_enseignes && x.siege.liste_enseignes[0]) || x.nom_complet || x.nom_raison_sociale;
      var nom = joli(enseigne), ville = joli(et.libelle_commune || ''), naf = et.activite_principale || x.activite_principale || '';
      var rue = joli([et.numero_voie, et.indice_repetition, et.type_voie, et.libelle_voie].filter(Boolean).join(' '));
      if (!nom || vus[nom + ville]) return; vus[nom + ville] = 1;
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'option'); b.innerHTML = '<b></b><span></span>';
      b.querySelector('b').textContent = nom; b.querySelector('span').textContent = [rue, ville].filter(Boolean).join(', ');
      b.addEventListener('click', function () {
        etat.n = nom.slice(0, 34); etat.v = ville.slice(0, 34); etat.r = rue.slice(0, 60);
        var m = Q.depuisNaf(naf); if (m) etat.m = m;
        $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m; $('trouve').textContent = 'Trouvé dans l’annuaire public des entreprises';
        fermer(); tout(); reveler();
      });
      li.appendChild(b); liste.appendChild(li);
    });
    liste.hidden = !liste.children.length; $('nom').setAttribute('aria-expanded', liste.hidden ? 'false' : 'true');
  }
  document.addEventListener('click', function (e) { if (!e.target.closest('.field--nom')) fermer(); });
  $('nom').addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });

  /* Téléphone : « Je veux ce site » reste à portée de pouce, caché quand le vrai bouton est à l'écran */
  (function () {
    var vrai = $('veux'); if (!vrai || !('IntersectionObserver' in window)) return;
    var f = vrai.cloneNode(true); f.id = 'veux2'; f.classList.add('veux-flotte', 'cache'); document.body.appendChild(f);
    new IntersectionObserver(function (es) { f.classList.toggle('cache', es[0].isIntersecting); }).observe(vrai.parentNode);
  })();

  /* ---------- Liens : « je le veux », voir en grand, avis d'un proche, affiche ---------- */
  function ici(u) { return u.replace('https://astelsia.fr', location.origin); }
  function lien() {
    memoriser();
    try { history.replaceState(null, '', '?' + Q.lien(etat).split('?')[1]); } catch (e) {}
    var M = Q.metier(etat), n = Q.nom(etat), v = (etat.v || '').trim();
    var qui = n + ' (' + M.mot.toLowerCase() + (v ? ' à ' + v : '') + ')';
    var rep = { message: 'Vous pouvez me répondre par message.', midi: 'Vous pouvez me rappeler ce midi.', soir: 'Vous pouvez me rappeler ce soir.', demain: 'Vous pouvez me rappeler demain matin.' }[reponse];
    var msg = 'Bonjour Astelsia, j’aimerais le site de ' + qui + ' (style ' + Q.style(etat).nom + ').' +
      (besoins.length ? ' Ce qui compte pour moi : ' + besoins.map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join(', ') + '.' : '') +
      ' ' + rep + ' Ma maquette : ' + Q.lien(etat, 'apercu');
    $('veux').href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(msg);
    if ($('veux2')) $('veux2').href = $('veux').href;
    $('mail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Je veux le site de ' + n) + '&body=' + encodeURIComponent(msg.replace('Bonjour Astelsia, ', 'Bonjour,\n\n') + '\n\nMon numéro : ');
    var local = (etat.maPhoto ? '&photo=1' : '') + (etat.logo ? '&logo=1' : '') + (etat.galerie.length ? '&galerie=1' : '');
    $('grand').href = ici(Q.lien(etat, 'apercu')) + local;
    $('affiche').href = ici(Q.lien(etat, 'apercu')).replace('/apercu/', '/affiche/') + local;
    var cherche = $('cherche'); if (cherche) cherche.textContent = '« ' + M.mot.toLowerCase() + (v ? ' ' + v : '') + ' »';
  }
  $('proche').addEventListener('click', function () {
    var texte = 'Regarde le site que j’imagine pour ' + Q.nom(etat) + '. Tu en penses quoi ? ';
    if (navigator.share) navigator.share({ title: Q.nom(etat), text: texte, url: Q.lien(etat, 'apercu') }).catch(function () {});
    else window.open('https://wa.me/?text=' + encodeURIComponent(texte + Q.lien(etat, 'apercu')), '_blank', 'noopener');
  });
  $('copier').addEventListener('click', function () {
    var ok = function () { $('copie').textContent = 'Copié'; setTimeout(function () { $('copie').textContent = ''; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(Q.lien(etat, 'apercu')).then(ok, function () {}); else window.prompt('Le lien de votre maquette :', Q.lien(etat, 'apercu'));
  });

  /* ---------- Annuler, « Surprenez-moi », mes versions ---------- */
  var GARDES = ['n', 'm', 'v', 's', 'a', 'p', 'r', 'c', 'f', 'l', 'k', 'o', 'ts', 't', 'i0', 'i1', 'i2', 'an', 'tel', 'h', 'g', 'x', 'ord', 'rs', 'pl', 'wa', 'anim'];
  var histo = [], enRetour = false;
  function cliche() { var o = {}; GARDES.forEach(function (k) { o[k] = etat[k] || ''; }); return JSON.stringify(o); }
  function memoriser() {
    if (enRetour) return;
    var c = cliche(); if (histo[histo.length - 1] !== c) { histo.push(c); if (histo.length > 40) histo.shift(); }
    $('annuler').disabled = histo.length < 2;
  }
  $('annuler').addEventListener('click', function () {
    if (histo.length < 2) return;
    histo.pop(); var o = JSON.parse(histo[histo.length - 1]);
    GARDES.forEach(function (k) { etat[k] = o[k]; });
    enRetour = true; $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m; tout(); enRetour = false;
    $('annuler').disabled = histo.length < 2;
  });
  var COULEURS = ['', '', 'c0567f', '2f6f5e', 'b5523a', '3d5a99', 'd98a2b', '6b3f8f', '1d7a83', '8a5a3c'];
  function auHasard(l) { return l[Math.floor(Math.random() * l.length)]; }
  $('surprise').addEventListener('click', function () {
    var cles = Object.keys(Q.STYLES).filter(function (k) { return k !== 'photo' && k !== etat.s; });
    etat.s = auHasard(cles); etat.a = ''; etat.c = auHasard(COULEURS);
    etat.f = Math.random() < .4 ? auHasard(Object.keys(Q.POLICES).filter(Boolean)) : '';
    etat.l = Math.random() < .25 ? auHasard(Object.keys(Q.MISES).filter(Boolean)) : '';
    etat.k = ''; etat.o = '';
    tout();
  });
  function versions() { try { return JSON.parse(localStorage.getItem('astelsia-versions') || '[]'); } catch (e) { return []; } }
  function majVersions() {
    var l = versions(), z = $('versions');
    $('mes-versions').textContent = 'Mes versions' + (l.length ? ' (' + l.length + ')' : '');
    $('mes-versions').hidden = !l.length;
    z.innerHTML = '';
    l.forEach(function (x, i) {
      var S = Q.STYLES[x.s] || {}, d = document.createElement('div'); d.className = 'version';
      d.innerHTML = '<i></i><span><b></b><small></small></span><a class="link">Ouvrir</a><a class="link" target="_blank" rel="noopener">En grand</a><button type="button" class="link">Retirer</button>';
      d.querySelector('i').style.background = S.art && S.art[0] ? 'url(' + Q.ART + S.art[0] + '.webp) center/cover' : 'linear-gradient(170deg,#ffe2cc,#ffd0e1 45%,#e4d6ff)';
      d.querySelector('b').textContent = x.nom; d.querySelector('small').textContent = (S.nom || 'Style') + (x.c ? ' · sa couleur' : '');
      var a = d.querySelectorAll('a'); a[0].href = '?' + x.q; a[1].href = '/maquette/apercu/?' + x.q;
      d.querySelector('button').addEventListener('click', function () { var v = versions(); v.splice(i, 1); try { localStorage.setItem('astelsia-versions', JSON.stringify(v)); } catch (e) {} majVersions(); });
      z.appendChild(d);
    });
  }
  $('garder').addEventListener('click', function () {
    var v = versions(); v.unshift({ q: Q.lien(etat).split('?')[1], nom: Q.nom(etat), s: Object.keys(Q.STYLES).filter(function (k) { return Q.STYLES[k] === Q.style(etat); })[0], c: etat.c });
    v = v.slice(0, 6); try { localStorage.setItem('astelsia-versions', JSON.stringify(v)); } catch (e) {}
    majVersions(); $('versions').hidden = false; $('mes-versions').setAttribute('aria-expanded', 'true');
    $('garder').textContent = 'Version gardée'; setTimeout(function () { $('garder').textContent = 'Garder cette version'; }, 1600);
  });
  $('mes-versions').addEventListener('click', function () { var z = $('versions'); z.hidden = !z.hidden; this.setAttribute('aria-expanded', z.hidden ? 'false' : 'true'); });

  /* ---------- Saisie en direct ---------- */
  $('nom').addEventListener('input', function (e) {
    etat.n = e.target.value; etat.r = ''; $('trouve').textContent = '';
    textes(); peutReveler(); bientot(); clearTimeout(minuteurA); minuteurA = setTimeout(chercher, 450);
  });
  $('ville').addEventListener('input', function (e) { etat.v = e.target.value; textes(); bientot(); });
  sel.addEventListener('change', function () { etat.m = sel.value; etat.p = 0; tout(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); fermer(); if (document.activeElement) document.activeElement.blur(); });
  window.addEventListener('resize', echelle);
  if (window.ResizeObserver) new ResizeObserver(echelle).observe(document.querySelector('.stage'));

  function tout() { majStyle(); majPuces(); majTextes(); majOrdre(); ecrire(); textes(); lien(); }

  /* ---------- Départ ---------- */
  try { ['astelsia-photo', 'astelsia-logo', 'astelsia-galerie'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
  $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m;
  if (etat.n) revele = true;   // lien reçu tout prêt : pas d'animation
  echelle(); tout(); majVersions();
})();
