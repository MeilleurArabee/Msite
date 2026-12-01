/* Astelsia — « aurore » : fond d'aurore douce de la bande finale.
   Adapté de React Bits (github.com/DavidHDev/react-bits, Backgrounds/SoftAurora), © David Haz, MIT + Commons Clause.
   Même moteur (WebGL2, shader inchangé) et mêmes valeurs par défaut ; seul le branchement React est remplacé par du JS simple.
   Utilisation : <div data-aurore data-couleur1="#f4c27f" data-couleur2="#b48cff"></div>
   Mouvement réduit (prefers-reduced-motion) : l'aurore est dessinée une fois et reste figée. */
(function () {
  'use strict';
  var MAX_PULSES = 4;
  var VERTEX = '#version 300 es\n' +
    'const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\n' +
    'void main() {\n  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);\n}';
  var FRAGMENT = '#version 300 es\n' +
    'precision highp float;\n' +
    'uniform vec2 uResolution;\nuniform float uFlow;\nuniform float uHue;\nuniform float uScale;\nuniform float uBrightness;\n' +
    'uniform vec3 uColor1;\nuniform vec3 uColor2;\nuniform float uNoiseFreq;\nuniform float uNoiseAmp;\nuniform float uBandHeight;\n' +
    'uniform float uBandSpread;\nuniform float uOctaveDecay;\nuniform float uLayerOffset;\nuniform vec2 uShift;\nuniform vec4 uCursor;\n' +
    'uniform vec4 uPulses[' + MAX_PULSES + '];\nuniform float uSpectrum;\nuniform float uTilt;\nuniform vec3 uIntro;\nuniform float uLightMode;\nuniform float uOpacity;\n' +
    'out vec4 fragColor;\n\n#define TAU 6.28318\n\n' +
    'vec3 gradientHash(vec3 p) {\n  p = vec3(\n    dot(p, vec3(127.1, 311.7, 234.6)),\n    dot(p, vec3(269.5, 183.3, 198.3)),\n    dot(p, vec3(169.5, 283.3, 156.9))\n  );\n' +
    '  vec3 h = fract(sin(p) * 43758.5453123);\n  float phi = acos(2.0 * h.x - 1.0);\n  float theta = TAU * h.y;\n' +
    '  return vec3(cos(theta) * sin(phi), sin(theta) * cos(phi), cos(phi));\n}\n\n' +
    'float quinticSmooth(float t) {\n  float t2 = t * t;\n  float t3 = t * t2;\n  return 6.0 * t3 * t2 - 15.0 * t2 * t2 + 10.0 * t3;\n}\n\n' +
    'vec3 cosineGradient(float t, vec3 a, vec3 b, vec3 c, vec3 d) {\n  return a + b * cos(TAU * (c * t + d));\n}\n\n' +
    'float perlin3D(float amplitude, float frequency, float px, float py, float pz) {\n' +
    '  float x = px * frequency;\n  float y = py * frequency;\n\n' +
    '  float fx = floor(x);\n  float fy = floor(y);\n  float fz = floor(pz);\n  float cx = ceil(x);\n  float cy = ceil(y);\n  float cz = ceil(pz);\n\n' +
    '  vec3 g000 = gradientHash(vec3(fx, fy, fz));\n  vec3 g100 = gradientHash(vec3(cx, fy, fz));\n  vec3 g010 = gradientHash(vec3(fx, cy, fz));\n' +
    '  vec3 g110 = gradientHash(vec3(cx, cy, fz));\n  vec3 g001 = gradientHash(vec3(fx, fy, cz));\n  vec3 g101 = gradientHash(vec3(cx, fy, cz));\n' +
    '  vec3 g011 = gradientHash(vec3(fx, cy, cz));\n  vec3 g111 = gradientHash(vec3(cx, cy, cz));\n\n' +
    '  float d000 = dot(g000, vec3(x - fx, y - fy, pz - fz));\n  float d100 = dot(g100, vec3(x - cx, y - fy, pz - fz));\n' +
    '  float d010 = dot(g010, vec3(x - fx, y - cy, pz - fz));\n  float d110 = dot(g110, vec3(x - cx, y - cy, pz - fz));\n' +
    '  float d001 = dot(g001, vec3(x - fx, y - fy, pz - cz));\n  float d101 = dot(g101, vec3(x - cx, y - fy, pz - cz));\n' +
    '  float d011 = dot(g011, vec3(x - fx, y - cy, pz - cz));\n  float d111 = dot(g111, vec3(x - cx, y - cy, pz - cz));\n\n' +
    '  float sx = quinticSmooth(x - fx);\n  float sy = quinticSmooth(y - fy);\n  float sz = quinticSmooth(pz - fz);\n\n' +
    '  float lx00 = mix(d000, d100, sx);\n  float lx10 = mix(d010, d110, sx);\n  float lx01 = mix(d001, d101, sx);\n  float lx11 = mix(d011, d111, sx);\n\n' +
    '  float ly0 = mix(lx00, lx10, sy);\n  float ly1 = mix(lx01, lx11, sy);\n\n  return amplitude * mix(ly0, ly1, sz);\n}\n\n' +
    'float auroraGlow(float t, vec2 uv, float bend) {\n  float noiseVal = 0.0;\n  float freq = uNoiseFreq;\n  float amp = uNoiseAmp;\n  vec2 samplePos = uv * uScale;\n\n' +
    '  for (float i = 0.0; i < 3.0; i += 1.0) {\n    noiseVal += perlin3D(amp, freq, samplePos.x, samplePos.y, t);\n    amp *= uOctaveDecay;\n    freq *= 2.0;\n  }\n\n' +
    '  float yBand = uv.y * 10.0 - (uBandHeight + bend) * 10.0;\n' +
    '  return 0.3 * max(exp(uBandSpread * (1.0 - 1.1 * uIntro.y * abs(noiseVal * uIntro.z + yBand))), 0.0);\n}\n\n' +
    'vec2 turn(vec2 p, vec2 center) {\n  float c = cos(uTilt);\n  float s = sin(uTilt);\n  vec2 d = p - center;\n' +
    '  return center + vec2(c * d.x - s * d.y, s * d.x + c * d.y);\n}\n\n' +
    'void main() {\n  vec2 uv = gl_FragCoord.xy / uResolution.xy;\n  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);\n' +
    '  vec2 screen = turn(gl_FragCoord.xy / uResolution.y, center);\n  vec2 cursor = turn(uCursor.xy, center);\n  vec2 field = screen + uShift;\n  float t = 0.4 * uFlow;\n\n' +
    '  float reach = exp(-pow((screen.x - cursor.x) / 0.32, 2.0)) * uCursor.z;\n  float gap = cursor.y + uShift.y - uBandHeight;\n' +
    '  float near = exp(-gap * gap / 0.16);\n  float bend = reach * gap * near * 0.55;\n\n  float pulse = 0.0;\n' +
    '  for (int i = 0; i < ' + MAX_PULSES + '; i++) {\n    vec4 wave = uPulses[i];\n    if (wave.z <= 0.0) continue;\n' +
    '    float x = (abs(screen.x - turn(wave.xy, center).x) - wave.w * 0.55) / (0.1 + wave.w * 0.06);\n    pulse += wave.z * exp(-x * x);\n  }\n' +
    '  float boost = (1.0 + reach * near * 0.25 + pulse * 0.65) * uIntro.x;\n\n' +
    '  float glow1 = auroraGlow(t, field, bend) * boost;\n  float glow2 = auroraGlow(t + uLayerOffset, field, bend) * boost;\n' +
    '  vec3 gradient1 = mix(vec3(1.0), cosineGradient(uv.x + uHue * 0.2, vec3(0.5), vec3(0.5), vec3(1.0), vec3(0.3, 0.20, 0.20)), uSpectrum);\n' +
    '  vec3 gradient2 = mix(vec3(1.0), cosineGradient(uv.x + uHue * 0.1, vec3(0.5), vec3(0.5), vec3(2.0, 1.0, 0.0), vec3(0.5, 0.20, 0.25)), uSpectrum);\n\n' +
    '  vec3 col = 0.99 * glow1 * gradient1 * uColor1;\n  col += 0.99 * glow2 * gradient2 * uColor2;\n  col *= uBrightness;\n\n' +
    '  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;\n' +
    '  if (uLightMode > 0.5) {\n    float energy = max(col.r, max(col.g, col.b));\n    vec3 hue = clamp(col / max(energy, 1e-4), 0.0, 1.0);\n' +
    '    vec3 average = (glow1 * uColor1 + glow2 * uColor2) / max(glow1 + glow2, 1e-4);\n    float top = max(average.r, max(average.g, average.b));\n' +
    '    float spread = top - min(average.r, min(average.g, average.b));\n    float core = smoothstep(0.55, 1.6, energy);\n    float depth = 1.25 + 0.45 * core;\n' +
    '    vec3 tint = mix(average * 0.82, pow(average / max(top, 1e-4), vec3(depth + 0.6)), smoothstep(0.04, 0.2, spread));\n' +
    '    float vivid = smoothstep(0.12, 0.55, 1.0 - min(hue.r, min(hue.g, hue.b))) * smoothstep(0.04, 0.2, spread);\n' +
    '    vec3 ink = mix(tint, pow(hue, vec3(depth)), vivid) * mix(0.93, 0.8, core);\n    float density = 0.88 * (1.0 - exp(-1.9 * pow(energy, 1.7)));\n' +
    '    density = clamp(density * uOpacity + grain, 0.0, 1.0);\n    fragColor = vec4(ink * density, density);\n  } else {\n' +
    '    float alpha = clamp(length(col), 0.0, 1.0);\n    vec3 color = clamp(col, 0.0, 1.0);\n' +
    '    fragColor = vec4(clamp(color * alpha + grain, 0.0, alpha) * uOpacity, alpha * uOpacity);\n  }\n}';

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function parseColor(value) {
    var text = String(value || '').trim();
    var hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
    if (hex) {
      var full = hex[1].length === 3 ? hex[1].replace(/./g, function (d) { return d + d; }) : hex[1];
      return [0, 2, 4].map(function (i) { return parseInt(full.slice(i, i + 2), 16) / 255; });
    }
    var rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
    if (rgb) return [rgb[1], rgb[2], rgb[3]].map(function (c) { return clamp(parseFloat(c) / 255, 0, 1); });
    return null;
  }
  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(shader)); gl.deleteShader(shader); return null; }
    return shader;
  }
  function link(gl) {
    var vertex = compile(gl, gl.VERTEX_SHADER, VERTEX), fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    var program = vertex && fragment ? gl.createProgram() : null;
    if (!vertex || !fragment || !program) { if (vertex) gl.deleteShader(vertex); if (fragment) gl.deleteShader(fragment); return null; }
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    gl.deleteShader(vertex); gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); gl.deleteProgram(program); return null; }
    var uniforms = {}, count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < count; i++) { var info = gl.getActiveUniform(program, i); if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name); }
    return { program: program, uniforms: uniforms };
  }
  function smoother(t) { var x = clamp(t, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); }

  // valeurs par défaut de React Bits ; on ne change que ce qui est passé
  function aurore(container, o) {
    o = o || {};
    var s = {
      speed: Math.max(0, o.speed != null ? o.speed : 0.6), scale: Math.max(0.01, o.scale != null ? o.scale : 1.5),
      brightness: Math.max(0, o.brightness != null ? o.brightness : 1.0),
      color1: parseColor(o.color1 || '#f7f7f7') || [0.969, 0.969, 0.969], color2: parseColor(o.color2 || '#e100ff') || [0.882, 0, 1],
      noiseFrequency: Math.max(0.01, o.noiseFrequency != null ? o.noiseFrequency : 2.5), noiseAmplitude: Math.max(0, o.noiseAmplitude != null ? o.noiseAmplitude : 1.0),
      bandHeight: o.bandHeight != null ? o.bandHeight : 0.5, bandSpread: Math.max(0, o.bandSpread != null ? o.bandSpread : 1.0),
      octaveDecay: Math.max(0, o.octaveDecay != null ? o.octaveDecay : 0.1), layerOffset: o.layerOffset != null ? o.layerOffset : 0,
      colorSpeed: o.colorSpeed != null ? o.colorSpeed : 1.0, spectrum: clamp(o.spectrum != null ? o.spectrum : 1, 0, 1),
      tilt: (clamp(o.tilt || 0, -90, 90) * Math.PI) / 180, mouse: o.enableMouseInteraction !== false,
      influence: Math.max(0, o.mouseInfluence != null ? o.mouseInfluence : 0.25), clickPulse: o.clickPulse !== false,
      intro: o.intro !== false, light: !!o.lightMode, opacity: clamp(o.opacity != null ? o.opacity : 1, 0, 1)
    };
    var canvas = document.createElement('canvas');
    canvas.className = 'aurore__canvas'; canvas.setAttribute('aria-hidden', 'true');
    container.classList.add('aurore'); container.appendChild(canvas);
    var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    var shader = gl ? link(gl) : null;
    if (!gl || !shader) { container.classList.add('aurore--sans'); return; }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) s.speed = 0; // règle Astelsia : mouvement réduit = aurore figée
    var vao = gl.createVertexArray();
    var size = { width: 1, height: 1 }, pointer = { x: 0.5, y: 0.5, inside: false }, mouse = { x: 0.5, y: 0.5, presence: 0 };
    var pulses = [], pulseData = new Float32Array(MAX_PULSES * 4);
    var flow = 0, hue = 0, opening = s.intro && !reduced ? 0 : 1, raf = 0, last = 0, visible = true;
    var pageVisible = document.visibilityState !== 'hidden', lost = false, resizePending = false;

    function applyResize() {
      var rect = container.getBoundingClientRect();
      var cssWidth = Math.max(1, rect.width), cssHeight = Math.max(1, rect.height);
      var ratio = clamp(0.35 + 0.04 * s.noiseFrequency * s.scale, 0.5, 1);
      var width = Math.max(1, Math.round(cssWidth * ratio)), height = Math.max(1, Math.round(cssHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      size.width = cssWidth; size.height = cssHeight;
    }
    function resize() { resizePending = true; wake(); }
    function frame(now) {
      raf = 0;
      if (resizePending) { resizePending = false; applyResize(); }
      if (lost) return;
      var dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      var pace = reduced ? 0.35 : 1;
      flow += dt * s.speed * pace; hue += dt * s.speed * s.colorSpeed * pace;
      if (opening < 1) opening = Math.min(1, opening + dt / 2);
      var tracking = s.mouse && pointer.inside, follow = 1 - Math.exp(-dt / 0.325);
      mouse.x += ((tracking ? pointer.x : 0.5) - mouse.x) * follow;
      mouse.y += ((tracking ? pointer.y : 0.5) - mouse.y) * follow;
      mouse.presence += ((tracking ? 1 : 0) - mouse.presence) * (1 - Math.exp(-dt / (tracking ? 0.45 : 0.8)));
      for (var i = pulses.length - 1; i >= 0; i--) { pulses[i].age += dt; if (pulses[i].age >= 2.6) pulses.splice(i, 1); }
      pulseData.fill(0);
      pulses.forEach(function (p, k) {
        pulseData[k * 4] = p.x; pulseData[k * 4 + 1] = p.y;
        pulseData[k * 4 + 2] = smoother(p.age / 0.18) * (1 - smoother((p.age - 0.18) / 2.42)); pulseData[k * 4 + 3] = p.age;
      });
      var eased = 1 - Math.pow(1 - opening, 3), aspect = size.width / size.height;
      var strength = Math.min(1, s.influence * 4) * mouse.presence;
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(shader.program); gl.bindVertexArray(vao);
      var u = shader.uniforms;
      gl.uniform2f(u.uResolution, canvas.width, canvas.height); gl.uniform1f(u.uFlow, flow); gl.uniform1f(u.uHue, hue);
      gl.uniform1f(u.uScale, s.scale); gl.uniform1f(u.uBrightness, s.brightness);
      gl.uniform3f(u.uColor1, s.color1[0], s.color1[1], s.color1[2]); gl.uniform3f(u.uColor2, s.color2[0], s.color2[1], s.color2[2]);
      gl.uniform1f(u.uNoiseFreq, s.noiseFrequency); gl.uniform1f(u.uNoiseAmp, s.noiseAmplitude); gl.uniform1f(u.uBandHeight, s.bandHeight);
      gl.uniform1f(u.uBandSpread, s.bandSpread); gl.uniform1f(u.uOctaveDecay, s.octaveDecay); gl.uniform1f(u.uLayerOffset, s.layerOffset);
      gl.uniform2f(u.uShift, (mouse.x - 0.5) * s.influence * (s.mouse ? 1 : 0), (mouse.y - 0.5) * s.influence * (s.mouse ? 1 : 0));
      gl.uniform4f(u.uCursor, mouse.x * aspect, mouse.y, strength, 0); gl.uniform4fv(u.uPulses, pulseData);
      gl.uniform1f(u.uSpectrum, s.spectrum); gl.uniform1f(u.uTilt, s.tilt);
      gl.uniform3f(u.uIntro, smoother(opening / 0.7), 1 + 3 * (1 - eased) * (1 - eased), 0.25 + 0.75 * eased);
      gl.uniform1f(u.uLightMode, s.light ? 1 : 0); gl.uniform1f(u.uOpacity, s.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      var settling = Math.abs(mouse.x - (tracking ? pointer.x : 0.5)) > 1e-4 || Math.abs(mouse.y - (tracking ? pointer.y : 0.5)) > 1e-4 ||
        Math.abs((tracking ? 1 : 0) - mouse.presence) > 1e-3 || pulses.length > 0;
      var busy = s.speed > 0 || opening < 1 || settling;
      if (busy && visible && pageVisible) raf = requestAnimationFrame(frame);
    }
    function wake() { if (raf || lost || !visible || !pageVisible) return; last = performance.now(); raf = requestAnimationFrame(frame); }
    function locate(e) {
      var r = container.getBoundingClientRect();
      return { x: (e.clientX - r.left) / Math.max(1, r.width), y: 1 - (e.clientY - r.top) / Math.max(1, r.height),
        inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
    }
    window.addEventListener('pointermove', function (e) { var p = locate(e); pointer.x = p.x; pointer.y = p.y; pointer.inside = p.inside; wake(); }, { passive: true });
    window.addEventListener('pointerdown', function (e) {
      var p = locate(e); if (!p.inside || !s.clickPulse || reduced) return;
      pulses.push({ x: p.x * (size.width / size.height), y: p.y, age: 0 }); if (pulses.length > MAX_PULSES) pulses.shift(); wake();
    }, { passive: true });
    function leave() { pointer.inside = false; wake(); }
    window.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') leave(); }, { passive: true });
    window.addEventListener('pointercancel', function (e) { if (e.pointerType !== 'mouse') leave(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; });
    new ResizeObserver(function () { resize(); wake(); }).observe(container);
    new IntersectionObserver(function (es) { visible = es.some(function (x) { return x.isIntersecting; }); wake(); }).observe(container);
    document.addEventListener('visibilitychange', function () { pageVisible = document.visibilityState !== 'hidden'; wake(); });
    resize(); wake();
  }

  function demarrer() {
    document.querySelectorAll('[data-aurore]').forEach(function (el) {
      var d = el.dataset, n = function (v) { return v != null && v !== '' ? parseFloat(v) : undefined; };
      aurore(el, { color1: d.couleur1, color2: d.couleur2, speed: n(d.vitesse), brightness: n(d.eclat), bandHeight: n(d.bande), scale: n(d.echelle), spectrum: n(d.spectre) });
    });
  }
  window.AstelsiaAurore = aurore;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
