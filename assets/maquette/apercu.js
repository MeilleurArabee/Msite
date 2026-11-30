/* Astelsia — l'aperçu en grand : le site du commerçant en plein écran, qu'il parcourt comme un vrai site.
   /maquette/apercu/?n=…&m=…&v=…&a=…  (&photo=1 : sa propre photo, gardée dans ce navigateur seulement) */
(function () {
  'use strict';
  var Q = window.Maquette, TEL = '33623672692';
  var q = new URLSearchParams(location.search);
  var etat = Q.depuisAdresse(q);
  if (q.get('photo') === '1') { try { etat.maPhoto = localStorage.getItem('astelsia-photo') || ''; } catch (e) {} }
  var f = document.getElementById('site');
  document.title = Q.nom(etat) + ' — maquette Astelsia';
  f.srcdoc = Q.page(etat, true);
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
})();
