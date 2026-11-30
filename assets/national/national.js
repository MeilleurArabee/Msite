/* Astelsia — page d'accueil : la maquette se dessine en direct pendant qu'on tape le nom du commerce (même moteur que le simulateur). */
(function () {
  'use strict';
  var Q = window.Maquette; if (!Q) return;
  var nom = document.getElementById('essai-nom'), met = document.getElementById('essai-metier'), sty = document.getElementById('essai-style');
  var cadres = [document.getElementById('vue-pc'), document.getElementById('vue-tel')], largeurs = [1280, 390];
  var etat = { n: '', m: met.value, v: '', s: 'doree' }, pret = false;
  function echelle() {
    cadres.forEach(function (f, k) { var s = f.parentElement.clientWidth / largeurs[k]; f.style.width = largeurs[k] + 'px'; f.style.height = (f.parentElement.clientHeight / s) + 'px'; f.style.transform = 'scale(' + s + ')'; });
  }
  function appareils() {
    var dom = (Q.slug(Q.nom(etat)) || 'votre-commerce') + '.fr';
    document.querySelectorAll('.domaine').forEach(function (x) { x.textContent = dom; });
    document.querySelectorAll('.onglet').forEach(function (x) { x.textContent = Q.nom(etat); });
    document.querySelectorAll('.ordi__onglet i').forEach(function (x) { x.style.background = Q.palette(etat).accent; });
    var st = document.getElementById('statut-accueil'); if (st) st.classList.toggle('tel__statut--sombre', !Q.statutBlanc(etat));
    var h = new Date(); document.querySelectorAll('.tel__heure').forEach(function (x) { x.textContent = h.getHours() + ':' + String(h.getMinutes()).padStart(2, '0'); });
  }
  function ecrire() { cadres.forEach(function (f, k) { f.srcdoc = Q.page(etat, false, false, k ? 50 : 0); f.onload = function () { f.parentElement.classList.add('vivant'); }; }); appareils(); }
  nom.addEventListener('input', function () { etat.n = nom.value; if (!pret) { pret = true; ecrire(); } else { cadres.forEach(function (f) { try { Q.textes(f.contentDocument, etat); } catch (e) {} }); appareils(); } });
  met.addEventListener('change', function () { etat.m = met.value; ecrire(); });
  document.querySelectorAll('.direct__styles button').forEach(function (b) {
    b.addEventListener('click', function () {
      etat.s = sty.value = b.dataset.s;
      document.querySelectorAll('.direct__styles button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      ecrire();
    });
  });
  window.addEventListener('resize', echelle); echelle();
  // la page s'ouvre avec une image (rapide) ; le vrai aperçu se branche dès qu'on tape ou qu'on choisit un style
  if ('requestIdleCallback' in window) requestIdleCallback(function () { pret = true; ecrire(); }); else setTimeout(function () { pret = true; ecrire(); }, 1200);
})();
