/* Astelsia — l'aperçu en grand : le site du commerçant en plein écran, qu'il parcourt comme un vrai site.
   /maquette/apercu/?n=…&m=…&v=…&a=…  (&photo=1 : sa propre photo, gardée dans ce navigateur seulement) */
(function () {
  'use strict';
  var Q = window.Maquette, TEL = '33623672692';
  var q = new URLSearchParams(location.search);
  var etat = Q.depuisAdresse(q);
  if (q.get('photo') === '1') { try { etat.maPhoto = localStorage.getItem('astelsia-photo') || ''; } catch (e) {} }
  if (q.get('logo') === '1') { try { etat.logo = localStorage.getItem('astelsia-logo') || ''; } catch (e) {} }
  etat.galerie = [];
  if (q.get('galerie') === '1') { try { etat.galerie = JSON.parse(localStorage.getItem('astelsia-galerie') || '[]'); } catch (e) {} }
  var f = document.getElementById('site');
  document.title = Q.nom(etat) + ' — maquette Astelsia';
  f.srcdoc = Q.page(etat, true).replace('</head>', '<style>body{padding-bottom:96px}</style></head>'); // la barre du bas ne cache jamais la fin du site
  // la barre de navigation du site devient blanche quand on descend (comme un vrai site)
  f.addEventListener('load', function () {
    try {
      var w = f.contentWindow, nav = f.contentDocument.getElementById('nav');
      w.addEventListener('scroll', function () { nav.classList.toggle('s', w.scrollY > w.innerHeight * .6); }, { passive: true });
    } catch (e) {}
  });
  var M = Q.metier(etat), v = (etat.v || '').trim();
  var msg = 'Bonjour Astelsia, j’aimerais le site de ' + Q.nom(etat) + ' (' + M.mot.toLowerCase() + (v ? ' à ' + v : '') + '). Ma maquette : ' + Q.lien(etat, 'apercu');
  document.getElementById('veux').href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(msg);
  document.getElementById('modifier').href = '/maquette/?' + Q.lien(etat).split('?')[1];
  // arrivé par le QR de l'affiche : ce sont les CLIENTS du commerçant ; pas de « Je veux ce site », juste qui l'a fait
  if (q.get('vitrine') === '1') {
    document.body.classList.add('vitrine');
    document.getElementById('info').innerHTML = 'En préparation · <a href="/maquette/">Astelsia</a>';
    document.getElementById('modifier').hidden = true;
    var b = document.getElementById('veux'); b.textContent = 'Créer le mien'; b.href = '/maquette/'; b.removeAttribute('target');
    b.className = 'btn btn--quiet btn--petit';
  }
})();
