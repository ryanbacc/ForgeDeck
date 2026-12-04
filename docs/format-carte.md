# Format de carte (brouillon v0)

Statut : brouillon. Le format sera figé après la rédaction des premières cartes de test.

## Fichier

1. Une carte = un fichier `.md` dans `cards/<domaine>/`.
2. Nom du fichier = identifiant de la carte : `vib-impedance-001.md`.
3. Le fichier commence par un en-tête YAML entre deux lignes `---`.
4. Le corps est en Markdown. Les formules sont en LaTeX : `$...$` en ligne, `$$...$$` en bloc.

## Champs communs

| Champ | Obligatoire | Description |
|---|---|---|
| `schema_version` | oui | Version du format. Valeur actuelle : `0` |
| `id` | oui | Identifiant unique et stable. Ne change jamais |
| `type` | oui | `qcm`, `numerique`, `ordre-grandeur`, `code`, `cours` |
| `domaine` | oui | Exemple : `vibrations` |
| `sous_domaine` | oui | Exemple : `impedance` |
| `niveau` | oui | Entier de 1 à 5 |
| `statut` | oui | `brouillon` ou `relu` |
| `tags` | non | Liste de mots-clés |
| `cours` | non | Identifiant de la fiche de cours liée |
| `widget` | non | Nom d'un widget prédéfini |
| `widget_params` | non | Paramètres du widget |

## Sections du corps

1. `## Question` : obligatoire (sauf type `cours`).
2. `## Explication` : obligatoire. Réponse développée.
3. `## Verification` : optionnelle. Script Python qui recalcule la réponse. Exécuté par `build.py`.

## Champs par type

### `qcm`

```yaml
choix:
  - texte: "..."
    correct: true
  - texte: "..."
    correct: false
    pourquoi: "Explication de l'erreur"
```

### `numerique`

```yaml
reponse: 1.037e3
unite: "N.s/m"
tolerance: "2%"
```

### `ordre-grandeur`

```yaml
reponse: 1.0e-3
unite: "m"
facteur: 3      # juste si la réponse est entre reponse/3 et reponse*3
```

### `code`

```yaml
mode: bug | sortie | ecrire
langage: python
```

Le code de départ est dans un bloc ```` ```python ```` de la section `## Question`. Les tests sont dans une section `## Tests`.

### `cours`

Pas de question. Le corps contient la fiche de rappel.

## Exemple

```markdown
---
schema_version: 0
id: vib-impedance-001
type: numerique
domaine: vibrations
sous_domaine: impedance
niveau: 4
statut: brouillon
reponse: 1.037e3
unite: "N.s/m"
tolerance: "2%"
widget: masse-ressort
widget_params: {m: 2.0, k: 8.0e5, c: 40}
cours: cours-impedance-mecanique
---

## Question
Un système masse-ressort-amortisseur a $m = 2\,\text{kg}$,
$k = 8\cdot10^5\,\text{N/m}$, $c = 40\,\text{N·s/m}$.
Calculer $|Z(\omega)|$ à $f = 150\,\text{Hz}$.

## Explication
$Z(\omega) = c + j\left(\omega m - \dfrac{k}{\omega}\right)$ ...

## Verification
```python
import numpy as np
m, k, c, f = 2.0, 8.0e5, 40, 150
w = 2*np.pi*f
reponse = abs(c + 1j*(w*m - k/w))
```
```

Note : le script de vérification recalcule la réponse (1036,9 N·s/m). Une erreur dans le champ `reponse` bloque la carte.

## Widgets prévus (v1)

1. `masse-ressort`
2. `trace-fonction`
3. `onde-1d`

À compléter : `diagramme-bode`, `directivite`.

## Règles LaTeX (rendu KaTeX)

1. Pas de caractère spécial Unicode dans `\text{...}` : `·`, `×`, `µ`, `°` cassent le rendu. Écrire `\mathrm{N{\cdot}s/m}`, `\times`, `\mu`, `^\circ`.
2. Unités en romain : `\,\mathrm{Hz}` ou `\,\text{Hz}` (lettres simples seulement).
3. Décimale française : `0{,}42`.
4. `tools/build.py` rendra chaque formule avec KaTeX en mode strict et bloquera la carte en cas d'erreur.
