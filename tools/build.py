"""ForgeDeck : valide les cartes et produit app/data/cards.json.

Usage :
    python tools/build.py            # valide, écrit cards.json et met à jour app/sw.js
    python tools/build.py --check    # valide seulement

À lancer avant chaque push, même si seul le code de l'appli a changé :
la version du service worker en dépend.

Dépendances : PyYAML (fourni avec Anaconda). Les scripts de vérification
des cartes peuvent utiliser numpy et scipy.

Code de sortie : 0 si toutes les cartes sont valides, 1 sinon.
"""
from __future__ import annotations

import argparse
import ast
import json
import math
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import yaml

from symboles import SymboleInconnu, charge_glossaire, formules, legende, sigles, symboles

ROOT = Path(__file__).resolve().parents[1]
CARDS_DIR = ROOT / "cards"
PROG_DIR = ROOT / "docs" / "programme"
REGISTRE = ROOT / "docs" / "registre.md"
OUT = ROOT / "app" / "data" / "cards.json"

SCHEMA_VERSION = 0
TYPES = {"qcm", "numerique", "ordre-grandeur", "code", "cours"}
STATUTS = {"brouillon", "relu"}
WIDGETS = {"piston", "masse-ressort", "rayonnement", "impedance", "transmissibilite",
           "onde-plane", "tuyau-modes", "hydrophone", "poutre-modes",
           "onde-spherique", "onde-stationnaire", "deux-sources", "doppler", "helmholtz", "dipole",
           "guide-coupure", "regimes", "bode-sdof", "deux-ddl", "battements", "absorbeur",
           "onde-flexion", "nyquist", "phaseur", "fourier-gibbs", "repliement", "fuite-spectrale",
           "convolution", "moyennage", "cavite-modes", "jeffcott"}
# Schémas de situation (app/js/schemas.js) : nombres de légendes possibles.
SCHEMAS = {"interface": {2, 3, 4}, "paroi": {3, 5}, "absorbant": {1, 2, 3}, "source": {2, 3}, "surface": {1, 2, 3},
           "conduit": {3}, "masse-ressort": {3, 5}, "mesure": {2, 3}, "plaque": {2, 3}, "ecoulement": {3},
           "coque": {2}, "rotor": {3, 4}, "signal": {2, 4}, "chaine": {3}, "poutre": {2, 3, 4}, "section": {2, 4},
           "mer": {2, 3}, "helice": {2, 3}}
# Légendes qui sont des mots-clés : position -> valeurs permises.
FORMES = {"sinus", "carre", "bruit", "bruit-fort", "amorti", "tronque", "battement", "echelon", "choc", "demi-sinus",
          "demi-sinus-court", "impulsion-tard", "spectre-raies", "spectre-blanc", "spectre-pic"}
PROFILS = {"plat", "chant", "demi", "plein", "i", "rond", "tube", "trou"}
MOTS_CLES = {"signal": {1: FORMES, 3: FORMES}, "section": {1: PROFILS, 3: PROFILS},
             "poutre": {1: {"encastre-libre", "appuye-appuye", "encastre-encastre", "libre-libre", "quatre-appuis"},
                        2: {"force", "repartie", "traction", "compression", "aucune"}}}
XP_PAR_NIVEAU = {1: 10, 2: 15, 3: 20}

COMMUNS = {"schema_version", "id", "type", "domaine", "sous_domaine", "niveau", "statut"}
OPTIONNELS = {"tags", "cours", "widget", "widget_verso", "widget_params", "notions", "cle", "parametres", "masque", "schema", "graphe", "symboles"}
PAR_TYPE = {
    "qcm": ({"choix"}, set()),
    "numerique": ({"reponse", "unite", "tolerance"}, set()),
    "ordre-grandeur": ({"reponse", "unite", "facteur"}, set()),
    "code": ({"mode", "langage"}, {"ligne_bug", "sortie"}),
    "cours": ({"titre"}, set()),
}
# Sections du corps. Les noms sont comparés sans accents ni majuscules.
SECTIONS_QUESTION = {"enonce", "question", "code", "formule", "explication",
                     "en pratique", "calcul", "reference", "verification", "tests"}
SECTIONS_OBLIGATOIRES = {"question", "explication"}

TIMEOUT_VERIF = 60  # secondes par script
RICHE_MAX = 0.10    # part maximale de cartes riches (avec figure animée ou simulation)
# Cache des vérifications réussies : une carte inchangée n'est pas revérifiée.
CACHE = Path(__file__).resolve().parent / ".verif-cache.json"


class CardError(Exception):
    pass


IDEES = CARDS_DIR / "idees.yaml"
IDEE_MAX = 200    # caractères : la réponse, l'idée et le graphe tiennent sur le premier écran
IMAGE = re.compile(r"^\*\*L'image\.\*\*", re.M)


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.strip().lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


# --------------------------------------------------------------------- parsing
def parse(path: Path) -> tuple[dict, dict[str, str], list[str]]:
    """Renvoie (en-tête YAML, sections, ordre des sections)."""
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        raise CardError("en-tête YAML absent (le fichier doit commencer par ---)")
    try:
        head = yaml.safe_load(m.group(1)) or {}
    except yaml.YAMLError as e:
        raise CardError(f"YAML invalide : {e}") from None
    if not isinstance(head, dict):
        raise CardError("l'en-tête YAML doit être un dictionnaire")

    sections: dict[str, str] = {}
    order: list[str] = []
    titles: dict[str, str] = {}
    current = None
    buf: list[str] = []
    in_fence = False
    for line in m.group(2).split("\n"):
        if line.startswith("```"):
            in_fence = not in_fence
        if not in_fence and line.startswith("## "):
            if current is not None:
                sections[current] = "\n".join(buf).strip()
            title = line[3:].strip()
            current = norm(title)
            if current in sections:
                raise CardError(f"section « {title} » en double")
            titles[current] = title
            order.append(current)
            buf = []
        elif current is not None:
            buf.append(line)
        elif line.strip():
            raise CardError("texte avant la première section ## ")
    if current is not None:
        sections[current] = "\n".join(buf).strip()
    head["_titres"] = titles
    return head, sections, order


def code_block(section: str, what: str) -> str:
    m = re.search(r"```[a-zA-Z]*\n(.*?)\n```", section, re.S)
    if not m:
        raise CardError(f"section {what} : bloc de code ``` absent")
    return m.group(1)


# ----------------------------------------------------------------- programmes
def load_programmes() -> dict:
    """Lit docs/programme/<domaine>.md : poids et chapitres (## slug — Titre)."""
    progs = {}
    for path in sorted(PROG_DIR.glob("*.md")):
        if path.name.lower() == "readme.md":
            continue
        text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
        m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
        if not m:
            sys.exit(f"Programme {path.name} : en-tête YAML absent.")
        head = yaml.safe_load(m.group(1)) or {}
        chapitres, notions, cur = {}, {}, None
        for line in m.group(2).split("\n"):
            h2 = re.match(r"^## ([a-z0-9]+(?:-[a-z0-9]+)*) — (.+?)\s*$", line)
            if h2:
                cur = h2.group(1)
                chapitres[cur], notions[cur] = h2.group(2), []
            elif cur and line.startswith("- "):
                notions[cur].append(line[2:].strip())
        if not chapitres:
            sys.exit(f"Programme {path.name} : aucun chapitre « ## slug — Titre ».")
        progs[head["domaine"]] = {"poids": float(head.get("poids", 0)), "chapitres": chapitres, "notions": notions}
    return progs


PROGRAMMES: dict = {}


def check_programme(h: dict) -> None:
    p = PROGRAMMES.get(h["domaine"])
    if p is None:
        raise CardError(f"domaine « {h['domaine']} » sans programme "
                        f"(docs/programme/{h['domaine']}.md). Connus : {', '.join(sorted(PROGRAMMES))}")
    if h["sous_domaine"] not in p["chapitres"]:
        raise CardError(f"sous_domaine « {h['sous_domaine']} » absent du programme {h['domaine']}. "
                        f"Chapitres : {', '.join(p['chapitres'])}")
    if "notions" in h:
        n = len(p["notions"][h["sous_domaine"]])
        ns = h["notions"]
        if not isinstance(ns, list) or not ns or not all(isinstance(i, int) and 1 <= i <= n for i in ns):
            raise CardError(f"notions : liste de numéros de 1 à {n} (puces du chapitre {h['sous_domaine']})")


def coverage(cards: list[dict], detail: bool) -> None:
    questions = [c for c in cards if c["type"] != "cours"]
    total = len(questions) or 1
    print("\nCouverture (cartes relues entre parenthèses) :")
    for dom, p in sorted(PROGRAMMES.items(), key=lambda kv: -kv[1]["poids"]):
        qs = [c for c in questions if c["domaine"] == dom]
        rel = sum(c["statut"] == "relu" for c in qs)
        fiches = sum(1 for c in cards if c["type"] == "cours" and c["domaine"] == dom)
        vides = [s for s in p["chapitres"] if not any(c["sous_domaine"] == s for c in qs)]
        print(f"  {dom:<16} {len(qs):>3} ({rel:>3})   part {100 * len(qs) / total:4.0f} % / visé {p['poids']:.0f} %"
              f"   fiches {fiches}   chapitres vides {len(vides)}/{len(p['chapitres'])}")
        if detail:
            for slug, titre in p["chapitres"].items():
                n = [c for c in qs if c["sous_domaine"] == slug]
                r = sum(c["statut"] == "relu" for c in n)
                print(f"      {slug:<24} {len(n):>3} ({r:>2})  {titre}")
                if n:
                    for i, txt in enumerate(p["notions"][slug], 1):
                        k = sum(i in c.get("notions", []) for c in n)
                        print(f"          {i}. {'·' if k else '○'} {k:>2}  {txt[:70]}")
    alln = sum(len(v) for p in PROGRAMMES.values() for v in p["notions"].values())
    cov = {(c["domaine"], c["sous_domaine"], i) for c in questions for i in c.get("notions", [])}
    sans = [c["id"] for c in questions if not c.get("notions")]
    print(f"\nNotions couvertes : {len(cov)} / {alln}   cartes sans notion : {len(sans)}"
          + (f" ({', '.join(sans[:6])}{'…' if len(sans) > 6 else ''})" if sans else ""))


def gist(text: str, n: int = 90) -> str:
    t = " ".join(str(text or "").split())
    return t if len(t) <= n else t[: n - 1] + "…"


def write_registre(cards: list[dict]) -> None:
    """docs/registre.md : notions du programme et cartes qui les couvrent. Lu avant chaque lot."""
    out = ["# Registre des cartes", "",
           "Fichier généré par `tools/build.py`. Ne pas modifier à la main.",
           "Avant un lot : lire la section du chapitre visé. Viser les notions « ○ », éviter de reposer une question existante.", ""]
    for dom, p in sorted(PROGRAMMES.items(), key=lambda kv: -kv[1]["poids"]):
        out.append(f"## {dom}")
        for slug, titre in p["chapitres"].items():
            cs = [c for c in cards if c["domaine"] == dom and c["sous_domaine"] == slug]
            fiches = [c["id"] for c in cs if c["type"] == "cours"]
            qs = [c for c in cs if c["type"] != "cours"]
            out += ["", f"### {dom} / {slug} — {titre}" + (f"  (fiche : {', '.join(fiches)})" if fiches else ""), ""]
            for i, txt in enumerate(p["notions"][slug], 1):
                ids = [c["id"] for c in qs if i in c.get("notions", [])]
                out.append(f"- {i}. {'·' if ids else '○'} {txt}" + (f" — {', '.join(ids)}" if ids else ""))
            for c in qs:
                tags = ", ".join(c.get("tags", [])[:4])
                out.append(f"  - `{c['id']}` {c['type']} n{c['niveau']} {c.get('notions', [])} : "
                           + (f"[{tags}] " if tags else "") + gist(c.get("question"), 70)
                           + (" — **masquée**" if c.get("masque") else ""))
        out.append("")
    REGISTRE.write_text("\n".join(out) + "\n", encoding="utf-8")


# ------------------------------------------------------------ graphe à réglette
def bessel_j1(x: float) -> float:
    return sum(math.cos(t - x * math.sin(t)) for t in (math.pi * (i + .5) / 64 for i in range(64))) / 64


FONCTIONS = {"sqrt": math.sqrt, "log10": math.log10, "log2": math.log2, "ln": math.log, "sin": math.sin, "cos": math.cos,
             "tan": math.tan, "asin": math.asin, "exp": math.exp, "abs": abs, "min": min, "max": max, "J1": bessel_j1}
OPERATEURS = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*", ast.Div: "/"}


def formule_js(n: ast.AST, noms: set[str]) -> str:
    """Traduit une formule Python en JavaScript. N'accepte que nombres, variables, opérations et fonctions connues."""
    if isinstance(n, ast.Constant) and type(n.value) in (int, float):
        return repr(n.value)
    if isinstance(n, ast.Name) and n.id in noms | {"pi"}:
        return n.id
    if isinstance(n, ast.UnaryOp) and isinstance(n.op, ast.USub):
        return f"(-{formule_js(n.operand, noms)})"
    if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Pow):
        return f"pow({formule_js(n.left, noms)},{formule_js(n.right, noms)})"
    if isinstance(n, ast.BinOp) and type(n.op) in OPERATEURS:
        return f"({formule_js(n.left, noms)}{OPERATEURS[type(n.op)]}{formule_js(n.right, noms)})"
    if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in FONCTIONS and not n.keywords:
        return f"{n.func.id}({','.join(formule_js(a, noms) for a in n.args)})"
    raise CardError(f"graphe : « {ast.unparse(n)} » n'est pas permis dans la formule")


def fonction_graphe(g: dict):
    """La formule du graphe en Python : f(x, p). Renvoie nan hors du domaine de définition."""
    code, nx, np_ = compile(g["y"], "<graphe>", "eval"), g["x"][0], g["p"][0] if "p" in g else None

    def f(x, p=None):
        try:
            v = eval(code, {"__builtins__": {}, "pi": math.pi, **FONCTIONS}, {nx: x, np_: p})
            return v if isinstance(v, (int, float)) else math.nan
        except (ValueError, ZeroDivisionError, OverflowError):
            return math.nan
    return f


def check_graphe(g: dict) -> dict:
    def nombre(v):
        return isinstance(v, (int, float)) and not isinstance(v, bool)

    if not isinstance(g, dict) or not {"y", "x", "axe"} <= g.keys() <= {"y", "x", "p", "axe", "en"}:
        raise CardError("graphe : champs y, x, axe, et au choix p et en")
    x, p, axe = g["x"], g.get("p"), g["axe"] if isinstance(g["axe"], list) else [g["axe"]]
    if not (isinstance(x, list) and len(x) in (4, 5) and nombre(x[1]) and nombre(x[2]) and x[1] < x[2] and x[4:] in ([], ["log"])):
        raise CardError("graphe x : [nom, min, max, légende] et au choix log")
    if p is not None and not (isinstance(p, list) and len(p) in (5, 6) and all(map(nombre, p[1:4]))
                              and p[1] <= p[3] <= p[2] and p[1] < p[2] and p[5:] in ([], ["log"], ["entier"])):
        raise CardError("graphe p : [nom, min, max, départ, légende] et au choix log ou entier, départ entre min et max")
    bornes = [v for v in axe[1:] if v != "log"]
    if not isinstance(axe[0], str) or len(bornes) not in (0, 2) or not all(map(nombre, bornes)):
        raise CardError("graphe axe : légende, ou [légende, min, max, log] (bornes et log au choix)")
    if ("log" in x[4:] and x[1] <= 0) or (p and "log" in p[5:] and p[1] <= 0):
        raise CardError("graphe : une échelle log demande un minimum positif")
    if ("en" in g and not (nombre(g["en"]) and x[1] <= g["en"] <= x[2])) or (p is None and "en" not in g):
        raise CardError("graphe en : valeur de x repérée par un point, entre min et max (obligatoire sans p)")
    noms = {x[0]} | ({p[0]} if p else set())
    if noms & (FONCTIONS.keys() | {"pi"}) or not all(re.fullmatch(r"[A-Za-z]\w*", n) for n in noms) or (p and p[0] == x[0]):
        raise CardError("graphe : nom de variable invalide")
    try:
        js = formule_js(ast.parse(str(g["y"]), mode="eval").body, noms)
    except SyntaxError:
        raise CardError(f"graphe : formule illisible « {g['y']} »") from None
    f = fonction_graphe(g)
    xs = [x[1] * (x[2] / x[1]) ** (i / 100) if "log" in x[4:] else x[1] + (x[2] - x[1]) * i / 100 for i in range(101)]
    for v in ([p[1], p[3], p[2]] if p else [None]):
        ys = [y for y in (f(a, v) for a in xs) if math.isfinite(y) and ("log" not in axe[1:] or y > 0)]
        if not ys or max(ys) == min(ys) and v == (p[3] if p else None):
            raise CardError(f"graphe : courbe vide ou plate{f' pour {p[0]} = {v}' if p else ''}")
    if p and all(f(a, p[1]) == f(a, p[2]) for a in xs if math.isfinite(f(a, p[1]))):
        raise CardError(f"graphe : la réglette {p[0]} ne change rien")
    return {**g, "axe": axe, "js": js}


# ---------------------------------------------------------------- validations
def check_fields(h: dict) -> None:
    missing = COMMUNS - h.keys()
    if missing:
        raise CardError(f"champs manquants : {', '.join(sorted(missing))}")
    if h["schema_version"] != SCHEMA_VERSION:
        raise CardError(f"schema_version {h['schema_version']} inconnu (attendu {SCHEMA_VERSION})")
    if h["type"] not in TYPES:
        raise CardError(f"type « {h['type']} » inconnu ({', '.join(sorted(TYPES))})")
    if h["statut"] not in STATUTS:
        raise CardError(f"statut « {h['statut']} » inconnu ({', '.join(sorted(STATUTS))})")
    if h["niveau"] not in XP_PAR_NIVEAU:
        raise CardError("niveau doit valoir 1, 2 ou 3")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", str(h["id"])):
        raise CardError("id : minuscules, chiffres et tirets seulement")

    req, opt = PAR_TYPE[h["type"]]
    missing = req - h.keys()
    if missing:
        raise CardError(f"champs manquants pour le type {h['type']} : {', '.join(sorted(missing))}")
    unknown = h.keys() - COMMUNS - OPTIONNELS - req - opt - {"_titres"}
    if unknown:
        raise CardError(f"champs inconnus : {', '.join(sorted(unknown))}")
    if "parametres" in h:
        pr = h["parametres"]
        if h["type"] not in {"numerique", "ordre-grandeur"}:
            raise CardError("parametres : réservé aux cartes numerique et ordre-grandeur")
        if not isinstance(pr, dict) or not pr:
            raise CardError("parametres : dictionnaire nom -> liste de valeurs")
        tailles = set()
        for k, v in pr.items():
            if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", str(k)):
                raise CardError(f"parametres : nom « {k} » invalide (identifiant Python)")
            if not isinstance(v, list) or not all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in v):
                raise CardError(f"parametres : {k} doit être une liste de nombres")
            tailles.add(len(v))
        if len(tailles) != 1 or tailles.pop() < 2:
            raise CardError("parametres : toutes les listes doivent avoir la même longueur (au moins 2)")

    if "masque" in h and not isinstance(h["masque"], bool):
        raise CardError("masque : true ou false")
    if "cle" in h and not isinstance(h["cle"], bool):
        raise CardError("cle : true ou false")

    for w in ("widget", "widget_verso"):
        if w in h and h[w] not in WIDGETS:
            raise CardError(f"{w} « {h[w]} » inconnu ({', '.join(sorted(WIDGETS))})")

    if "schema" in h:
        sc = h["schema"]
        if not isinstance(sc, list) or not sc or not all(isinstance(x, str) for x in sc):
            raise CardError("schema : liste de textes, par exemple [interface, air, eau, 45°]")
        if sc[0] not in SCHEMAS:
            raise CardError(f"schema « {sc[0]} » inconnu ({', '.join(sorted(SCHEMAS))})")
        if len(sc) - 1 not in SCHEMAS[sc[0]]:
            attendu = " ou ".join(map(str, sorted(SCHEMAS[sc[0]])))
            raise CardError(f"schema {sc[0]} : {len(sc) - 1} légende(s), {attendu} attendue(s)")
        for i, mots in MOTS_CLES.get(sc[0], {}).items():
            if i < len(sc) and sc[i] not in mots:
                raise CardError(f"schema {sc[0]} : « {sc[i]} » inconnu ({', '.join(sorted(mots))})")
        if any("$" in x for x in sc):
            raise CardError("schema : légendes en texte simple, sans formule")
        if h["type"] == "cours" or "widget" in h:
            raise CardError("schema : une question sans widget au recto (une seule figure par face)")

    if "graphe" in h:
        if h["type"] == "cours" or "widget_verso" in h:
            raise CardError("graphe : une question sans widget_verso (une seule figure par face)")
        h["graphe"] = check_graphe(h["graphe"])

    t = h["type"]
    if t == "qcm":
        ch = h["choix"]
        if not isinstance(ch, list) or not 2 <= len(ch) <= 6:
            raise CardError("choix : liste de 2 à 6 éléments")
        for i, c in enumerate(ch):
            if not isinstance(c, dict) or "texte" not in c:
                raise CardError(f"choix {i + 1} : champ texte manquant")
            extra = c.keys() - {"texte", "detail", "correct", "pourquoi"}
            if extra:
                raise CardError(f"choix {i + 1} : champs inconnus {sorted(extra)}")
        if sum(bool(c.get("correct")) for c in ch) != 1:
            raise CardError("choix : il faut exactement une bonne réponse (correct: true)")
    elif t == "numerique":
        if not isinstance(h["reponse"], (int, float)):
            raise CardError("reponse doit être un nombre")
        if not re.fullmatch(r"\d+(\.\d+)?%", str(h["tolerance"])):
            raise CardError("tolerance : format attendu « 2% »")
    elif t == "ordre-grandeur":
        if not isinstance(h["reponse"], (int, float)) or h["reponse"] <= 0:
            raise CardError("reponse doit être un nombre positif")
        if not isinstance(h["facteur"], (int, float)) or h["facteur"] <= 1:
            raise CardError("facteur doit être un nombre > 1")
    elif t == "code":
        if h["mode"] == "bug":
            if not isinstance(h.get("ligne_bug"), int):
                raise CardError("mode bug : ligne_bug (entier) obligatoire")
        elif h["mode"] == "sortie":
            if "sortie" not in h:
                raise CardError("mode sortie : champ sortie obligatoire")
        else:
            raise CardError("mode doit valoir bug ou sortie")
        if h["langage"] != "python":
            raise CardError("seul le langage python est géré pour l'instant")


def legendes(h: dict, s: dict[str, str], order: list[str], gloss: dict) -> dict:
    """Définition des symboles de chaque formule, par zone de la carte (décision D24)."""
    choix = h.get("symboles") or {}
    if not isinstance(choix, dict):
        raise CardError("symboles : dictionnaire symbole -> sens, par exemple {k: raideur}")
    if h.get("masque"):
        return {}
    if h["type"] == "cours":
        zones = {k: s[k] for k in order}
    else:
        zones = {"formule": s.get("formule", ""), "explication": s["explication"],
                 "calcul": s.get("calcul", ""), "pratique": s.get("en pratique", "")}
    vus: set[str] = set()
    try:
        if h["type"] == "cours":
            out = {z: legende(t, gloss, choix, vus) for z, t in zones.items()}
        else:                    # verso : zones repliées (D26), donc chacune définit tous ses symboles
            out = {}
            for z, t in zones.items():
                vus_zone: set[str] = set()
                out[z] = legende(t, gloss, choix, vus_zone)
                vus |= vus_zone
        if h["type"] != "cours":                    # recto : seulement s'il pose une vraie formule
            recto = [f"{s.get('enonce', '')}\n\n{s['question']}"] + [str(c["texte"]) for c in h.get("choix", [])]
            noms = sigles(gloss)
            fs = [f for t in recto for f in formules(t) if len(symboles(f, noms)) > 1]
            vus_recto: set[str] = set()
            out["recto"] = legende("\n\n".join(f"$${f}$$" for f in fs), gloss, choix, vus_recto)
            vus |= vus_recto
            legende("\n\n".join(recto), gloss, choix, vus)   # contrôle aussi les symboles isolés
    except SymboleInconnu as e:
        raise CardError(str(e)) from None
    inutiles = [k for k in choix if k not in vus]
    if inutiles:
        raise CardError(f"symboles : {', '.join(inutiles)} absent(s) des formules de la carte")
    for z, lignes in out.items():
        for _, texte in lignes:
            check_latex(f"légende ({z})", texte)
    return {z: v for z, v in out.items() if v}


def check_sections(h: dict, s: dict[str, str]) -> None:
    if h["type"] == "cours":
        if not s:
            raise CardError("une carte de cours doit avoir au moins une section")
        return
    unknown = s.keys() - SECTIONS_QUESTION
    if unknown:
        raise CardError(f"sections inconnues : {', '.join(h['_titres'][u] for u in unknown)}")
    missing = SECTIONS_OBLIGATOIRES - s.keys()
    if missing:
        raise CardError(f"sections manquantes : {', '.join(sorted(missing))}")
    if h["type"] == "code":
        if "code" not in s:
            raise CardError("type code : section ## Code obligatoire")
        if h["mode"] == "bug":
            n = len(code_block(s["code"], "Code").split("\n"))
            if not 1 <= h["ligne_bug"] <= n:
                raise CardError(f"ligne_bug = {h['ligne_bug']} hors du code ({n} lignes)")
    elif h["type"] in {"numerique", "ordre-grandeur"} and "verification" not in s:
        raise CardError("une carte de calcul doit avoir une section ## Verification")


TEXT_RE = re.compile(r"\\(?:text|mathrm|textrm|textit|textbf)\{([^{}]*)\}")


def check_latex(label: str, text: str) -> None:
    """Contrôles légers. Le rendu complet est vérifié par le navigateur."""
    # Retire les blocs de code et le code en ligne.
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"`[^`]*`", "", text)
    if len(re.findall(r"(?<!\\)\$", text)) % 2:
        raise CardError(f"{label} : nombre impair de $ (formule non fermée)")
    for content in TEXT_RE.findall(text):
        for ch in content:
            if ord(ch) > 127 and not unicodedata.category(ch).startswith("L"):
                raise CardError(
                    f"{label} : caractère « {ch} » interdit dans \\text{{{content}}}. "
                    r"Utilise \cdot, \times, \mu ou ^\circ hors du texte."
                )
    maths = re.findall(r"\$\$(.+?)\$\$", text, re.S)
    rest = re.sub(r"\$\$.+?\$\$", "", text, flags=re.S)
    maths += re.findall(r"(?<!\\)\$(.+?)(?<!\\)\$", rest, re.S)
    for f in maths:
        if re.search(r"\\[,;:! ]\s*[\^_]", f) or re.search(r"(^|[{(\s])[\^_]", f):
            raise CardError(f"{label} : exposant ou indice sans base dans « {f.strip()[:40]} ». "
                            r"Écrire par exemple 20\,{}^\circ\mathrm{C}.")
        f_sans_texte = TEXT_RE.sub("", f)
        bad = [ch for ch in f_sans_texte if ch in "·×µ°±≈≤≥→"]
        if bad:
            raise CardError(f"{label} : caractère « {bad[0]} » dans une formule. "
                            r"Utilise \cdot, \times, \mu, ^\circ, \pm, \approx, \le, \ge, \to.")


# ------------------------------------------------------------- vérifications
RUNNER = r"""
import json, sys
ns = {}
exec(compile(sys.stdin.read(), "<verification>", "exec"), ns)
out = {k: ns[k] for k in ("reponse", "correct") if k in ns}
for k, v in out.items():
    try:
        out[k] = float(v) if k == "reponse" else int(v)
    except Exception:
        out[k] = repr(v)
aff = ns.get("affiche")
if isinstance(aff, dict):
    out["affiche"] = {str(k): (v if isinstance(v, str) else float(v)) for k, v in aff.items()}
print("__FORGEDECK__" + json.dumps(out))
"""


def run_python(code: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, "-I", "-c", RUNNER], input=code, text=True,
        capture_output=True, timeout=TIMEOUT_VERIF,
    )


def run_verification(h: dict, s: dict[str, str]) -> None:
    t = h["type"]
    if t == "code" and h["mode"] == "sortie":
        code = code_block(s["code"], "Code")
        r = subprocess.run([sys.executable, "-I", "-c", code], text=True,
                           capture_output=True, timeout=TIMEOUT_VERIF)
        if r.returncode:
            raise CardError(f"le code de la carte plante :\n{r.stderr.strip()}")
        if r.stdout.strip() != str(h["sortie"]).strip():
            raise CardError(f"sortie annoncée {h['sortie']!r}, sortie réelle {r.stdout.strip()!r}")

    if "verification" not in s:
        return None
    code = code_block(s["verification"], "Verification")
    pr = h.get("parametres")
    variantes = []
    for i in range(len(next(iter(pr.values()))) if pr else 1):
        entete = "".join(f"{k} = {v[i]!r}\n" for k, v in pr.items()) if pr else ""
        r = run_python(entete + code)
        if r.returncode:
            jeu = f" (jeu {i + 1})" if pr else ""
            raise CardError(f"le script de vérification échoue{jeu} :\n{r.stderr.strip()}")
        m = re.search(r"__FORGEDECK__(.*)", r.stdout)
        variantes.append(json.loads(m.group(1)) if m else {})
    res = variantes[0]
    if pr:
        for i, v in enumerate(variantes):
            rv = v.get("reponse")
            if not isinstance(rv, float) or not math.isfinite(rv) or (t == "ordre-grandeur" and rv <= 0):
                raise CardError(f"jeu {i + 1} : reponse absente ou invalide ({rv!r})")

    if t == "numerique":
        if "reponse" not in res:
            raise CardError("le script de vérification doit définir la variable reponse")
        tol = float(str(h["tolerance"]).rstrip("%")) / 100
        calc, ann = res["reponse"], float(h["reponse"])
        # La réponse annoncée doit être bien plus précise que la tolérance du joueur.
        if abs(ann - calc) > 0.1 * tol * abs(calc):
            raise CardError(f"reponse annoncée {ann:g}, calculée {calc:.6g}")
    elif t == "ordre-grandeur":
        if "reponse" not in res:
            raise CardError("le script de vérification doit définir la variable reponse")
        calc, ann = res["reponse"], float(h["reponse"])
        if abs(ann - calc) > 0.02 * abs(calc):
            raise CardError(f"reponse annoncée {ann:g}, calculée {calc:.6g}")
    elif t == "qcm" and "correct" in res:
        idx = next(i for i, c in enumerate(h["choix"]) if c.get("correct"))
        if res["correct"] != idx:
            raise CardError(f"le script désigne le choix {res['correct'] + 1}, la carte le choix {idx + 1}")
    return variantes if pr else None


# ------------------------------------------------------------- jeux de données
REPERE = re.compile(r"\[\[([A-Za-z_][A-Za-z0-9_]*)\]\]")
CHAMPS_VARIABLES = (("enonce", "enonce"), ("question", "question"), ("formule", "formule"),
                    ("explication", "explication"), ("en pratique", "pratique"))


def fmt_nombre(v, maths: bool) -> str:
    """Nombre au format français. Dans une formule : virgule {,} et puissances de 10."""
    if isinstance(v, str):
        txt = v
    elif float(v).is_integer() and abs(v) < 1e6:
        txt = str(int(v))
    else:
        txt = f"{float(v):.4g}"
    m = re.fullmatch(r"(-?[\d.]+)e([+-]?\d+)", txt)
    if m:
        a, b = m.group(1).replace(".", "{,}"), int(m.group(2))
        expo = a + "{\\cdot}10^{" + str(b) + "}"
        return expo if maths else f"${expo}$"
    if txt.startswith("-") and not maths:
        txt = "−" + txt[1:]
    return txt.replace(".", "{,}" if maths else ",")


def substituer(texte: str, valeurs: dict) -> str:
    def dans(seg: str, maths: bool) -> str:
        def r(m):
            if m.group(1) not in valeurs:
                raise CardError(f"repère [[{m.group(1)}]] inconnu (ni paramètre, ni clé de affiche)")
            return fmt_nombre(valeurs[m.group(1)], maths)
        return REPERE.sub(r, seg)
    morceaux = re.split(r"(\$\$.+?\$\$|(?<!\\)\$.+?(?<!\\)\$)", texte, flags=re.S)
    return "".join(dans(m, m.startswith("$")) for m in morceaux)


def jeux(h: dict, s: dict[str, str], variantes: list[dict]) -> list[dict]:
    """Un dictionnaire par jeu de données : champs avec repères remplacés, et réponse."""
    pr = h["parametres"]
    champs = [(k, n) for k, n in CHAMPS_VARIABLES if k in s and REPERE.search(s[k])]
    if not champs:
        raise CardError("parametres sans aucun repère [[nom]] dans le texte")
    out = []
    for i, v in enumerate(variantes):
        valeurs = {k: lst[i] for k, lst in pr.items()}
        valeurs.update(v.get("affiche", {}))
        jeu = {"reponse": float(f"{v['reponse']:.5g}")}
        for k, n in champs:
            jeu[n] = substituer(s[k], valeurs)
            check_latex(f"section {h['_titres'][k]} (jeu {i + 1})", jeu[n])
        wp = h.get("widget_params")
        if isinstance(wp, dict) and any(isinstance(x, str) and REPERE.fullmatch(x) for x in wp.values()):
            jeu["widget_params"] = {}
            for k, x in wp.items():
                m = REPERE.fullmatch(x) if isinstance(x, str) else None
                if m and m.group(1) not in valeurs:
                    raise CardError(f"widget_params : repère [[{m.group(1)}]] inconnu")
                jeu["widget_params"][k] = float(valeurs[m.group(1)]) if m else x
        out.append(jeu)
    return out


# ------------------------------------------------------------------- export
def ajoute_idees(cards: list[dict]) -> list[str]:
    """Tête du verso (décision D26) : « idee », « image » et « voir », lus dans cards/idees.yaml. Renvoie les erreurs."""
    par_id = {c["id"]: c for c in cards if c["type"] != "cours"}
    erreurs = []
    for cid, t in (yaml.safe_load(IDEES.read_text(encoding="utf-8")) or {}).items():
        c = par_id.get(cid)
        if c is None:
            erreurs.append(f"{cid} : carte inconnue")
            continue
        if not isinstance(t, dict) or "idee" not in t or set(t) - {"idee", "image", "voir"}:
            erreurs.append(f"{cid} : champ idee, et au choix image et voir")
            continue
        for k, v in t.items():
            if not isinstance(v, str) or not v.strip() or "$" in v:
                erreurs.append(f"{cid} : {k} est un texte simple, sans formule")
            elif len(v) > IDEE_MAX:
                erreurs.append(f"{cid} : {k} trop long ({len(v)} caractères, {IDEE_MAX} au plus)")
        if "voir" in t and not (c.get("graphe") or c.get("widget_verso")):
            erreurs.append(f"{cid} : voir demande une figure au verso")
        if "image" not in t and not IMAGE.search(c["explication"]):
            erreurs.append(f"{cid} : pas d'image, ni ici ni dans l'explication")
        c.update(t)
    return erreurs


def card_hash(path: Path) -> str:
    """Empreinte du contenu : une relecture ne vaut que pour cette version de la carte.

    Les lignes « statut: », « notions: » et « symboles: » sont exclues : ce ne sont pas des changements de contenu.
    """
    import hashlib
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    text = re.sub(r"^statut:.*$", "", text, count=1, flags=re.M)
    text = re.sub(r"^(?:notions|symboles):.*\n", "", text, flags=re.M)   # métadonnées, pas de contenu
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:10]


def export(h: dict, s: dict[str, str], order: list[str], path: Path, variantes=None, leg=None) -> dict:
    out = {k: v for k, v in h.items() if not k.startswith("_") and k != "symboles"}
    leg = leg or {}
    out["xp"] = XP_PAR_NIVEAU[h["niveau"]]
    out["fichier"] = path.relative_to(ROOT).as_posix()
    out["hash"] = card_hash(path)
    out["chapitre"] = PROGRAMMES[h["domaine"]]["chapitres"][h["sous_domaine"]]
    if h["type"] == "cours":
        out["sections"] = [{"titre": h["_titres"][k], "texte": s[k], **({"legende": leg[k]} if k in leg else {})} for k in order]
        return out
    if leg:
        out["legendes"] = leg
    for key, name in (("enonce", "enonce"), ("question", "question"), ("formule", "formule"),
                      ("explication", "explication"), ("en pratique", "pratique"),
                      ("calcul", "calcul"), ("reference", "reference")):
        if key in s:
            out[name] = s[key]
    if "code" in s:
        out["code"] = code_block(s["code"], "Code")
    if h["type"] == "numerique":
        out["tolerance"] = float(str(h["tolerance"]).rstrip("%")) / 100
    if variantes:
        out.pop("parametres", None)
        out["variantes"] = variantes
        out.update(variantes[0])
    return out


APP = ROOT / "app"
SW = APP / "sw.js"
# Fichiers jamais mis en cache hors ligne.
SW_EXCLUDE = {"sw.js"}
SW_EXCLUDE_SUFFIX = {".txt", ".md", ".map"}


def update_service_worker() -> str:
    """Réécrit la liste des fichiers et la version dans app/sw.js.

    La version est un hachage du contenu de tous les fichiers listés : elle change
    dès qu'un fichier change, et le téléphone télécharge alors la nouvelle version.
    """
    import hashlib

    files = sorted(
        p for p in APP.rglob("*")
        if p.is_file() and p.name not in SW_EXCLUDE and p.suffix not in SW_EXCLUDE_SUFFIX
        and not p.name.startswith(".") and "LICENSE" not in p.name
    )
    h = hashlib.sha256()
    for p in files:
        h.update(p.relative_to(APP).as_posix().encode())
        h.update(p.read_bytes())
    version = h.hexdigest()[:12]
    paths = ["./"] + [p.relative_to(APP).as_posix() for p in files]
    block = ("// <build>\n"
             f'const VERSION = "{version}";\n'
             "const PRECACHE = [\n" + ",\n".join(f'  "{u}"' for u in paths) + "\n];\n"
             "// </build>")
    text = SW.read_text(encoding="utf-8")
    new = re.sub(r"// <build>.*?// </build>", lambda _: block, text, flags=re.S)
    if new != text:
        SW.write_text(new, encoding="utf-8")
    return f"{version} ({len(paths)} fichiers)"


def load_cache() -> dict:
    try:
        return json.loads(CACHE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def build(check_only: bool, detail: bool = False, no_cache: bool = False) -> int:
    PROGRAMMES.update(load_programmes())
    cache = {} if no_cache else load_cache()
    gloss = charge_glossaire()
    new_cache, cached = {}, 0
    files = sorted(CARDS_DIR.rglob("*.md"))
    cards, errors, ids = [], [], {}
    for path in files:
        rel = path.relative_to(ROOT).as_posix()
        try:
            h, s, order = parse(path)
            check_fields(h)
            check_programme(h)
            if path.stem != h["id"]:
                raise CardError(f"le nom du fichier doit être {h['id']}.md")
            if h["id"] in ids:
                raise CardError(f"id déjà utilisé par {ids[h['id']]}")
            ids[h["id"]] = rel
            check_sections(h, s)
            for k, v in s.items():
                check_latex(f"section {h['_titres'][k]}", v)
            for i, c in enumerate(h.get("choix", [])):
                for f in ("texte", "detail", "pourquoi"):
                    if f in c:
                        check_latex(f"choix {i + 1}", str(c[f]))
            leg = legendes(h, s, order, gloss)
            key = f"{h['id']}:{card_hash(path)}:{sys.version_info[:2]}"
            vdata = None
            if cache.get(key):
                cached += 1
                vdata = cache[key] if isinstance(cache[key], list) else None
            if not cache.get(key) or ("parametres" in h and vdata is None):
                vdata = run_verification(h, s)
            new_cache[key] = vdata or True
            jx = jeux(h, s, vdata) if "parametres" in h else None
            cards.append(export(h, s, order, path, jx, leg))
            print(f"  ok   {rel}")
        except CardError as e:
            errors.append(rel)
            print(f"  ERR  {rel}\n       {str(e).replace(chr(10), chr(10) + '       ')}")
        except subprocess.TimeoutExpired:
            errors.append(rel)
            print(f"  ERR  {rel}\n       script trop long (> {TIMEOUT_VERIF} s)")

    # Liens vers les fiches de cours.
    cours = {c["id"] for c in cards if c["type"] == "cours"}
    for c in cards:
        if "cours" in c and c["cours"] not in cours:
            print(f"  ATT  {c['fichier']} : fiche de cours « {c['cours']} » introuvable")

    print(f"\n{len(cards)} carte(s) valide(s), {len(errors)} en erreur."
          + (f" ({cached} vérification(s) reprise(s) du cache)" if cached else ""))
    try:
        CACHE.write_text(json.dumps(new_cache), encoding="utf-8")
    except OSError:
        pass
    if errors:
        return 1
    err_idees = ajoute_idees(cards)
    if err_idees:
        print("\n".join(f"  ERR  cards/idees.yaml : {e}" for e in err_idees))
        return 1
    coverage(cards, detail)
    questions = [c for c in cards if c["type"] != "cours"]
    masquees = sum(bool(c.get("masque")) for c in questions)
    print(f"Cartes jouées : {len(questions) - masquees}   masquées : {masquees}")
    print(f"Cartes dorées (notions clés) : {sum(bool(c.get('cle')) for c in questions)}")
    riches = [c for c in questions if c.get("widget") or c.get("widget_verso")]
    part = len(riches) / max(1, len(questions))
    print(f"\nCartes riches (figure animée ou simulation) : {len(riches)} / {len(questions)} = {100 * part:.0f} %"
          + (f"   ATT : au-dessus de {100 * RICHE_MAX:.0f} %" if part > RICHE_MAX else "   ok"))
    print(f"Modèles partagés : {sum('schema' in c for c in questions)} schémas (recto), "
          f"{sum('graphe' in c for c in questions)} graphes à réglette (verso)")
    jouees = [c for c in questions if not c.get("masque")]
    print(f"Versos avec idée et image : {sum('idee' in c for c in jouees)} / {len(jouees)}")
    if not check_only:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps({"schema_version": SCHEMA_VERSION, "programme": PROGRAMMES, "cards": cards},
                                  ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"Écrit : {OUT.relative_to(ROOT).as_posix()}")
        write_registre(cards)
        print(f"Écrit : {REGISTRE.relative_to(ROOT).as_posix()}")
        print(f"Service worker : version {update_service_worker()}")
    return 0


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--check", action="store_true", help="valide sans écrire cards.json")
    p.add_argument("--couverture", action="store_true", help="détaille la couverture chapitre par chapitre")
    p.add_argument("--sans-cache", action="store_true", help="revérifie toutes les cartes")
    a = p.parse_args()
    sys.exit(build(a.check, a.couverture, a.sans_cache))
