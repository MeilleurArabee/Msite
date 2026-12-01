/* Astelsia — la rue commerçante du bas de page (1/12, direction « rue commerçante », passe unslop).
   Sept boutiques dessinées : façade colorée, enseigne peinte, store rayé au bord festonné (la signature), vitrine, porte.
   Quand la rue arrive à l'écran, les rideaux se lèvent un à un et les vitrines s'allument : le commerce ouvre.
   Au centre, l'enseigne « Votre commerce » prend le nom tapé en haut de page.
   Petit secret : toucher une boutique baisse ou lève son rideau. Mouvement réduit : tout est ouvert d'emblée, sans animation. */
(function () {
  'use strict';
  var svg = document.querySelector('.rue-svg');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(nom, a, parent, texte) {
    var e = document.createElementNS(NS, nom);
    for (var k in a) e.setAttribute(k, a[k]);
    if (texte) e.textContent = texte;
    if (parent) parent.appendChild(e);
    return e;
  }
  var SOL = 352, W = 1440 / 7;
  var BOUTIQUES = [
    { nom: 'Fleurs', facade: '--f-rose', store: '#d9465f', h: 300, objets: 'fleurs' },
    { nom: 'Boulangerie', facade: '--f-miel', store: '#a8552a', h: 262, objets: 'pains' },
    { nom: 'Épicerie', facade: '--f-sauge', store: '#3f6e4a', h: 318, objets: 'bocaux' },
    { nom: 'Votre commerce', facade: '--f-creme', store: '#6b3f8f', h: 288, objets: 'site', centre: true },
    { nom: 'Coiffure', facade: '--f-lilas', store: '#5b3f8f', h: 296, objets: 'miroirs' },
    { nom: 'Pizzeria', facade: '--f-peche', store: '#c2412d', h: 254, objets: 'pizza' },
    { nom: 'Café', facade: '--f-ciel', store: '#2f5f86', h: 312, objets: 'tasses' }
  ];
  var CREME = '#fff6e8', enseigneCentre = null;

  function objets(g, type, vx, vw, bas) {
    var o = el('g', { class: 'objet' }, g), cx = vx + vw / 2;
    if (type === 'fleurs') [[-36, '#e4572e'], [-12, '#f2b85c'], [12, '#d9465f'], [36, '#f7d070']].forEach(function (f, k) {
      el('rect', { x: cx + f[0] - 1.5, y: bas - 36, width: 3, height: 26, fill: '#4f7d4f' }, o);
      el('circle', { cx: cx + f[0], cy: bas - 40 - (k % 2) * 6, r: 9, fill: f[1] }, o);
      el('rect', { x: cx + f[0] - 9, y: bas - 12, width: 18, height: 12, rx: 2, fill: '#b5643b' }, o);
    });
    if (type === 'pains') {
      [-38, -14, 10].forEach(function (d, k) { el('rect', { x: cx + d, y: bas - 30 - k * 3, width: 52, height: 11, rx: 5.5, fill: '#c98a3e', transform: 'rotate(-14 ' + (cx + d + 26) + ' ' + (bas - 24) + ')' }, o); });
      [-30, 0, 30].forEach(function (d) { el('ellipse', { cx: cx + d, cy: bas - 9, rx: 13, ry: 9, fill: '#b9772f' }, o); });
    }
    if (type === 'bocaux') [-42, -21, 0, 21, 42].forEach(function (d, k) {
      el('rect', { x: cx + d - 8, y: bas - 30, width: 16, height: 24, rx: 3, fill: ['#e4572e', '#f2b85c', '#9fc39a', '#c3aee6', '#ffbd8c'][k] }, o);
      el('rect', { x: cx + d - 9, y: bas - 34, width: 18, height: 5, rx: 1.5, fill: '#2a211b', opacity: .55 }, o);
    });
    if (type === 'site') { // la vitrine du futur client : son site, sur un ordinateur et un téléphone
      el('rect', { x: cx - 46, y: bas - 52, width: 64, height: 40, rx: 3, fill: '#2a211b' }, o);
      el('rect', { x: cx - 43, y: bas - 49, width: 58, height: 34, rx: 1.5, fill: '#f2b85c' }, o);
      el('rect', { x: cx - 38, y: bas - 42, width: 26, height: 4, rx: 2, fill: '#6b3f8f' }, o);
      el('rect', { x: cx - 38, y: bas - 34, width: 18, height: 3, rx: 1.5, fill: '#fff6e8' }, o);
      el('rect', { x: cx - 52, y: bas - 12, width: 76, height: 4, rx: 2, fill: '#2a211b' }, o);
      el('rect', { x: cx + 28, y: bas - 46, width: 22, height: 40, rx: 4, fill: '#2a211b' }, o);
      el('rect', { x: cx + 30.5, y: bas - 43, width: 17, height: 34, rx: 2, fill: '#f2b85c' }, o);
    }
    if (type === 'miroirs') [-26, 26].forEach(function (d) {
      el('circle', { cx: cx + d, cy: bas - 40, r: 17, fill: '#2a211b', opacity: .7 }, o);
      el('circle', { cx: cx + d, cy: bas - 40, r: 13, fill: '#e9e2f5' }, o);
      el('rect', { x: cx + d - 12, y: bas - 16, width: 24, height: 16, rx: 4, fill: '#5b3f8f' }, o);
    });
    if (type === 'pizza') {
      el('circle', { cx: cx, cy: bas - 30, r: 26, fill: '#e8b35a' }, o);
      el('circle', { cx: cx, cy: bas - 30, r: 20, fill: '#d0482f' }, o);
      [[-8, -6], [7, -9], [-2, 8], [10, 6], [-12, 6]].forEach(function (p) { el('circle', { cx: cx + p[0], cy: bas - 30 + p[1], r: 3.2, fill: '#fff1d6' }, o); });
      el('rect', { x: cx - 3, y: bas - 4, width: 6, height: 4, fill: '#2a211b', opacity: .5 }, o);
    }
    if (type === 'tasses') {
      [-34, 0, 34].forEach(function (d, k) {
        el('rect', { x: cx + d - 10, y: bas - 22, width: 20, height: 16, rx: 3, fill: ['#fff6e8', '#2f5f86', '#fff6e8'][k] }, o);
        el('circle', { cx: cx + d + 13, cy: bas - 15, r: 4.5, fill: 'none', stroke: ['#fff6e8', '#2f5f86', '#fff6e8'][k], 'stroke-width': 2.5 }, o);
      });
      el('path', { d: 'M' + (cx - 20) + ' ' + (bas - 30) + 'a20 16 0 0 1 40 0z', fill: '#fff6e8', opacity: .8 }, o);
    }
  }

  var boutiques = [];
  BOUTIQUES.forEach(function (b, i) {
    var x = i * W, haut = SOL - b.h, g = el('g', { class: 'boutique' }, svg);
    el('rect', { x: x.toFixed(1), y: haut, width: (W + .5).toFixed(1), height: b.h, style: 'fill: var(' + b.facade + ')' }, g);
    el('rect', { class: 'corniche', x: (x - 2).toFixed(1), y: haut - 10, width: (W + 4).toFixed(1), height: 12, rx: 2 }, g);
    if (b.h >= 270) [.3, .7].forEach(function (p) { // étage : deux fenêtres à volets
      var fx = x + W * p - 15;
      el('rect', { class: 'corniche', x: (fx - 11).toFixed(1), y: haut + 30, width: 9, height: 44 }, g);
      el('rect', { class: 'corniche', x: (fx + 32).toFixed(1), y: haut + 30, width: 9, height: 44 }, g);
      el('rect', { class: 'fenetre', x: fx.toFixed(1), y: haut + 30, width: 30, height: 44, rx: 2 }, g);
    });
    // enseigne peinte
    el('rect', { class: 'enseigne', x: (x + 16).toFixed(1), y: SOL - 182, width: (W - 32).toFixed(1), height: 34, rx: 4 }, g);
    var t = el('text', { class: 'enseigne-txt', x: (x + W / 2).toFixed(1), y: SOL - 159, 'text-anchor': 'middle' }, g, b.nom);
    if (b.centre) enseigneCentre = t;
    // store rayé au bord festonné (la signature)
    var ax = x + 10, aw = W - 20, n = 8, sw = aw / n, ay = SOL - 140;
    for (var k = 0; k < n; k++) {
      var c = k % 2 ? CREME : b.store, sx = ax + k * sw;
      el('rect', { x: sx.toFixed(1), y: ay, width: (sw + .4).toFixed(1), height: 28, fill: c }, g);
      el('path', { d: 'M' + sx.toFixed(1) + ' ' + (ay + 28) + 'a' + (sw / 2).toFixed(2) + ' ' + (sw / 2).toFixed(2) + ' 0 0 0 ' + sw.toFixed(2) + ' 0z', fill: c }, g);
    }
    // vitrine, objets, rideau de fer, porte
    var vx = x + 18, vw = W - 84, vy = SOL - 94, vh = 80; // sous les festons du store
    var vitre = el('rect', { class: 'vitre', x: vx.toFixed(1), y: vy, width: vw.toFixed(1), height: vh, rx: 3 }, g);
    objets(g, b.objets, vx, vw, SOL - 14);
    var r = el('g', { class: 'rideau' }, g);
    el('rect', { x: (vx - 2).toFixed(1), y: vy - 2, width: (vw + 4).toFixed(1), height: vh + 4, rx: 3, fill: 'var(--rideau)' }, r);
    for (var yy = vy + 6; yy < vy + vh; yy += 8) el('line', { class: 'rideau-raie', x1: vx.toFixed(1), x2: (vx + vw).toFixed(1), y1: yy, y2: yy }, r);
    el('rect', { class: 'porte', x: (x + W - 56).toFixed(1), y: SOL - 96, width: 38, height: 96, rx: 3 }, g);
    el('circle', { cx: (x + W - 24).toFixed(1), cy: SOL - 48, r: 2.5, fill: CREME }, g);
    boutiques.push({ g: g, vitre: vitre });
  });
  el('rect', { class: 'sol', x: 0, y: SOL, width: 1440, height: 28 }, svg);
  el('rect', { class: 'bord', x: 0, y: SOL, width: 1440, height: 3 }, svg);

  function ouvrir(b, oui) { b.g.classList.toggle('ouvert', oui); b.vitre.classList.toggle('allume', oui); }
  var doux = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!doux || !('IntersectionObserver' in window)) boutiques.forEach(function (b) { ouvrir(b, true); });
  else {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      boutiques.forEach(function (b, k) { setTimeout(function () { ouvrir(b, true); }, 120 + k * 140); });
    }, { threshold: .35 });
    io.observe(svg.parentElement);
  }
  boutiques.forEach(function (b) { b.g.addEventListener('click', function () { ouvrir(b, !b.g.classList.contains('ouvert')); }); });

  // l'enseigne du centre prend le nom tapé en haut de page
  var champ = document.getElementById('essai-nom');
  if (champ && enseigneCentre) champ.addEventListener('input', function () {
    var v = champ.value.trim();
    enseigneCentre.textContent = v ? (v.length > 18 ? v.slice(0, 17) + '…' : v) : 'Votre commerce';
  });
})();
