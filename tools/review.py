"""ForgeDeck : applique les avis de relecture exportés depuis le téléphone.

Usage :
    python tools/review.py forgedeck-relecture-2026-12-04.json
    python tools/review.py fichier.json --dry-run     # montre sans rien modifier

Effets :
    avis « ok »        → la carte passe en statut: relu
    avis « corriger »  → la carte repasse en statut: brouillon,
                          la note est ajoutée à docs/relecture/a-corriger.md

Un avis n'est appliqué que si la carte n'a pas changé depuis la relecture
(même empreinte que celle vue sur le téléphone). Sinon il est ignoré.

Ensuite : python tools/build.py, puis commit et push.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build import CARDS_DIR, ROOT, card_hash  # noqa: E402

TODO = ROOT / "docs" / "relecture" / "a-corriger.md"
TODO_HEAD = """# Cartes à corriger

Liste remplie par `tools/review.py` à partir des signalements faits sur le téléphone.
Corriger la carte, puis supprimer son entrée. La carte modifiée repassera en relecture.
"""


def set_statut(path: Path, statut: str) -> bool:
    text = path.read_text(encoding="utf-8")
    new, n = re.subn(r"^statut:\s*\S+\s*$", f"statut: {statut}", text, count=1, flags=re.M)
    if n != 1:
        raise SystemExit(f"{path} : ligne « statut: » introuvable.")
    if new == text:
        return False
    path.write_text(new, encoding="utf-8")
    return True


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("fichier", type=Path, help="fichier forgedeck-relecture-*.json exporté du téléphone")
    p.add_argument("--dry-run", action="store_true", help="affiche sans modifier")
    a = p.parse_args()

    data = json.loads(a.fichier.read_text(encoding="utf-8"))
    if data.get("forgedeck_relecture") != 1:
        raise SystemExit("Ce fichier n'est pas un export de relecture ForgeDeck.")

    files = {f.stem: f for f in CARDS_DIR.rglob("*.md")}
    todo_text = TODO.read_text(encoding="utf-8") if TODO.exists() else TODO_HEAD
    added_todo = []
    counts = {"relu": 0, "corriger": 0, "inchange": 0, "ignore": 0}

    for av in data.get("avis", []):
        cid, rel = av.get("id"), None
        path = files.get(cid)
        if path is None:
            print(f"  IGN  {cid} : carte introuvable")
            counts["ignore"] += 1
            continue
        rel = path.relative_to(ROOT).as_posix()
        if card_hash(path) != av.get("hash"):
            print(f"  IGN  {rel} : carte modifiée depuis la relecture")
            counts["ignore"] += 1
            continue

        if av.get("avis") == "ok":
            changed = False if a.dry_run else set_statut(path, "relu")
            print(f"  RELU {rel}" + ("" if changed or a.dry_run else " (déjà relue)"))
            counts["relu" if changed or a.dry_run else "inchange"] += 1
        elif av.get("avis") == "corriger":
            if not a.dry_run:
                set_statut(path, "brouillon")
            marker = f"<!-- {cid}@{av['hash']} -->"
            if marker not in todo_text:
                note = " ".join(str(av.get("note", "")).split())
                added_todo.append(f"\n## {cid}\n\n- fichier : `{rel}`\n- relu le : {av.get('date', date.today())}\n"
                                  f"- note : {note}\n{marker}\n")
            print(f"  CORR {rel} : {av.get('note', '')}")
            counts["corriger"] += 1
        else:
            print(f"  IGN  {rel} : avis « {av.get('avis')} » inconnu")
            counts["ignore"] += 1

    if added_todo and not a.dry_run:
        TODO.parent.mkdir(parents=True, exist_ok=True)
        TODO.write_text(todo_text.rstrip("\n") + "\n" + "".join(added_todo), encoding="utf-8")

    print(f"\n{counts['relu']} relue(s), {counts['corriger']} à corriger, "
          f"{counts['inchange']} inchangée(s), {counts['ignore']} ignorée(s).")
    if added_todo:
        print(f"Corrections listées dans {TODO.relative_to(ROOT).as_posix()}.")
    if a.dry_run:
        print("(simulation : aucun fichier modifié)")
    else:
        print("Ensuite : python tools/build.py, puis commit et push.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
