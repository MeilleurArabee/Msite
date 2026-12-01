/* Effet « BlurText » : les mots du titre sortent du flou, une seule fois, quand le titre arrive à l'écran (comme l'original : IntersectionObserver).
   Adapté de React Bits (github.com/DavidHDev/react-bits), © David Haz, MIT + Commons Clause.
   Mêmes étapes que l'original (effet « blur », direction « top ») : flou 10 px / invisible / -50 px → flou 5 px / 50 % / +5 px → net,
   rendu par l'API d'animation du navigateur (carte graphique), sans React. Coupé si l'appareil demande moins d'animations. */
(function () {
  'use strict';
  if (!('animate' in Element.prototype) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var titres = document.querySelectorAll('[data-blur-text]');
  titres.forEach(function (h) {
    var mots = [];
    (function couper(noeud) {
      Array.prototype.slice.call(noeud.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (bout) {
            if (!bout) return;
            if (/^\s+$/.test(bout)) { frag.appendChild(document.createTextNode(bout)); return; }
            var s = document.createElement('span'); s.textContent = bout; s.style.display = 'inline-block'; s.style.willChange = 'transform, filter, opacity';
            frag.appendChild(s); mots.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { couper(n); }
      });
    })(h);
    var pas = Number(h.getAttribute('data-blur-text')) || 150;
    var anims = mots.map(function (m, i) {
      var a = m.animate([
        { filter: 'blur(10px)', opacity: 0, transform: 'translateY(-50px)' },
        { filter: 'blur(5px)', opacity: 0.5, transform: 'translateY(5px)' },
        { filter: 'blur(0px)', opacity: 1, transform: 'translateY(0)' }
      ], { duration: 700, delay: i * pas, easing: 'cubic-bezier(.33, 1, .68, 1)', fill: 'both' });
      a.onfinish = function () { m.style.willChange = 'auto'; };
      return a;
    });
    if (!('IntersectionObserver' in window)) return;
    anims.forEach(function (a) { a.pause(); });
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      anims.forEach(function (a) { a.play(); }); io.disconnect();
    }, { threshold: 0.1 });
    io.observe(h);
  });
})();
