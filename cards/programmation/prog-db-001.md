---
schema_version: 0
id: prog-db-001
type: code
mode: bug
langage: python
domaine: programmation
sous_domaine: traitement-signal
notions: [4]
niveau: 1
statut: brouillon
symboles: {p: pression}
tags: [décibels, niveau de pression]
ligne_bug: 5
---

## Enonce

Cette fonction doit renvoyer le niveau de pression acoustique en dB (réf. 20 µPa). Pour 1 Pa efficace, elle renvoie 47 dB au lieu de 94 dB.

## Question

Touche la ligne qui contient le bug.

## Code

```python
import numpy as np

def spl(p, p_ref=20e-6):
    p_rms = np.sqrt(np.mean(p**2))
    return 10 * np.log10(p_rms / p_ref)
```

## Formule

$$L_p = 20\log_{10}\frac{p_\mathrm{rms}}{p_\mathrm{ref}}$$

$$\phantom{L_p} = 10\log_{10}\frac{p_\mathrm{rms}^2}{p_\mathrm{ref}^2}$$

## Explication

La pression est une grandeur de champ. Le décibel est défini sur une puissance, proportionnelle à $p^2$. Avec un rapport de pressions, il faut donc $20\log_{10}$. Ici le résultat est divisé par 2 : $47$ au lieu de $94\,\mathrm{dB}$.

## En pratique

Pour une puissance ou une intensité : 10 log. Pour une pression, une vitesse, une tension : 20 log.

## Reference

IEC 60027-3, grandeurs logarithmiques.

## Verification

```python
import numpy as np
p = np.sqrt(2) * np.sin(np.linspace(0, 2*np.pi, 10001)[:-1])   # 1 Pa efficace
bug = 10*np.log10(np.sqrt(np.mean(p**2))/20e-6)
ok = 20*np.log10(np.sqrt(np.mean(p**2))/20e-6)
assert round(bug) == 47 and round(ok) == 94
```
