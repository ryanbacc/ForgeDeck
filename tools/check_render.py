"""ForgeDeck : contrôle du rendu des cartes sur des largeurs de téléphone.

Pour chaque carte (recto et verso) et chaque fiche de cours, à chaque largeur :
  - formule KaTeX cassée (texte rouge ou erreur) ;
  - élément qui déborde horizontalement (formule trop large, code trop long…) ;
  - légende de schéma ou de graphe coupée par le bord, ou deux légendes qui se chevauchent ;
  - erreur JavaScript.

Usage :
    python tools/check_render.py                     # toutes les cartes, 360 et 412 px
    python tools/check_render.py aco-db-001 cours-sdof
    python tools/check_render.py --largeurs 360 --captures captures/

Prérequis (une fois) :
    pip install playwright
    playwright install chromium

Lancer après tools/build.py (il lit app/data/cards.json).
Code de sortie : 0 si aucun problème, 1 sinon.
"""
from __future__ import annotations

import argparse
import functools
import http.server
import json
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "app"

# Formule cassée : erreur KaTeX en rouge, ou LaTeX resté en texte brut ($ ou \\commande hors formule rendue).
BROKEN = """() => {
  const out = [...document.querySelectorAll('.katex-error, [style*="cc0000"], [style*="CC0000"]')]
    .map(e => e.textContent.trim().slice(0, 60));
  const w = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.parentElement.closest('.katex, code, pre, textarea, .code')) continue;
    if (/\\$|\\\\[a-zA-Z]+/.test(n.textContent)) out.push('texte brut : ' + n.textContent.trim().slice(0, 60));
  }
  return out;
}"""
OVERFLOW = """() => [...document.querySelectorAll(
  '.formula, .statement, .question, .text, .choice, .code, .figure, .verdict, .unit, .numeric, .ref, .cours section')]
  .filter(e => e.scrollWidth > e.clientWidth + 2)
  .map(e => (e.className.split(' ')[0] || e.tagName.toLowerCase()) + ' +' + (e.scrollWidth - e.clientWidth) + ' px')"""

LEGENDES = """() => {
  const out = [];
  for (const s of document.querySelectorAll('.schema svg, svg.graphe')) {
    const v = s.viewBox.baseVal, t = [...s.querySelectorAll('text')].map(e => [e.textContent, e.getBBox()]);
    t.forEach(([a, p], i) => {
      if (p.x < 0 || p.y < 0 || p.x + p.width > v.width || p.y + p.height > v.height) out.push('coupée : ' + a);
      t.slice(i + 1).forEach(([b, q]) => {
        if (p.x < q.x + q.width && q.x < p.x + p.width && p.y + 3 < q.y + q.height && q.y + 3 < p.y + p.height) out.push(a + ' / ' + b);
      });
    });
  }
  return out;
}"""


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):   # pas de journal : la sortie reste courte
        pass


def serve() -> tuple[http.server.ThreadingHTTPServer, int]:
    handler = functools.partial(QuietHandler, directory=str(APP))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("ids", nargs="*", help="identifiants à contrôler (toutes les cartes par défaut)")
    p.add_argument("--largeurs", default="360,412", help="largeurs en px, séparées par des virgules")
    p.add_argument("--captures", type=Path, help="dossier où enregistrer une capture de chaque vue")
    a = p.parse_args()

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Playwright manque : pip install playwright, puis playwright install chromium")
        return 2

    data = json.loads((APP / "data" / "cards.json").read_text(encoding="utf-8"))
    cards = data["cards"]
    if a.ids:
        known = {c["id"] for c in cards}
        unknown = [i for i in a.ids if i not in known]
        if unknown:
            print(f"Identifiants inconnus : {', '.join(unknown)}")
            return 2
        cards = [c for c in cards if c["id"] in a.ids]
    views = []
    for c in cards:
        if c["type"] == "cours":
            views.append((c["id"], "fiche", f"#/cours/{c['id']}"))
        else:
            views += [(c["id"], "recto", f"#/carte/{c['id']}"), (c["id"], "verso", f"#/carte/{c['id']}/verso")]
    widths = [int(w) for w in a.largeurs.split(",")]
    if a.captures:
        a.captures.mkdir(parents=True, exist_ok=True)

    srv, port = serve()
    problems = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for w in widths:
                page = browser.new_page(viewport={"width": w, "height": 800}, device_scale_factor=2)
                errors = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.goto(f"http://127.0.0.1:{port}/index.html#/")
                page.wait_for_selector(".topbar, .end", timeout=15000)
                page.evaluate("document.fonts.ready")
                for cid, side, url in views:
                    errors.clear()
                    page.evaluate(f"location.hash = {json.dumps(url)}")
                    page.wait_for_timeout(120)
                    page.evaluate("document.fonts.ready")
                    page.evaluate("document.querySelectorAll('details').forEach(d => { d.open = true; })")
                    found = [f"formule cassée : {t}" for t in page.evaluate(BROKEN)]
                    found += [f"déborde : {o}" for o in page.evaluate(OVERFLOW)]
                    found += [f"légende : {t}" for t in page.evaluate(LEGENDES)]
                    found += [f"erreur JS : {e}" for e in errors]
                    if a.captures:
                        page.screenshot(path=str(a.captures / f"{cid}-{side}-{w}.png"), full_page=True)
                    for f in found:
                        problems.append((cid, side, w, f))
                page.close()
            browser.close()
    finally:
        srv.shutdown()

    n = len(views) * len(widths)
    if not problems:
        print(f"Rendu ok : {len(cards)} carte(s), {n} vue(s) contrôlée(s) à {a.largeurs} px.")
        return 0
    print(f"{len(problems)} problème(s) sur {n} vue(s) :")
    for cid, side, w, f in problems:
        print(f"  {cid:<28} {side:<6} {w} px   {f}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
