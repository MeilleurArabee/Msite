/* =========================================================
   Astelsia — « Votre maquette » : le commerçant tape son nom, son métier, sa ville,
   et voit son futur site se dessiner en direct (ordinateur + téléphone).
   Tout se passe dans le navigateur : aucune donnée n'est envoyée nulle part (même sa photo reste dans son appareil).
   « Je veux ce site » ouvre WhatsApp vers Astelsia avec un message prêt (et ce qui compte pour lui) ;
   « Partager » envoie le lien ; « Voir en grand » ouvre son site en plein écran.
   Lien direct : /maquette/?n=Le%20Fournil&m=boulangerie&v=Lorient&a=doree
   Pages par métier : <body data-metier="boulangerie"> ouvre le simulateur sur ce métier.
   ========================================================= */
(function () {
  'use strict';
  var TEL = '33623672692';            // le numéro public d'Astelsia (WhatsApp)
  var MAIL = 'contact@astelsia.fr';
  var Q = window.Maquette;
  var $ = function (id) { return document.getElementById(id); };
  var BESOINS = ['Être trouvé sur Google', 'Plus de clients', 'Montrer mes photos', 'Mes horaires et ma carte en ligne', 'Des commandes ou des demandes en ligne'];

  var etat = Q.depuisAdresse(new URLSearchParams(location.search), document.body.dataset.metier);
  var besoins = [];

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

  /* ---------- Formulaire ---------- */
  var sel = $('metier');
  Object.keys(Q.METIERS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = Q.METIERS[k].nom; sel.appendChild(o); });
  var zone = $('ambiances');
  Object.keys(Q.AMBIANCES).forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'swatch'; b.dataset.a = k;
    b.innerHTML = '<i style="background:' + Q.AMBIANCES[k].pastille + '"></i>' + Q.AMBIANCES[k].nom;
    b.addEventListener('click', function () { etat.a = k; majAmbiance(); ecrire(); lien(); });
    zone.appendChild(b);
  });
  function majAmbiance() {
    var a = etat.a || Q.metier(etat).ambiance;
    zone.querySelectorAll('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a ? 'true' : 'false'); });
  }
  var zb = $('besoins');
  BESOINS.forEach(function (t) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = t; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var i = besoins.indexOf(t); if (i < 0) besoins.push(t); else besoins.splice(i, 1);
      b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false'); lien();
    });
    zb.appendChild(b);
  });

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
    ecrire();
    // une copie réduite, gardée dans ce navigateur seulement, pour l'aperçu en grand
    var img = new Image();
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

  /* ---------- Liens : partager, « je le veux », voir en grand ---------- */
  function lien() {
    try { history.replaceState(null, '', '?' + Q.lien(etat).split('?')[1]); } catch (e) {}
    var M = Q.metier(etat), n = Q.nom(etat), v = (etat.v || '').trim();
    var qui = n + ' (' + M.mot.toLowerCase() + (v ? ' à ' + v : '') + ')';
    var msg = 'Bonjour Astelsia, j’aimerais le site de ' + qui + '.' +
      (besoins.length ? ' Ce qui compte pour moi : ' + besoins.map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join(', ') + '.' : '') +
      ' Ma maquette : ' + Q.lien(etat, 'apercu');
    $('veux').href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(msg);
    $('mail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Je veux le site de ' + n) + '&body=' + encodeURIComponent(msg.replace('Bonjour Astelsia, ', 'Bonjour,\n\n') + '\n\nMon numéro : ');
    $('grand').href = Q.lien(etat, 'apercu').replace('https://astelsia.fr', location.origin) + (etat.maPhoto ? '&photo=1' : '');
  }
  $('partager').addEventListener('click', function () {
    var texte = 'Regarde le site que j’ai imaginé pour ' + Q.nom(etat) + ' : ';
    if (navigator.share) navigator.share({ title: Q.nom(etat), text: texte, url: Q.lien(etat, 'apercu') }).catch(function () {});
    else window.open('https://wa.me/?text=' + encodeURIComponent(texte + Q.lien(etat, 'apercu')), '_blank', 'noopener');
  });
  $('copier').addEventListener('click', function () {
    var ok = function () { $('copie').textContent = 'Copié'; setTimeout(function () { $('copie').textContent = ''; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(Q.lien(etat, 'apercu')).then(ok, function () {}); else window.prompt('Le lien de votre maquette :', Q.lien(etat, 'apercu'));
  });

  /* ---------- Saisie en direct ---------- */
  var minuteur;
  function tape(cle) { return function (e) { etat[cle] = e.target.value; textes(); clearTimeout(minuteur); minuteur = setTimeout(lien, 300); }; }
  $('nom').addEventListener('input', tape('n'));
  $('ville').addEventListener('input', tape('v'));
  sel.addEventListener('change', function () { etat.m = sel.value; etat.p = 0; majAmbiance(); ecrire(); textes(); lien(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); });
  window.addEventListener('resize', echelle);
  if (window.ResizeObserver) new ResizeObserver(echelle).observe(document.querySelector('.stage'));

  /* ---------- Départ ---------- */
  try { localStorage.removeItem('astelsia-photo'); } catch (e) {}
  $('nom').value = etat.n; $('ville').value = etat.v; sel.value = etat.m;
  majAmbiance(); echelle(); ecrire(); lien();
})();
