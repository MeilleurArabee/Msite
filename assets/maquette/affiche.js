/* Astelsia — l'affiche A4 « Bientôt en ligne » pour la vitrine du commerçant, avec le QR code de son futur site.
   Le QR mène à l'aperçu en mode vitrine (pour ses clients : pas de bouton commercial, juste « Créer le mien »). */
(function () {
  'use strict';
  var Q = window.Maquette, q = new URLSearchParams(location.search), e = Q.depuisAdresse(q);
  var M = Q.metier(e), A = Q.palette(e), S = Q.style(e), v = (e.v || '').trim();
  var photo = '';
  if (q.get('photo') === '1') { try { photo = localStorage.getItem('astelsia-photo') || ''; } catch (x) {} }
  photo = photo || (S.art[0] ? Q.ART + S.art[0] + '.webp' : '/assets/maquette/photos/' + M.photos[(e.p || 0) % M.photos.length] + '.webp');
  if (!S.art[0] && !S.photo && !photo.startsWith('data:')) photo = '';
  var r = document.documentElement.style;
  r.setProperty('--a-fond', A.fond); r.setProperty('--a-encre', A.encre); r.setProperty('--a-accent', A.accent); r.setProperty('--a-teinte', A.teinte);
  document.getElementById('photo').style.background = photo ? 'center / cover no-repeat url("' + photo + '")' : 'linear-gradient(170deg,#ffe2cc,#ffd0e1 45%,#e4d6ff)';
  document.getElementById('nom').textContent = Q.nom(e);
  document.getElementById('lieu').textContent = M.mot + (v ? ' · ' + v : '');
  document.title = 'Affiche — ' + Q.nom(e);
  var cible = Q.lien(e, 'apercu') + '&vitrine=1';
  try {
    var qr = qrcode(0, 'M'); qr.addData(cible); qr.make();
    document.getElementById('qr').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
  } catch (x) { document.getElementById('qr').textContent = cible; }
  document.getElementById('retour').href = '/maquette/?' + Q.lien(e).split('?')[1];
  document.getElementById('imprimer').addEventListener('click', function () { window.print(); });
})();
