/* Effets de l'accueil Astelsia : carte qui s'incline, bouton aimanté, étincelles au clic, lumière qui suit la souris.
   Adapté de React Bits (github.com/DavidHDev/react-bits), © David Haz, MIT + Commons Clause :
   TiltedCard, Magnet, ClickSpark et SpotlightCard (forme « circle »), mêmes ressorts et mêmes formules que l'original, sans React.
   Usage : data-tilt (cartes, PC seulement), data-magnet (boutons, PC seulement), data-spark (boutons, partout), data-spotlight (cartes, PC seulement).
   prefers-reduced-motion : inclinaison et aimant coupés, étincelles réduites comme dans l'original. */
(function () {
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var souris = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var smoothstep = function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- TiltedCard : ressort amorti (omega, zeta) intégré à 240 Hz, reflet qui suit l'inclinaison ---------- */
  function step(st, k, cible, omega, zeta, dt) {
    var v = 'v' + k, n = Math.max(1, Math.ceil(dt / (1 / 240))), h = dt / n;
    for (var i = 0; i < n; i++) { st[v] += (omega * omega * (cible - st[k]) - 2 * zeta * omega * st[v]) * h; st[k] += st[v] * h; }
    var calme = Math.abs(cible - st[k]) < 0.001 && Math.abs(st[v]) < 0.01;
    if (calme) { st[k] = cible; st[v] = 0; }
    return !calme;
  }
  function incliner(el) {
    var amp = clamp(parseFloat(el.dataset.tilt) || 12, 0, 60), echelle = parseFloat(el.dataset.tiltScale) || 1.05;
    var lisse = 0.6, reflet = 0.5, omega = 20 * Math.pow(0.2, lisse), zeta = 1 - 0.3 * lisse;
    var st = { rx: 0, vrx: 0, ry: 0, vry: 0, lift: 0, vlift: 0 }, p = { nx: 0, ny: 0, dedans: false }, raf = 0, last = 0;
    var g = document.createElement('i'); g.className = 'tilt-reflet'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g);
    el.classList.add('tilt');
    function frame(now) {
      raf = 0; var dt = clamp((now - last) / 1000 || 0, 0, 0.05); last = Math.max(last, now);
      var occupe = step(st, 'rx', p.dedans ? -p.ny * amp : 0, omega, zeta, dt);
      occupe = step(st, 'ry', p.dedans ? p.nx * amp : 0, omega, zeta, dt) || occupe;
      occupe = step(st, 'lift', p.dedans ? 1 : 0, omega, Math.max(zeta, 0.85), dt) || occupe;
      var s = 1 + (echelle - 1) * st.lift, portee = Math.max(amp, 1);
      el.style.transform = st.lift < 0.0005 && Math.abs(st.rx) < 0.001 && Math.abs(st.ry) < 0.001 ? '' :
        'perspective(800px) rotateX(' + st.rx.toFixed(3) + 'deg) rotateY(' + st.ry.toFixed(3) + 'deg) scale(' + s.toFixed(4) + ')';
      el.style.setProperty('--tc-gx', (50 + (st.ry / portee) * 46).toFixed(2) + '%');
      el.style.setProperty('--tc-gy', (50 - (st.rx / portee) * 46).toFixed(2) + '%');
      el.style.setProperty('--tc-glare', (reflet * Math.max(st.lift, Math.min(1, Math.hypot(st.rx, st.ry) / portee))).toFixed(3));
      if (occupe) raf = requestAnimationFrame(frame);
    }
    function reveil() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function suivre(e) {
      var r = el.getBoundingClientRect();
      p.nx = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1);
      p.ny = clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1);
    }
    el.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; p.dedans = true; suivre(e); reveil(); });
    el.addEventListener('pointermove', function (e) { if (!p.dedans) return; suivre(e); reveil(); });
    el.addEventListener('pointerleave', function () { p.dedans = false; reveil(); });
  }

  /* ---------- Magnet : attraction dans un rayon (padding), lissée par smoothstep, ressort 170/16/1 ---------- */
  function aimanter(el) {
    var pad = parseFloat(el.dataset.magnet) || 100, force = parseFloat(el.dataset.magnetStrength) || 2, max = parseFloat(el.dataset.magnetMax) || Infinity;
    var K = 170, D = 16, M = 1, cur = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, ptr = null, raf = 0, last = 0;
    function cible() {
      var t = { x: 0, y: 0 }; if (!ptr) return t;
      var r = el.getBoundingClientRect(), cx = r.left - cur.x + r.width / 2, cy = r.top - cur.y + r.height / 2;
      var dx = ptr.x - cx, dy = ptr.y - cy;
      var dehors = Math.hypot(Math.max(0, Math.abs(dx) - r.width / 2), Math.max(0, Math.abs(dy) - r.height / 2));
      if (dehors > pad) return t;
      var tire = 1 - smoothstep(pad * 0.5, pad, dehors), x = dx / force * tire, y = dy / force * tire, l = Math.hypot(x, y);
      if (l > max) { x *= max / l; y *= max / l; }
      return { x: x, y: y };
    }
    function frame(now) {
      raf = 0; var dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
      var t = cible(), n = Math.ceil(dt / (1 / 120)), h = dt / n, calme = true;
      for (var i = 0; i < n; i++) ['x', 'y'].forEach(function (k) {
        vel[k] += ((K * (t[k] - cur[k]) - D * vel[k]) / M) * h; cur[k] += vel[k] * h;
      });
      ['x', 'y'].forEach(function (k) { if (Math.abs(t[k] - cur[k]) > 0.05 || Math.abs(vel[k]) > 0.05) calme = false; });
      if (calme) { cur.x = t.x; cur.y = t.y; vel.x = vel.y = 0; }
      el.style.translate = cur.x || cur.y ? cur.x.toFixed(2) + 'px ' + cur.y.toFixed(2) + 'px' : '';
      if (!calme) raf = requestAnimationFrame(frame); else last = 0;
    }
    function reveil() { if (!raf) raf = requestAnimationFrame(frame); }
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; ptr = { x: e.clientX, y: e.clientY }; reveil(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { ptr = null; reveil(); });
  }

  /* ---------- ClickSpark : 8 traits qui partent en cercle (rayon 30, taille 14, 500 ms, ease-out) ---------- */
  var toile = null, ctx = null, gerbes = [], rafS = 0;
  var EASE = function (t) { return 1 - Math.pow(1 - t, 3); };
  function preparer() {
    if (toile) return;
    toile = document.createElement('canvas'); toile.className = 'etincelles'; toile.setAttribute('aria-hidden', 'true');
    document.body.appendChild(toile); ctx = toile.getContext('2d');
  }
  function taille() {
    var r = Math.min(window.devicePixelRatio || 1, 2);
    toile.width = innerWidth * r; toile.height = innerHeight * r; ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  function dessiner(now) {
    rafS = 0; ctx.clearRect(0, 0, innerWidth, innerHeight);
    gerbes = gerbes.filter(function (b) {
      var vivant = false, ecoule = now - b.t0;
      b.sparks.forEach(function (s) {
        var vie = reduit ? 320 : 500 * s.life, p = ecoule / vie; if (p >= 1) return; vivant = true;
        var e = reduit ? 0.55 : EASE(clamp(p, 0, 1)), d = 30 * s.reach * e, fade = reduit ? 1 - p : 1 - smoothstep(0.55, 1, p);
        if (fade <= 0) return;
        var long = 14 * s.scale * (reduit ? 0.5 : Math.pow(1 - p, 1.6));
        ctx.strokeStyle = s.color; ctx.globalAlpha = fade; ctx.lineWidth = 2 * s.scale; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + Math.cos(s.angle) * d, b.y + Math.sin(s.angle) * d);
        ctx.lineTo(b.x + Math.cos(s.angle) * (d + Math.max(0.01, long)), b.y + Math.sin(s.angle) * (d + Math.max(0.01, long))); ctx.stroke();
      });
      return vivant;
    });
    ctx.globalAlpha = 1;
    if (gerbes.length) rafS = requestAnimationFrame(dessiner);
  }
  function etinceler(x, y, couleurs) {
    preparer(); if (!gerbes.length) taille();
    var n = 8, pas = Math.PI * 2 / n, base = -Math.PI / 2, alea = 0.2, dec = Math.floor(Math.random() * couleurs.length);
    var sparks = [];
    for (var i = 0; i < n; i++) sparks.push({
      angle: base + pas * i + (Math.random() - 0.5) * alea * pas * 0.9, reach: 1 + (Math.random() - 0.5) * 0.7 * alea,
      scale: 1 + (Math.random() - 0.5) * 0.8 * alea, life: 1 + (Math.random() - 0.5) * 0.5 * alea, color: couleurs[(i + dec) % couleurs.length]
    });
    gerbes.push({ x: x, y: y, t0: performance.now(), sparks: sparks }); if (gerbes.length > 32) gerbes.shift();
    if (!rafS) rafS = requestAnimationFrame(dessiner);
  }

  /* ---------- SpotlightCard : halo de 240 px (+ 80 px d'approche), lissage 0,3, apparition 0,1 s / disparition 0,32 s ---------- */
  function eclairer(el) {
    var couleur = el.dataset.spotlight || 'rgba(255, 201, 138, .35)', taille = 240, approche = 80, lisse = 0.3;
    var l = document.createElement('i'); l.className = 'spot-lumiere'; l.setAttribute('aria-hidden', 'true'); el.prepend(l); el.classList.add('spot');
    var st = { x: 0, y: 0, presence: 0 }, ptr = null, raf = 0, last = 0;
    function tick(now) {
      raf = 0; var dt = clamp((now - last) / 1000 || 0, 0, 0.05); last = now;
      var r = el.getBoundingClientRect(), cible = 0, tx = st.x, ty = st.y;
      if (ptr) {
        tx = ptr.x - r.left; ty = ptr.y - r.top;
        var dehors = Math.hypot(Math.max(0, -tx, tx - r.width), Math.max(0, -ty, ty - r.height));
        cible = dehors > approche ? 0 : 1 - smoothstep(0, approche, dehors);
      }
      if (st.presence < 0.02 && cible > 0) { st.x = tx; st.y = ty; }
      var suit = 1 - Math.exp(-dt / (0.015 + lisse * 0.22));
      st.x += (tx - st.x) * suit; st.y += (ty - st.y) * suit;
      st.presence += (cible - st.presence) * (1 - Math.exp(-dt / (cible > st.presence ? 0.1 : 0.32)));
      if (Math.abs(cible - st.presence) < 0.002) st.presence = cible;
      l.style.background = 'radial-gradient(circle ' + taille + 'px at ' + st.x.toFixed(1) + 'px ' + st.y.toFixed(1) + 'px, ' + couleur + ', transparent 70%)';
      l.style.opacity = st.presence.toFixed(3);
      if (Math.abs(tx - st.x) > 0.1 || Math.abs(ty - st.y) > 0.1 || st.presence !== cible) raf = requestAnimationFrame(tick);
    }
    function reveil() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; ptr = { x: e.clientX, y: e.clientY }; reveil(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { ptr = null; reveil(); });
  }

  function brancher() {
    if (souris && !reduit) {
      document.querySelectorAll('[data-spotlight]').forEach(eclairer);
      document.querySelectorAll('[data-tilt]').forEach(incliner);
      document.querySelectorAll('[data-magnet]').forEach(aimanter);
    }
    document.querySelectorAll('[data-spark]').forEach(function (el) {
      var couleurs = (el.dataset.spark || '#ffc98a,#fffcf8').split(',');
      el.addEventListener('pointerdown', function (e) { etinceler(e.clientX, e.clientY, couleurs); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancher); else brancher();
})();
