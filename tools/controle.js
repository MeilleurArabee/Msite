// Contrôle avant mise en ligne d'astelsia.fr (skill controle-site, 1/12) — durable dans le dépôt (avant : script temporaire).
// Usage, dans le dossier du site à publier :  node tools/controle.js   (sert le dossier en local, ouvre les pages en PC + iPhone 13)
// Vérifie : erreurs JavaScript, fichiers manquants, données Google (JSON-LD) valides, champs/boutons du haut de page non recouverts.
// Puis lance les contrôles Google du skill SEO (page_checks.py) sur les pages principales. Code de sortie 1 s'il y a un problème.
const { chromium, devices } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const path = require("path"), fs = require("fs");
const RACINE = process.cwd(), PORT = 8797;
// Sur la branche de travail, le nouvel accueil est dans /nouveau/ (il devient / à la mise en ligne)
const ACCUEIL = fs.existsSync("nouveau/index.html") ? "/nouveau/" : "/";
const PAGES = [ACCUEIL, "/questions/", "/maquette/", "/maquette/coiffeur/", "/maquette/restaurant/",
  "/maquette/apercu/?n=Chez+Lina&m=coiffure&s=rose", "/maquette/affiche/?n=Chez+Lina&m=coiffure"];
(async () => {
  const serveur = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: RACINE, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 1000));
  const b = await chromium.launch(); let n = 0;
  for (const u of PAGES) for (const [nom, opt] of [["PC", { viewport: { width: 1440, height: 900 } }], ["iPhone", devices["iPhone 13"]]]) {
    const c = await b.newContext(opt), p = await c.newPage();
    p.on("pageerror", (e) => { n++; console.log(`✗ ${u} ${nom} erreur JS : ${e.message}`); });
    p.on("response", (r) => { if (r.status() >= 400) { n++; console.log(`✗ ${u} ${nom} ${r.status()} ${r.url()}`); } });
    await p.goto(`http://localhost:${PORT}${u}`, { waitUntil: "networkidle" }); await p.waitForTimeout(400);
    const bad = await p.$$eval('script[type="application/ld+json"]', (s) => s.filter((x) => { try { JSON.parse(x.textContent); return false; } catch (e) { return true; } }).length);
    if (bad) { n++; console.log(`✗ ${u} données Google invalides (${bad})`); }
    const caches = await p.evaluate(() => [...document.querySelectorAll("h1, form input, form select, form button, .bouton, .btn")].filter((e) => {
      const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.top < 0 || r.bottom > innerHeight) return false;
      return [0.12, 0.5, 0.88].some((f) => { const t = document.elementFromPoint(r.left + r.width * f, r.top + r.height / 2); return t && t !== e && !e.contains(t) && !t.contains(e) && !(t.closest && t.closest(".tete, .flotte, .top")); });
    }).map((e) => (e.innerText || e.placeholder || e.tagName).trim().slice(0, 30)));
    if (caches.length) { n++; console.log(`✗ ${u} ${nom} recouvert : ${caches.join(", ")}`); }
    await c.close();
  }
  await b.close(); serveur.kill();
  const seo = path.join(__dirname, "..", ".claude", "skills", "seo", "scripts", "page_checks.py");
  if (fs.existsSync(seo)) for (const [f, url] of [[ACCUEIL === "/" ? "index.html" : "nouveau/index.html", "https://astelsia.fr/"], ["questions/index.html", "https://astelsia.fr/questions/"], ["maquette/index.html", "https://astelsia.fr/maquette/"]]) {
    if (!fs.existsSync(path.join(RACINE, f))) continue;
    try {
      const out = JSON.parse(execFileSync("python3", [seo, "--file", f, "--base-url", url, "--json"], { cwd: RACINE, stdio: ["ignore", "pipe", "ignore"] }).toString());
      // le noindex de /nouveau/ est voulu sur la branche : il saute à la mise en ligne
      const graves = out.findings.filter((x) => ["Critical", "High"].includes(x.severity) && !(x.id === "noindex" && f.startsWith("nouveau/")));
      graves.forEach((x) => { n++; console.log(`✗ Google ${url} : ${x.id} (${x.severity})`); });
    } catch (e) { console.log(`(contrôle Google non lancé pour ${f})`); }
  }
  console.log(`${PAGES.length * 2} pages contrôlées · ${n ? n + " problème(s)" : "aucun problème"}`);
  process.exit(n ? 1 : 0);
})();
