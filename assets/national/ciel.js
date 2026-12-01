/* Astelsia — « Le ciel d'Astelsia » (1/12) : l'en-tête suit le ciel, le soleil descend quand on défile, la rue de commerces de l'horizon
   (dessinée ici, toujours la même grâce à une graine fixe) allume ses vitrines à la tombée de la nuit.
   Petits secrets : toucher une fenêtre l'allume ou l'éteint ; un toucher dans le ciel de nuit lance une étoile filante.
   Mouvement réduit : rien ne bouge, les vitrines sont simplement allumées. */
(function () {
  'use strict';
  var doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sombre = matchMedia('(prefers-color-scheme: dark)').matches;
  var tete = document.querySelector('.tete'), nuit = document.querySelector('.nuit'), soleil = document.getElementById('soleil');
  var horizon = document.querySelector('.horizon'), rue = document.querySelector('.rue');

  // ---------- la rue de commerces (silhouettes, fenêtres, vitrines, stores) ----------
  var NS = 'http://www.w3.org/2000/svg';
  function el(nom, attrs, parent) { var e = document.createElementNS(NS, nom); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  var graine = 20261201;
  function alea() { graine = graine * 16807 % 2147483647; return (graine - 1) / 2147483646; }
  var STORES = ['#f4c27f', '#f7b8c4', '#cdb3ec', '#ffc98a', '#9fd3c7'];
  var fenetres = [], vitrines = [];
  if (rue) {
    var x = -30, H = 240, n = 0;
    while (x < 1470) {
      var w = 84 + Math.round(alea() * 70), h = 96 + Math.round(alea() * 104), toit = Math.floor(alea() * 4), y = H - h;
      var g = el('g', {}, rue);
      el('rect', { class: 'bat', x: x, y: y, width: w, height: h + 2 }, g);
      if (toit === 1) el('path', { class: 'bat', d: 'M' + (x - 4) + ' ' + y + 'L' + (x + w / 2) + ' ' + (y - 34 - alea() * 14) + 'L' + (x + w + 4) + ' ' + y + 'Z' }, g); // toit pointu
      else if (toit === 2) el('path', { class: 'bat', d: 'M' + (x + 6) + ' ' + y + 'L' + (x + 16) + ' ' + (y - 22) + 'L' + (x + w - 16) + ' ' + (y - 22) + 'L' + (x + w - 6) + ' ' + y + 'Z' }, g); // mansarde
      else el('rect', { class: 'toit', x: x - 3, y: y - 5, width: w + 6, height: 6, rx: 2 }, g); // corniche
      if (toit !== 1 && alea() > .45) el('rect', { class: 'bat', x: x + w * (.15 + alea() * .5), y: y - 26 - (toit === 2 ? 20 : 0), width: 12, height: 28 }, g); // cheminée
      // étages : fenêtres en grille
      var cols = Math.max(1, Math.floor((w - 24) / 24)), rangs = Math.max(1, Math.floor((h - 78) / 30));
      var marge = (w - (cols * 12 + (cols - 1) * 12)) / 2;
      for (var r = 0; r < rangs; r++) for (var c = 0; c < cols; c++) {
        if (alea() < .18) continue;
        fenetres.push(el('rect', { class: 'fen', x: (x + marge + c * 24).toFixed(1), y: y + 18 + r * 30, width: 12, height: 16, rx: 1.5 }, g));
      }
      // rez-de-chaussée : une vitrine sous un store (la rue commerçante)
      var vw = Math.min(w - 26, 70 + alea() * 30), vx = x + (w - vw) / 2, vy = H - 46;
      vitrines.push(el('rect', { class: 'vitrine', x: vx.toFixed(1), y: vy, width: vw.toFixed(1), height: 46, rx: 2 }, g));
      var couleur = STORES[n % STORES.length], festons = Math.max(3, Math.round(vw / 16)), pas = (vw + 8) / festons, d = 'M' + (vx - 4) + ' ' + (vy - 14) + 'h' + (vw + 8) + 'v10';
      for (var f = 0; f < festons; f++) d += 'a' + (pas / 2).toFixed(2) + ' ' + (pas / 2).toFixed(2) + ' 0 0 1 ' + (-pas).toFixed(2) + ' 0';
      el('path', { class: 'store', d: d + 'Z', fill: couleur, opacity: .55 }, g);
      x += w + (alea() > .7 ? 6 + alea() * 18 : 0); n++;
    }
    fenetres.forEach(function (f) { f.style.transitionDelay = (alea() * 2.4).toFixed(2) + 's'; });
    vitrines.forEach(function (v, k) { v.style.transitionDelay = (.2 + k * .08).toFixed(2) + 's'; });
    var allumer = function () { fenetres.forEach(function (f, k) { if (k % 5 !== 3) f.classList.add('allume'); }); vitrines.forEach(function (v) { v.classList.add('allume'); }); };
    if (!doux || sombre || !('IntersectionObserver' in window)) allumer();
    else { var oh = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { allumer(); oh.disconnect(); } }, { threshold: .45 }); oh.observe(horizon); }
    rue.addEventListener('click', function (e) { if (e.target.classList.contains('fen')) { e.target.style.transitionDelay = '0s'; e.target.classList.toggle('allume'); } });
  }

  // ---------- en-tête, soleil, coucher de soleil : au défilement, une seule fois par image ----------
  var attente = false;
  function maj() {
    attente = false;
    var y = window.scrollY, ht = tete ? tete.offsetHeight : 64;
    if (tete) {
      tete.classList.toggle('tete--fond', y > 8);
      tete.classList.toggle('tete--nuit', !!nuit && nuit.getBoundingClientRect().top <= ht);
    }
    if (!doux) return;
    if (soleil && y < 1400) soleil.style.setProperty('--soleil-y', (y * .32).toFixed(1) + 'px');
    if (horizon) {
      var r = horizon.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) horizon.style.setProperty('--couche', (Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))) * 90).toFixed(1) + 'px');
    }
  }
  window.addEventListener('scroll', function () { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
  window.addEventListener('resize', maj); maj();

  // ---------- étoile filante : un toucher dans le ciel de nuit (et une, pour saluer, à la première arrivée) ----------
  function filante(x0, y0) {
    if (!doux || !document.body.animate) return;
    var s = document.createElement('i'); s.className = 'filante'; s.setAttribute('aria-hidden', 'true');
    var angle = 24 + Math.random() * 16, dist = 260 + Math.random() * 220, rad = angle * Math.PI / 180;
    s.style.left = (x0 - 140) + 'px'; s.style.top = y0 + 'px';
    document.body.appendChild(s);
    s.animate([
      { transform: 'rotate(' + angle + 'deg) translateX(0) scaleX(.3)', opacity: 0 },
      { transform: 'rotate(' + angle + 'deg) translateX(' + (dist * .25) + 'px) scaleX(1)', opacity: 1, offset: .2 },
      { transform: 'rotate(' + angle + 'deg) translateX(' + dist + 'px) scaleX(.6)', opacity: 0 }
    ], { duration: 900, easing: 'cubic-bezier(.3,.6,.4,1)' }).onfinish = function () { s.remove(); };
    void rad;
  }
  if (nuit) {
    nuit.addEventListener('click', function (e) {
      if (e.target.closest('a, button, summary, input, select, label, .tarif, details, .fin__in')) return;
      filante(e.clientX, e.clientY);
    });
    if ('IntersectionObserver' in window) {
      var salut = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { salut.disconnect(); setTimeout(function () { filante(window.innerWidth * .62, window.innerHeight * .18); }, 900); }
      }, { threshold: .15 });
      salut.observe(nuit);
    }
  }
})();
