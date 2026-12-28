"""Questions du widget Android : écrit app/data/widget.json à partir des cartes et de widget/questions.yaml.

Le widget montre une question. Un toucher ouvre la carte dans l'appli. Il lit ce fichier sur la branche
main : une question fusionnée arrive donc sur le téléphone sans republier le widget.

- Carte avec une ligne dans questions.yaml : la question courte.
- Autre carte active : énoncé et question, si le tout passe en texte simple et tient en MAX_LONG caractères.
- Écartées : cartes masquées, cartes de code, cartes de calcul (numerique, ordre-grandeur).

Usage : python tools/build.py && python tools/build_widget.py [--check]
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "widget" / "questions.yaml"
CARDS = ROOT / "app" / "data" / "cards.json"
OUT = ROOT / "app" / "data" / "widget.json"

MAX_COURT = 64         # question courte : tient dans le petit format
MAX_LONG = 200         # énoncé et question : tient dans le grand format
MAX_OCTETS = 45_000    # l'état du widget est limité à 64 Ko

SYMBOLES = {
    "alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "Delta": "Δ", "epsilon": "ε", "varepsilon": "ε", "zeta": "ζ",
    "eta": "η", "theta": "θ", "lambda": "λ", "mu": "µ", "nu": "ν", "xi": "ξ", "pi": "π", "rho": "ρ", "sigma": "σ",
    "tau": "τ", "phi": "φ", "varphi": "φ", "psi": "ψ", "omega": "ω", "Omega": "Ω", "times": "×", "cdot": "·",
    "approx": "≈", "simeq": "≃", "sim": "~", "pm": "±", "le": "≤", "leq": "≤", "ge": "≥", "geq": "≥", "ll": "≪",
    "gg": "≫", "neq": "≠", "to": "→", "infty": "∞", "partial": "∂", "nabla": "∇", "%": "%",
}
FONCTIONS = ("sin", "cos", "tan", "log", "ln", "exp", "max", "min")
SYMBOLES |= {f: f for f in FONCTIONS}
EXPOSANTS = dict(zip("0123456789+-n", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ"))
INDICES = dict(zip("0123456789", "₀₁₂₃₄₅₆₇₈₉"))


def formule(t: str) -> str | None:
    """LaTeX simple en Unicode ; None si une partie n'a pas d'écriture lisible en texte."""
    t = re.sub(r"\\(?:mathrm|text|mathbf|operatorname)\{([^{}]*)\}", r"\1", t)
    t = t.replace("{,}", ",").replace("''", "″").replace("'", "′").replace("{}", "")
    t = re.sub(r"\\[,; ]", " ", t)
    t = re.sub(r"\^\{?\\circ\}?", "°", t)
    t = re.sub(r"\\(%|[A-Za-z]+)", lambda m: (" " if m[1] in FONCTIONS else "") + SYMBOLES.get(m[1], m[0]), t)
    t = re.sub(r"(?<=[α-ωΑ-Ω]) (?=[A-Za-z])", "", t)

    def decale(table):
        def f(m):
            x = m[1] or m[2]
            return "".join(table[c] for c in x) if all(c in table for c in x) else m[0]
        return f

    t = re.sub(r"\^(?:\{([^{}]*)\}|(.))", decale(EXPOSANTS), t)
    t = re.sub(r"_(?:\{([^{}]*)\}|(.))", decale(INDICES), t)
    return None if re.search(r"[\\{}_^]", t) else t


def texte_simple(md: str) -> str | None:
    if "```" in md or "$$" in md or "\n|" in md:
        return None
    morceaux = []
    for i, m in enumerate(md.split("$")):
        m = formule(m) if i % 2 else m
        if m is None:
            return None
        morceaux.append(m)
    return re.sub(r"\s+", " ", re.sub(r"\*\*|`", "", "".join(morceaux))).strip()


def valider(courtes: dict[str, str], cartes: dict[str, dict]) -> list[str]:
    erreurs = []
    for cid, q in courtes.items():
        if cid not in cartes:
            erreurs.append(f"{cid} : carte inconnue")
        elif cartes[cid].get("masque"):
            erreurs.append(f"{cid} : carte masquée")
        if not isinstance(q, str) or not q.strip():
            erreurs.append(f"{cid} : question vide")
        elif len(q) > MAX_COURT:
            erreurs.append(f"{cid} : {len(q)} caractères, maximum {MAX_COURT}")
        elif "$" in q or "\\" in q:
            erreurs.append(f"{cid} : LaTeX interdit")
    return erreurs


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="valide sans écrire")
    args = ap.parse_args()

    cartes = {c["id"]: c for c in json.loads(CARDS.read_text(encoding="utf-8"))["cards"] if c["type"] != "cours"}
    courtes = yaml.safe_load(SOURCE.read_text(encoding="utf-8")) or {}
    erreurs = valider(courtes, cartes)
    if erreurs:
        print("\n".join("ERR " + e for e in erreurs))
        return 1

    paquet, absentes = [], []
    for c in cartes.values():
        if c.get("masque"):
            continue
        t = courtes.get(c["id"])
        if t is None and c["type"] == "qcm":
            t = texte_simple(f"{c.get('enonce') or ''} {c['question']}")
        if t is None or len(t) > MAX_LONG:
            absentes.append(c["id"])
        else:
            paquet.append([c["id"], c["domaine"], t])

    texte = json.dumps({"version": 3, "cards": paquet}, ensure_ascii=False, separators=(",", ":")).replace("],[", "],\n[") + "\n"
    if len(texte.encode()) > MAX_OCTETS:
        print(f"ERR widget.json dépasse {MAX_OCTETS} octets")
        return 1
    if not args.check:
        OUT.write_text(texte, encoding="utf-8")
    print(f"{len(paquet)} questions, dont {len(courtes)} courtes ; {len(texte.encode())} octets")
    print(f"{len(absentes)} cartes sans question dans le widget (code, calcul, énoncé trop long ou formule) : " + ", ".join(absentes))
    return 0


if __name__ == "__main__":
    sys.exit(main())
