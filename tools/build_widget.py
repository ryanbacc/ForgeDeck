"""Questions du widget Android : valide widget/questions.yaml et écrit app/data/widget.json
widget/schemas.json et widget/graphes.json (dessins de l'appli, réduits par widget_figures.mjs, avec Node).

Le widget lit ce fichier sur la branche main. Une question fusionnée arrive donc sur le téléphone
sans republier le widget.

Usage : python tools/build.py && python tools/build_widget.py [--check]
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "widget" / "questions.yaml"
CARDS = ROOT / "app" / "data" / "cards.json"
OUT = ROOT / "app" / "data" / "widget.json"
SCHEMAS = ROOT / "widget" / "schemas.json"     # recopié dans widget.js : une version du widget à publier
GRAPHES = ROOT / "widget" / "graphes.json"     # lu par le widget sur la branche main
MAX_GRAPHES = 60_000                           # stockage du widget : 64 Ko

LIMITES = {"q": 64, "r": 38, "p": 155}   # au-delà, le texte ne tient pas dans le petit format
NB_FAUX = 2                              # mauvais choix par question
MAX_OCTETS = 40_000                      # l'état du widget est limité à 64 Ko, progression comprise


def valider(questions: list[dict], cartes: dict[str, dict]) -> list[str]:
    erreurs, vus = [], set()
    for n, e in enumerate(questions, 1):
        nom = e.get("id", f"entrée {n}")
        if set(e) - {"schema"} != {"id", "x", *LIMITES}:
            erreurs.append(f"{nom} : champs attendus id, q, r, x, p (schema facultatif)")
            continue
        if nom in vus:
            erreurs.append(f"{nom} : en double")
        vus.add(nom)
        if nom not in cartes:
            erreurs.append(f"{nom} : carte inconnue")
        faux = e["x"]
        if not isinstance(faux, list) or len(faux) != NB_FAUX:
            erreurs.append(f"{nom} : x attend {NB_FAUX} mauvais choix")
            continue
        choix = {str(t).strip().casefold() for t in (e["r"], *faux)}
        if len(choix) != NB_FAUX + 1:
            erreurs.append(f"{nom} : deux choix identiques")
        champs = [(c, e[c], LIMITES[c]) for c in LIMITES] + [("x", t, LIMITES["r"]) for t in faux]
        for champ, texte, limite in champs:
            if not isinstance(texte, str) or not texte.strip():
                erreurs.append(f"{nom} : {champ} vide")
            elif len(texte) > limite:
                erreurs.append(f"{nom} : {champ} fait {len(texte)} caractères, maximum {limite}")
            elif "$" in texte or "\\" in texte:
                erreurs.append(f"{nom} : {champ} contient du LaTeX")
    return erreurs


def alterner(questions: list[dict], cartes: dict[str, dict]) -> list[dict]:
    """Répartit chaque domaine sur tout le paquet : deux questions voisines changent de domaine."""
    rang: dict[str, int] = {}
    total: dict[str, int] = {}
    for e in questions:
        d = cartes[e["id"]]["domaine"]
        total[d] = total.get(d, 0) + 1
    cles = []
    for e in questions:
        d = cartes[e["id"]]["domaine"]
        rang[d] = rang.get(d, 0) + 1
        cles.append((rang[d] - 0.5) / total[d])
    return [e for _, e in sorted(zip(cles, questions), key=lambda x: x[0])]


def figures(questions: list[dict], cartes: dict[str, dict]) -> dict[str, str]:
    entree = [{"id": e["id"], "schema": e.get("schema") or cartes[e["id"]].get("schema"), "graphe": cartes[e["id"]].get("graphe")}
              for e in questions]
    r = subprocess.run(["node", str(ROOT / "tools" / "widget_figures.mjs")], input=json.dumps(entree),
                       capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise RuntimeError(r.stderr.strip()[-600:])
    compact = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    return {nom: compact(v).replace('],"', '],\n"').replace('},"', '},\n"') + "\n" for nom, v in json.loads(r.stdout).items()}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="valide sans écrire")
    args = ap.parse_args()

    cartes = {c["id"]: c for c in json.loads(CARDS.read_text(encoding="utf-8"))["cards"]}
    questions = yaml.safe_load(SOURCE.read_text(encoding="utf-8")) or []
    erreurs = valider(questions, cartes)
    if erreurs:
        print("\n".join("ERR " + e for e in erreurs))
        return 1

    ordre = alterner(questions, cartes)
    paquet = [[e["id"], cartes[e["id"]]["domaine"], e["q"], e["r"], e["p"]] for e in ordre]
    texte = json.dumps({"version": 1, "cards": paquet, "faux": [e["x"] for e in ordre]}, ensure_ascii=False, separators=(",", ":"))
    texte = texte.replace("],[", "],\n[") + "\n"
    if len(texte.encode()) > MAX_OCTETS:
        print(f"ERR widget.json dépasse {MAX_OCTETS} octets")
        return 1
    try:
        fig = figures(questions, cartes)
    except (OSError, RuntimeError) as err:
        print(f"ERR figures : {err}")
        return 1
    if len(fig["graphes"].encode()) > MAX_GRAPHES:
        print(f"ERR graphes.json dépasse {MAX_GRAPHES} octets")
        return 1
    if not args.check:
        OUT.write_text(texte, encoding="utf-8")
        SCHEMAS.write_text(fig["schemas"], encoding="utf-8")
        GRAPHES.write_text(fig["graphes"], encoding="utf-8")
    prevues = {e["id"] for e in questions}
    manquantes = [c["id"] for c in cartes.values() if "compréhension" in c.get("tags", []) and c["id"] not in prevues]
    if manquantes:
        print("À AJOUTER : cartes de compréhension sans question dans le widget : " + ", ".join(manquantes))
    print(f"{len(paquet)} questions valides, {len(texte.encode())} octets ; schémas : {len(fig["schemas"].encode())}, graphes : {len(fig["graphes"].encode())}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
