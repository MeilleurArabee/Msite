#!/usr/bin/env python3
"""Plan du site pour Google (1/12) : toutes les pages publiques, avec la VRAIE date de dernière modification (git).
Usage, au moment d'une mise en ligne, dans la copie de main : python3 tools/sitemap.py  → réécrit sitemap.xml.
Volontairement absents (noindex) : aperçu, affiche, ancien accueil, CGV, mentions, démos."""
import os, subprocess

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = [("/", "index.html"), ("/questions/", "questions/index.html"), ("/maquette/", "maquette/index.html")] + [
    (f"/maquette/{d}/", f"maquette/{d}/index.html") for d in sorted(os.listdir(os.path.join(RACINE, "maquette")))
    if os.path.isfile(os.path.join(RACINE, "maquette", d, "index.html")) and d not in ("apercu", "affiche")]


def date(f):
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", f], cwd=RACINE, capture_output=True, text=True).stdout.strip()
    return d or None


lignes = ['<?xml version="1.0" encoding="UTF-8"?>',
          "<!-- Plan du site pour Google, généré par tools/sitemap.py (dates = dernière modification réelle). -->",
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for url, f in PAGES:
    if os.path.exists(os.path.join(RACINE, f)):
        d = date(f)
        lignes.append(f"  <url><loc>https://astelsia.fr{url}</loc>" + (f"<lastmod>{d}</lastmod>" if d else "") + "</url>")
lignes.append("</urlset>")
open(os.path.join(RACINE, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(lignes) + "\n")
print(len(PAGES), "pages →", "sitemap.xml")
