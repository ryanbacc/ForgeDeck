"""Version PC : un seul fichier HTML, sans installation ni serveur.

Lit app/index.html et inclut dans la page : CSS, JS, polices (base64) et cards.json.
Résultat : dist/ForgeDeck.html. Double-clic pour l'ouvrir (Edge, Chrome, Firefox).
La progression reste dans le navigateur du PC (localStorage du fichier).

Usage : python tools/build.py && python tools/build_pc.py [--out chemin.html]
"""
from __future__ import annotations

import argparse
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "app"
DEFAULT_OUT = ROOT / "dist" / "ForgeDeck.html"
MIME = {".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf",
        ".svg": "image/svg+xml", ".png": "image/png"}


def data_uri(path: Path) -> str:
    mime = MIME.get(path.suffix, "application/octet-stream")
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


def inline_css(css_path: Path) -> str:
    """Remplace chaque url(...) relative par un data URI."""
    css = css_path.read_text(encoding="utf-8")

    def repl(m: re.Match) -> str:
        ref = m.group(2)
        if ref.startswith(("data:", "http:", "https:", "#")):
            return m.group(0)
        target = (css_path.parent / ref.split("?")[0].split("#")[0]).resolve()
        if not target.is_file():
            raise FileNotFoundError(f"{css_path.name} : {ref} introuvable")
        return f'url("{data_uri(target)}")'

    return re.sub(r"""url\(\s*(['"]?)([^'")]+)\1\s*\)""", repl, css)


def safe_script(text: str) -> str:
    # Empêche une fin de balise prématurée dans un <script> en ligne.
    return re.sub(r"</(script)", r"<\\/\1", text, flags=re.I)


def build(out: Path) -> int:
    html = (APP / "index.html").read_text(encoding="utf-8")
    cards = APP / "data" / "cards.json"
    if not cards.is_file():
        print("cards.json absent : lancer d'abord python tools/build.py", file=sys.stderr)
        return 1
    data = json.loads(cards.read_text(encoding="utf-8"))

    # PWA : inutile en fichier local.
    html = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n?', "", html)
    html = re.sub(r'<link rel="icon" href="([^"]+)"([^>]*)>',
                  lambda m: f'<link rel="icon" href="{data_uri(APP / m.group(1))}"{m.group(2)}>', html)
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
                  lambda m: f"<style>\n{inline_css(APP / m.group(1))}\n</style>", html)

    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    data_tag = f"<script>window.FORGEDECK_DATA = {payload};</script>\n"
    # Scripts en ligne, dans l'ordre d'origine. Sans « defer », on les place en fin de body.
    scripts = re.findall(r'<script defer src="([^"]+)"></script>\n?', html)
    html = re.sub(r'<script defer src="[^"]+"></script>\n?', "", html)
    body = data_tag + "".join(
        f"<script>\n{safe_script((APP / s).read_text(encoding='utf-8'))}\n</script>\n" for s in scripts)
    html = html.replace("</body>", body + "</body>")

    if re.search(r'(src|href)="(?!data:|#|https?:)[^"]+"', html):
        print("ATT : référence locale restante dans la page.", file=sys.stderr)

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    n = sum(1 for c in data["cards"] if c.get("type") != "cours")
    print(f"Écrit : {out} ({out.stat().st_size / 1e6:.1f} Mo, {n} cartes)")
    return 0


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--out", type=Path, default=DEFAULT_OUT, help="fichier de sortie")
    sys.exit(build(p.parse_args().out))
