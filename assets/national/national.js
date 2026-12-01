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

  // la galerie garde le nom et le métier tapés
  function liensGalerie() { document.querySelectorAll('.tuile').forEach(function (a) { var u = new URL(a.href, location.href); if (etat.n) u.searchParams.set('n', etat.n); else u.searchParams.delete('n'); u.searchParams.set('m', etat.m); a.href = u.pathname + u.search; }); }
  nom.addEventListener('input', liensGalerie); met.addEventListener('change', liensGalerie);
  // bouton fixe sur téléphone : visible après le premier écran, caché sur la bande finale
  var flotte = document.getElementById('flotte'), une = document.querySelector('.une'), fin = document.querySelector('.fin');
  if (flotte && 'IntersectionObserver' in window) {
    flotte.hidden = false; flotte.classList.add('cache'); var vus = { une: true, fin: false };
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vus[e.target === une ? 'une' : 'fin'] = e.isIntersecting; }); flotte.classList.toggle('cache', vus.une || vus.fin); });
    io.observe(une); if (fin) io.observe(fin);
  }
  // apparition douce des blocs, une seule fois
  if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    var blocs = document.querySelectorAll('.bloc__tete, .tuile, .etapes li, .tarif, .faq, .fin__in');
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io2.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    blocs.forEach(function (b) { if (b.querySelector('[data-blur-text]')) return; b.classList.add('monte'); io2.observe(b); }); // les titres flous ont leur propre apparition
  }
  // petit secret : trois touches rapides sur le logo = un style au hasard dans l'aperçu
  var logo = document.querySelector('.tete .logo'), touches = [];
  if (logo && Q.STYLES) logo.addEventListener('click', function (ev) {
    var t = Date.now(); touches = touches.filter(function (x) { return t - x < 700; }); touches.push(t);
    if (location.pathname === '/' || location.pathname === '/index.html' || location.pathname.indexOf('/nouveau') === 0) ev.preventDefault();
    if (touches.length >= 3) {
      touches = []; var cles = Object.keys(Q.STYLES).filter(function (k) { return k !== etat.s; });
      etat.s = sty.value = cles[Math.floor(Math.random() * cles.length)]; pret = true; ecrire();
      logo.classList.remove('tilt'); void logo.offsetWidth; logo.classList.add('tilt');
    }
  });
  // tour 4 : fond de la bande finale chargé seulement à l'approche
  (function () { var f = document.querySelector('.fin'); if (!f) return;
    if (!('IntersectionObserver' in window)) { f.classList.add('charge'); return; }
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('charge'); o.disconnect(); } }, { rootMargin: '800px 0px' }); o.observe(f); })();
  window.addEventListener('resize', echelle); echelle();
  // la page s'ouvre avec une image (rapide) ; le vrai aperçu se branche dès qu'on tape ou qu'on choisit un style
  if ('requestIdleCallback' in window) requestIdleCallback(function () { pret = true; ecrire(); }); else setTimeout(function () { pret = true; ecrire(); }, 1200);
})();
