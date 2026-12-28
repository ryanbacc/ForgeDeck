"""Légende des formules : extrait les symboles d'un texte LaTeX et les relie au glossaire.

Glossaire : docs/symboles.yaml. Un symbole qui a plusieurs sens doit être fixé
par la carte (champ « symboles » de l'en-tête). Appelé par tools/build.py.
"""
from __future__ import annotations

import re
from pathlib import Path

import yaml

GLOSSAIRE = Path(__file__).resolve().parents[1] / "docs" / "symboles.yaml"

ACCENTS = {"hat", "bar", "dot", "ddot", "tilde", "vec", "overline", "widehat", "widetilde"}
STYLES = {"mathbf", "boldsymbol", "mathcal", "mathit", "bm"}
DROITS = {"mathrm", "text", "textrm", "operatorname", "mathtt", "texttt", "textit", "textbf"}
GRECS = {"alpha", "beta", "gamma", "delta", "epsilon", "varepsilon", "zeta", "eta", "theta", "vartheta", "kappa",
         "lambda", "mu", "nu", "xi", "rho", "sigma", "tau", "phi", "varphi", "chi", "psi", "omega", "Gamma", "Delta",
         "Theta", "Lambda", "Xi", "Pi", "Sigma", "Phi", "Psi", "Omega", "ell"}
# Unité imaginaire ou indice : légendés seulement si la carte les définit.
LETTRES_MUETTES = {"j", "i"}
JETON = re.compile(r"\\[A-Za-z]+|\\.|[A-Za-z]|'|[\^_{}]|\s+|.", re.S)


def formules(texte: str) -> list[str]:
    """Formules $$...$$ et $...$ d'un texte Markdown, hors code."""
    texte = re.sub(r"```.*?```|`[^`]*`|\[\[\w+\]\]", "", texte, flags=re.S)   # hors code et repères [[nom]]
    blocs = re.findall(r"\$\$(.+?)\$\$", texte, re.S)
    reste = re.sub(r"\$\$.+?\$\$", " ", texte, flags=re.S)
    return blocs + re.findall(r"(?<!\\)\$(.+?)(?<!\\)\$", reste, re.S)


def groupe(j: list[str], i: int) -> tuple[str, int]:
    """Argument à partir du jeton i : contenu d'un groupe {...}, ou un seul jeton."""
    while i < len(j) and j[i].isspace():
        i += 1
    if i >= len(j):
        return "", i
    if j[i][1:] in DROITS | STYLES:                 # _\\mathrm{eff} : la commande et son argument
        contenu, k = groupe(j, i + 1)
        return f"{j[i]}{{{contenu}}}", k
    if j[i] != "{":
        return j[i], i + 1
    n, k = 1, i + 1
    while k < len(j) and n:
        n += (j[k] == "{") - (j[k] == "}")
        k += 1
    return "".join(j[i + 1:k - 1]), k


def cle_indice(brut: str) -> str:
    s = re.sub(r"\\(?:%s)\s*\{([^{}]*)\}" % "|".join(DROITS), r"\1", brut)
    return re.sub(r"\\[,;:! ]|[\s{}]", "", s)


def symboles(formule: str, sigles: set[str]) -> dict[str, str]:
    """{clé: LaTeX à afficher}, dans l'ordre d'apparition. sigles : noms de plusieurs lettres (TL, DI)."""
    j, out, i = JETON.findall(formule), {}, 0
    while i < len(j):
        t, base, accent, affiche = j[i], None, "", ""
        nom = t[1:] if t.startswith("\\") else ""
        if nom in DROITS:
            contenu, i = groupe(j, i + 1)
            if contenu.strip() in sigles - {"Re"}:   # \mathrm{Re} : partie réelle, pas le nombre de Reynolds
                base, affiche = contenu.strip(), f"\\mathrm{{{contenu.strip()}}}"
        elif nom in ACCENTS | STYLES:
            contenu, i = groupe(j, i + 1)
            c = contenu.strip()
            if re.fullmatch(r"[A-Za-z]|\\[A-Za-z]+", c):
                base, affiche = c.lstrip("\\"), f"\\{nom}{{{c}}}"
                accent = nom if nom in ACCENTS else ""
            else:                                   # \overline{p^2} : on lit l'intérieur
                out.update({k: v for k, v in symboles(contenu, sigles).items() if k not in out})
        elif nom == "Delta":                        # Δf, ΔL : un seul symbole avec ce qui suit
            k = i + 1
            while k < len(j) and (j[k].isspace() or j[k] == "\\,"):
                k += 1
            suite = j[k] if k < len(j) else ""
            if re.fullmatch(r"[A-Za-z]", suite) or suite[1:] in GRECS:
                base, affiche, i = "Delta " + suite.lstrip("\\"), f"\\Delta {suite}", k + 1
            else:
                base, affiche, i = "Delta", t, i + 1
        elif nom in GRECS:
            base, affiche, i = nom, t, i + 1
        elif nom in {"begin", "end", "phantom"}:
            _, i = groupe(j, i + 1)
        elif t == "^":                              # transposée, exposant : jamais un symbole à part
            brut, k = groupe(j, i + 1)
            if brut.lstrip("-") in {"T", "H"}:
                out.setdefault("transposee" if brut[-1] == "T" else "conjuguee", f"{{}}^{{{brut[-1]}}}")
                i = k
            else:
                i += 1
        elif t == "d" and i + 1 < len(j) and (re.fullmatch(r"[A-Za-z]", j[i + 1]) or j[i + 1][1:] in GRECS) \
                and not (i and re.fullmatch(r"[A-Za-z]", j[i - 1])):
            i += 1                                  # différentielle : dS, dx
        elif re.fullmatch(r"[A-Za-z]", t):
            k = i
            while k < len(j) and re.fullmatch(r"[A-Za-z]", j[k]):
                k += 1
            mot = "".join(j[i:k])
            sigle = next((mot[:n] for n in range(len(mot), 1, -1) if mot[:n] in sigles), None)
            base = affiche = sigle or t
            i += len(base)
        else:
            i += 1
        if base is None:
            continue
        indice = prime = ""
        while i < len(j):                           # indices, primes ; un exposant est lu à part
            k = i
            while k < len(j) and j[k].isspace():
                k += 1
            if k < len(j) and j[k] == "'":
                prime, i = prime + "'", k + 1
            elif k < len(j) and j[k] == "_":
                brut, i = groupe(j, k + 1)
                indice = cle_indice(brut)
                affiche_indice = brut
            else:
                break
        cle = base + prime + (f"_{indice}" if indice else "")
        if accent:
            cle = f"{accent} {cle}"
        if base == "e" and i < len(j) and j[i] == "^":
            continue                                # exponentielle
        out.setdefault(cle, affiche + prime + (f"_{{{affiche_indice}}}" if indice else ""))
    return out


DERIVEES = {"dot": "dérivée de ${}$ par rapport au temps", "ddot": "dérivée seconde de ${}$ par rapport au temps"}


class SymboleInconnu(Exception):
    pass


def charge_glossaire() -> dict:
    return yaml.safe_load(GLOSSAIRE.read_text(encoding="utf-8"))


def sigles(gloss: dict) -> set[str]:
    return {k for k in gloss if re.fullmatch(r"[A-Z][A-Za-z]{1,2}", k)} - GRECS


def legende(texte: str, gloss: dict, choix: dict, deja: set[str]) -> list[list[str]]:
    """[[LaTeX, définition], ...] pour les symboles de texte absents de « deja », qui est complété.

    choix : champ « symboles » de la carte. Valeur = nom d'un sens du glossaire, texte libre, ou "" (pas de légende).
    """
    out, erreurs, noms = [], [], sigles(gloss)
    for f in formules(texte):
        for cle, tex in symboles(f, noms).items():
            if cle in deja:
                continue
            deja.add(cle)
            if cle in LETTRES_MUETTES and cle not in choix:
                continue
            accent, _, base = cle.partition(" ")
            if accent in DERIVEES and cle not in gloss | choix:
                out.append([tex, DERIVEES[accent].format(re.sub(r"^\\d?dot\{(.*?)\}", r"\1", tex))])
                cle = base                          # la grandeur dérivée doit aussi être définie
                tex = re.sub(r"^\\d?dot\{(.*?)\}", r"\1", tex)
                if cle in deja:
                    continue
                deja.add(cle)
            sens = gloss.get(cle)
            if cle in choix:
                c = str(choix[cle] or "")
                texte_def = sens[c] if isinstance(sens, dict) and c in sens else c
                if c and " " not in texte_def and isinstance(sens, dict) and c not in sens:
                    erreurs.append(f"{cle} : sens « {c} » inconnu ({', '.join(sens)})")
                    continue
            elif sens is None:
                erreurs.append(f"{cle} : absent de docs/symboles.yaml")
                continue
            elif isinstance(sens, dict):
                erreurs.append(f"{cle} : plusieurs sens, choisir dans l'en-tête ({', '.join(sens)})")
                continue
            else:
                texte_def = sens
            if texte_def:
                out.append([tex, texte_def])
    if erreurs:
        raise SymboleInconnu("symboles à définir (champ « symboles ») :\n" + "\n".join(erreurs))
    return out
