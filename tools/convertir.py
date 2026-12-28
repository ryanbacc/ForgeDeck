"""Convertit des cartes de calcul en questions de tête, à partir d'un lot en texte simple.

La carte garde son id, son chapitre, ses notions, sa référence, sa formule et son calcul :
l'ancien énoncé et l'ancienne explication passent dans la section repliée « ## Calcul »,
l'ancien script reste dans « ## Verification ». Le lot n'apporte que ce qui est nouveau.

Usage : python tools/convertir.py lot.txt

Format du lot (une ligne par champ, LaTeX permis) :
    ### aco-xxx-001
    t: mots-clés, séparés, par des virgules
    e: énoncé court                       q: question (sur sa propre ligne)
    * bonne réponse
    - mauvaise réponse | pourquoi c'est faux
    i: l'image (analogie, 1 ou 2 phrases)
    j: ce qui joue (si on double X, Y fait…)
    d: le mot à connaître, défini pour un lecteur qui découvre (optionnel)
    x: la même idée dans un autre domaine (optionnel, seulement si le lien est vrai)
    l: la limite de l'image ou de la règle (optionnel)
    f: formule (optionnel, sinon l'ancienne)     p: en pratique (optionnel, sinon l'ancien)
    c: calcul (optionnel, sinon l'ancien ; obligatoire pour une carte code)
    k: id de fiche (optionnel)            v: assertions Python séparées par « ; »
"""
from __future__ import annotations

import re
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402

ROOT = build.ROOT


def lire_lot(texte: str) -> list[dict]:
    out = []
    for ligne in texte.splitlines():
        if ligne.startswith("### "):
            out.append({"id": ligne[4:].strip(), "choix": []})
        elif ligne.startswith("* "):
            out[-1]["choix"].append((ligne[2:].strip(), None))
        elif ligne.startswith("- "):
            texte_choix, pourquoi = ligne[2:].split(" | ", 1)
            out[-1]["choix"].append((texte_choix.strip(), pourquoi.strip()))
        elif re.match(r"[a-z]: ", ligne):
            out[-1][ligne[0]] = ligne[3:].strip()
        elif ligne.strip():
            raise SystemExit(f"ligne non reconnue : {ligne}")
    return out


def yaml_texte(s: str) -> str:
    return "'" + s.replace("'", "''") + "'"


def convertir(n: dict) -> None:
    path = next((ROOT / "cards").glob(f"*/{n['id']}.md"))
    h, s, _ = build.parse(path)
    if h["type"] == "qcm" and "calcul" in s:
        raise SystemExit(f"{n['id']} : déjà convertie")
    bons = [c for c in n["choix"] if c[1] is None]
    faux = [c for c in n["choix"] if c[1] is not None]
    if len(bons) != 1 or not faux:
        raise SystemExit(f"{n['id']} : il faut une bonne réponse et des choix faux")
    place = zlib.crc32(n["id"].encode()) % len(n["choix"])      # place stable, variée d'une carte à l'autre
    choix = faux[:place] + bons + faux[place:]

    # Ancien calcul, avec les valeurs du premier jeu de données.
    pr = h.get("parametres")
    variante = build.run_verification(h, s)
    valeurs = {k: v[0] for k, v in pr.items()} if pr else {}
    if variante:
        valeurs.update(variante[0].get("affiche", {}))
    ancien = lambda k: build.substituer(s.get(k, ""), valeurs)
    calcul = n.get("c") or f"**Données.** {ancien('enonce')}\n\n{ancien('explication')}"
    script = []
    if "verification" in s and h["type"] in {"numerique", "ordre-grandeur"}:
        script += [f"{k} = {v[0]!r}" for k, v in (pr or {}).items()]
        script += [build.code_block(s["verification"], "Verification"),
                   f"assert abs(reponse - {float(h['reponse'])!r}) <= 0.02*abs(reponse)"]
    script += [x.strip() for x in n.get("v", "").split(";") if x.strip()]
    script.append(f"correct = {place}")

    tete = ["schema_version: 0", f"id: {h['id']}", "type: qcm", f"domaine: {h['domaine']}",
            f"sous_domaine: {h['sous_domaine']}", f"notions: {h['notions']}", "niveau: 1", "statut: brouillon"]
    if h.get("cle"):
        tete.append("cle: true")
    if n.get("k") or h.get("cours"):
        tete.append(f"cours: {n.get('k') or h['cours']}")
    tete.append(f"tags: [compréhension, {n['t']}]")
    w = h.get("widget_verso") or h.get("widget")                # au verso : la figure peut donner la réponse
    if w:
        tete.append(f"widget_verso: {w}")
        if h.get("widget_params") and not pr:
            tete.append(f"widget_params: {h['widget_params']}")
    tete.append("choix:")
    for t, pq in choix:
        tete += [f"  - texte: {yaml_texte(t)}", "    correct: true" if pq is None else f"    pourquoi: {yaml_texte(pq)}"]

    expl = (f"**Le mot.** {n['d']}\n\n" if n.get("d") else "") + f"**L'image.** {n['i']}\n\n**Ce qui joue.** {n['j']}"
    if n.get("l"):
        expl += f"\n\n**La limite.** {n['l']}"
    if n.get("x"):
        expl += f"\n\n**La même idée ailleurs.** {n['x']}"
    formule = f"$${n['f']}$$" if n.get("f") else ancien("formule")
    corps = [("Enonce", n["e"]), ("Question", n["q"]), ("Formule", formule), ("Explication", expl),
             ("Calcul", calcul), ("En pratique", n.get("p") or ancien("en pratique")),
             ("Reference", s.get("reference", "")), ("Verification", "```python\n" + "\n".join(script) + "\n```")]
    path.write_text("---\n" + "\n".join(tete) + "\n---\n\n"
                    + "\n\n".join(f"## {t}\n\n{x}" for t, x in corps if x) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    lot = lire_lot(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for carte in lot:
        convertir(carte)
    print(f"{len(lot)} carte(s) convertie(s). Lancer tools/build.py, puis tools/check_render.py.")
