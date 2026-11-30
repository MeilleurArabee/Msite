/* =========================================================
   Astelsia — « Votre maquette » : le commerçant tape son nom, son métier, sa ville,
   et voit son futur site se dessiner en direct (ordinateur + téléphone).
   - Son commerce peut être retrouvé dans l'annuaire public des entreprises (api.gouv.fr) : nom, ville, métier et adresse
     se remplissent seuls. C'est la seule requête qui sort de la page ; rien n'est enregistré.
   - Sa photo reste dans son appareil.
   - « Je veux ce site » ouvre WhatsApp vers Astelsia avec un message prêt (ce qui compte pour lui, comment lui répondre) ;
     « Voir en grand » ouvre son site en plein écran ; « Affiche pour ma vitrine » prépare une affiche A4 avec QR code.
   Lien direct : /maquette/?n=Le%20Fournil&m=boulangerie&v=Lorient&a=doree
   Pages par métier : <body data-metier="boulangerie"> ouvre le simulateur sur ce métier.
   (Idées du Conseil du 30/11, version honnête : pas de fausses étapes, pas de chiffres inventés.)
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
  var EXEMPLES = [{ n: 'Le Fournil', m: 'boulangerie', v: 'Lorient' }, { n: 'Maison Lila', m: 'coiffure', v: 'Vannes' }, { n: 'Chez Momo', m: 'snack', v: 'Nantes' }];
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var etat = Q.depuisAdresse(new URLSearchParams(location.search), document.body.dataset.metier);
  var besoins = [], reponse = 'message';

  /* ---------- Aperçus ---------- */
  var cadres = [$('pc'), $('tel')], largeurs = [1280, 390];
  function ecrire() { cadres.forEach(function (f) { f.srcdoc = Q.page(etat, false); }); }
  function textes() {
    cadres.forEach(function (f) { try { Q.textes(f.contentDocument, etat); } catch (e) {} });
    $('url').textContent = (Q.slug(Q.nom(etat)) || 'votre-commerce') + '.fr';
  }
  cadres.forEach(function (f) { f.addEventListener('load', textes); });
  function echelle() {
    cadres.forEach(function (f, k) {
      var w = f.parentElement.clientWidth, s = w / largeurs[k];
      f.style.width = largeurs[k] + 'px'; f.style.height = (f.parentElement.clientHeight / s) + 'px'; f.style.transform = 'scale(' + s + ')';
    });
  }

  /* ---------- La révélation : une seule fois, de vraies étapes (ce qu'il vient de choisir), puis le rideau se lève ---------- */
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

  /* ---------- Formulaire ---------- */
  var sel = $('metier');
  Object.keys(Q.METIERS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = Q.METIERS[k].nom; sel.appendChild(o); });
  var zone = $('ambiances');
  Object.keys(Q.AMBIANCES).forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'swatch'; b.dataset.a = k;
    b.innerHTML = '<i style="background:' + Q.AMBIANCES[k].pastille + '"></i>' + Q.AMBIANCES[k].nom;
    b.addEventListener('click', function () { etat.a = k; etat.c = ''; majAmbiance(); ecrire(); lien(); });
    zone.appendChild(b);
  });
  function majAmbiance() {
    var a = etat.c ? '' : (etat.a || Q.metier(etat).ambiance);
    zone.querySelectorAll('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a ? 'true' : 'false'); });
    $('couleur').parentElement.classList.toggle('actif', !!etat.c);
    if (etat.c) $('couleur').value = '#' + etat.c;
  }
  var minuteurC;
  $('couleur').addEventListener('input', function (e) {
    etat.c = e.target.value.slice(1); majAmbiance(); clearTimeout(minuteurC); minuteurC = setTimeout(function () { ecrire(); lien(); }, 120);
  });

  /* ---------- Réglages en puces : un seul choix (police, mise en page, coins, fond) ou plusieurs (rubriques, réseaux, plateformes) ---------- */
  function majPuces() {
    document.querySelectorAll('[data-un],[data-plusieurs],[data-cache]').forEach(function (z) {
      z.querySelectorAll('.chip').forEach(function (b) {
        var v = b.dataset.v, on;
        if (z.dataset.un) on = (etat[z.dataset.un] || '') === v || (!etat[z.dataset.un] && v === z.dataset.defaut);
        else if (z.dataset.plusieurs) on = (etat[z.dataset.plusieurs] || '').split(',').indexOf(v) >= 0;
        else on = (etat[z.dataset.cache] || '').split(',').indexOf(v) < 0;   // rubrique affichée = pas dans la liste « cachées »
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  }
  document.querySelectorAll('[data-un],[data-plusieurs],[data-cache]').forEach(function (z) {
    var choix = z.dataset.choix ? JSON.parse(z.dataset.choix) : Object.keys(Q[z.dataset.liste]).map(function (k) { return [k, Q[z.dataset.liste][k]]; });
    if (z.dataset.un) z.dataset.defaut = choix[0][0];
    choix.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.v = c[0]; b.textContent = c[1];
      b.addEventListener('click', function () {
        if (z.dataset.un) etat[z.dataset.un] = c[0] === z.dataset.defaut ? '' : c[0];
        else {
          var cle = z.dataset.plusieurs || z.dataset.cache, l = (etat[cle] || '').split(',').filter(Boolean), i = l.indexOf(c[0]);
          if (i < 0) l.push(c[0]); else l.splice(i, 1);
          etat[cle] = l.join(',');
        }
        majPuces(); ecrire(); lien();
      });
      z.appendChild(b);
    });
  });

  /* ---------- Textes : phrase d'accueil, 3 prestations, bandeau, téléphone ---------- */
  var zp = $('prestations');
  [0, 1, 2].forEach(function (k) {
    var l = document.createElement('div'); l.className = 'prestation';
    l.innerHTML = '<input class="field__input" maxlength="34" aria-label="Prestation ' + (k + 1) + '"><input class="field__input field__input--fin" maxlength="34" aria-label="Détail ' + (k + 1) + '">';
    var t = l.children[0], d = l.children[1];
    function maj() { etat['i' + k] = (t.value.trim() || d.value.trim()) ? t.value.trim() + '~' + d.value.trim() : ''; textes(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300); }
    t.addEventListener('input', maj); d.addEventListener('input', maj);
    zp.appendChild(l);
  });
  function majTextes() {   // les exemples du métier en grisé, et ce qu'il a déjà écrit
    var M = Q.metier(etat);
    $('accroche').placeholder = M.accroche; $('accroche').value = etat.t || '';
    $('prestations-titre').textContent = 'Vos 3 prestations (' + M.section.toLowerCase() + ')';
    zp.querySelectorAll('.prestation').forEach(function (l, k) {
      var v = (etat['i' + k] || '').split('~');
      l.children[0].placeholder = M.items[k][0]; l.children[1].placeholder = M.items[k][1];
      l.children[0].value = etat['i' + k] ? v[0] : ''; l.children[1].value = etat['i' + k] ? (v[1] || '') : '';
    });
    $('annonce').value = etat.an || ''; $('telephone').value = etat.tel || '';
  }
  var avaitAnnonce = !!(etat.an || '').trim();
  ['accroche', 'annonce', 'telephone'].forEach(function (id) {
    $(id).addEventListener('input', function (e) {
      etat[e.target.dataset.cle] = e.target.value;
      var a = !!(etat.an || '').trim();
      if (id === 'annonce' && a !== avaitAnnonce) { avaitAnnonce = a; ecrire(); } else textes();   // le bandeau apparaît ou disparaît : on redessine
      clearTimeout(minuteur); minuteur = setTimeout(lien, 300);
    });
  });
  function puces(id, liste, multiple, choix) {
    var z = $(id);
    liste.forEach(function (x) {
      var cle = Array.isArray(x) ? x[0] : x, txt = Array.isArray(x) ? x[1] : x;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = txt; b.dataset.cle = cle;
      b.setAttribute('aria-pressed', !multiple && cle === reponse ? 'true' : 'false');
      b.addEventListener('click', function () { choix(cle, b, z); lien(); });
      z.appendChild(b);
    });
  }
  puces('besoins', BESOINS, true, function (t, b) {
    var i = besoins.indexOf(t); if (i < 0) besoins.push(t); else besoins.splice(i, 1);
    b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false');
  });
  puces('reponse', REPONSES, false, function (cle, b, z) {
    reponse = cle; z.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
  });
  var ex = $('exemples');
  EXEMPLES.forEach(function (x) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'link'; b.textContent = x.n;
    b.addEventListener('click', function () {
      etat.n = x.n; etat.m = x.m; etat.v = x.v; etat.r = ''; etat.p = 0;
      $('nom').value = x.n; $('ville').value = x.v; sel.value = x.m; $('trouve').textContent = '';
      majAmbiance(); majTextes(); ecrire(); textes(); lien(); reveler();
    });
    ex.appendChild(b);
  });

  /* ---------- Annuaire public des entreprises : son commerce se remplit tout seul ---------- */
  var liste = $('suggestions'), requete, dernier = '';
  function joli(s) { // « LE FOURNIL DE LOU » → « Le Fournil de Lou »
    s = String(s || '').trim(); if (!s) return '';
    if (s !== s.toUpperCase()) return s;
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
      var li = document.createElement('li');
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'option');
      b.innerHTML = '<b></b><span></span>'; b.querySelector('b').textContent = nom; b.querySelector('span').textContent = [rue, ville].filter(Boolean).join(', ');
      b.addEventListener('click', function () {
        etat.n = nom.slice(0, 34); etat.v = ville.slice(0, 34); etat.r = rue.slice(0, 60);
        var m = Q.depuisNaf(naf); if (m) { etat.m = m; sel.value = m; etat.p = 0; majTextes(); }
        $('nom').value = etat.n; $('ville').value = etat.v; $('trouve').textContent = 'Trouvé dans l’annuaire public des entreprises';
        fermer(); majAmbiance(); ecrire(); textes(); lien(); reveler();
      });
      li.appendChild(b); liste.appendChild(li);
    });
    liste.hidden = !liste.children.length; $('nom').setAttribute('aria-expanded', liste.hidden ? 'false' : 'true');
  }
  document.addEventListener('click', function (e) { if (!e.target.closest('.field--nom')) fermer(); });
  $('nom').addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });

  /* ---------- Photos : changer de photo, ou mettre la sienne (elle reste dans l'appareil) ---------- */
  $('autre-photo').addEventListener('click', function () {
    if (etat.maPhoto) { URL.revokeObjectURL(etat.maPhoto); etat.maPhoto = ''; $('ma-photo-nom').textContent = ''; try { localStorage.removeItem('astelsia-photo'); } catch (e) {} }
    else etat.p = (etat.p || 0) + 1;
    ecrire(); lien();
  });
  $('ma-photo').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    if (etat.maPhoto) URL.revokeObjectURL(etat.maPhoto);
    etat.maPhoto = URL.createObjectURL(f);
    $('ma-photo-nom').textContent = 'Votre photo est sur le site';
    ecrire(); lien();
    var img = new Image();   // une copie réduite, gardée dans ce navigateur seulement, pour l'aperçu en grand et l'affiche
    img.onload = function () {
      try {
        var r = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        localStorage.setItem('astelsia-photo', c.toDataURL('image/jpeg', .8));
      } catch (e) {}
    };
    img.src = etat.maPhoto;
  });

  /* ---------- Logo : dans la barre du site, à la place du nom (reste dans l'appareil) ---------- */
  function reduire(src, max, type, cle) {
    var img = new Image();
    img.onload = function () {
      try {
        var r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        localStorage.setItem(cle, c.toDataURL(type, .85));
      } catch (e) {}
    };
    img.src = src;
  }
  $('mon-logo').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    if (etat.logo) URL.revokeObjectURL(etat.logo);
    etat.logo = URL.createObjectURL(f); $('sans-logo').hidden = false;
    ecrire(); lien(); reduire(etat.logo, 400, 'image/png', 'astelsia-logo');
  });
  $('sans-logo').addEventListener('click', function () {
    if (etat.logo) URL.revokeObjectURL(etat.logo); etat.logo = ''; $('sans-logo').hidden = true; $('mon-logo').value = '';
    try { localStorage.removeItem('astelsia-logo'); } catch (e) {}
    ecrire(); lien();
  });

  /* ---------- Liens : « je le veux », voir en grand, avis d'un proche, affiche ---------- */
  function ici(u) { return u.replace('https://astelsia.fr', location.origin); }
  function lien() {
    try { history.replaceState(null, '', '?' + Q.lien(etat).split('?')[1]); } catch (e) {}
    var M = Q.metier(etat), n = Q.nom(etat), v = (etat.v || '').trim();
    var qui = n + ' (' + M.mot.toLowerCase() + (v ? ' à ' + v : '') + ')';
    var rep = { message: 'Vous pouvez me répondre par message.', midi: 'Vous pouvez me rappeler ce midi.', soir: 'Vous pouvez me rappeler ce soir.', demain: 'Vous pouvez me rappeler demain matin.' }[reponse];
    var msg = 'Bonjour Astelsia, j’aimerais le site de ' + qui + '.' +
      (besoins.length ? ' Ce qui compte pour moi : ' + besoins.map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join(', ') + '.' : '') +
      ' ' + rep + ' Ma maquette : ' + Q.lien(etat, 'apercu');
    $('veux').href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(msg);
    $('mail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Je veux le site de ' + n) + '&body=' + encodeURIComponent(msg.replace('Bonjour Astelsia, ', 'Bonjour,\n\n') + '\n\nMon numéro : ');
    var local = (etat.maPhoto ? '&photo=1' : '') + (etat.logo ? '&logo=1' : '');   // photo et logo : copies gardées dans ce navigateur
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

  /* ---------- Saisie en direct ---------- */
  var minuteur, minuteurA;
  $('nom').addEventListener('input', function (e) {
    etat.n = e.target.value; etat.r = ''; $('trouve').textContent = '';
    textes(); peutReveler(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300);
    clearTimeout(minuteurA); minuteurA = setTimeout(chercher, 450);
  });
  $('ville').addEventListener('input', function (e) { etat.v = e.target.value; textes(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300); });
  sel.addEventListener('change', function () { etat.m = sel.value; etat.p = 0; majAmbiance(); majTextes(); ecrire(); textes(); lien(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); fermer(); if (document.activeElement) document.activeElement.blur(); });
  window.addEventListener('resize', echelle);
  if (window.ResizeObserver) new ResizeObserver(echelle).observe(document.querySelector('.stage'));

  /* ---------- Départ ---------- */
  try { localStorage.removeItem('astelsia-photo'); localStorage.removeItem('astelsia-logo'); } catch (e) {}
  $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m;
  majPuces(); majTextes();
  if (etat.n) revele = true;   // lien reçu tout prêt : pas d'animation
  majAmbiance(); echelle(); ecrire(); lien();
})();
