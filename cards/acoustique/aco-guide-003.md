---
schema_version: 0
id: aco-guide-003
type: qcm
domaine: acoustique
sous_domaine: guides
notions: [3]
niveau: 1
statut: brouillon
symboles: {c: son, f_c: coupure, f: frequence}
cours: cours-guides
tags: [compréhension, vitesse de groupe, mode guidé, coupure]
schema: [conduit, mode non plan, '', 'vitesse ?']
graphe: {y: sqrt(1-1/r**2), x: [r, 1, 4, fréquence / coupure], axe: [vitesse énergie / c, 0, 1], en: 1.05}
choix:
  - texte: 'À la célérité du son, c'
    pourquoi: 'C''est vrai pour l''onde plane, ou très loin au-dessus de la coupure.'
  - texte: 'Plus vite que c'
    pourquoi: 'C''est la vitesse de phase qui dépasse c. L''énergie ne la suit pas.'
  - texte: 'À la moitié de c, toujours'
    pourquoi: 'La vitesse dépend de la fréquence : elle part de zéro à la coupure et tend vers c.'
  - texte: 'Presque nulle'
    correct: true
---

## Enonce

Un mode non plan se propage dans un conduit. Sa fréquence est **juste au-dessus** de sa coupure.

## Question

À quelle vitesse son énergie avance-t-elle ?

## Formule

$$c_g = c\sqrt{1 - (f_c/f)^2}$$

## Explication

**Le mot.** La vitesse de groupe est celle de l'énergie. La vitesse de phase est celle des crêtes de l'onde.

**L'image.** Une balle qui rebondit entre deux murs. Près de la coupure, elle fait presque des allers-retours sur place : elle va vite, mais n'avance pas dans le couloir.

**Ce qui joue.** Plus la fréquence monte, plus le trajet se redresse et plus l'énergie avance. À $1{,}25\,f_c$, elle va déjà à $0{,}6\,c$. La vitesse de phase fait l'inverse : $c_\varphi\,c_g = c^2$.

**La même idée ailleurs.** Pour une onde de flexion, c'est l'inverse : l'énergie va deux fois plus vite que les crêtes.

## Calcul

**Données.** Dans un conduit rigide rempli d'air ($c = 343\,\mathrm{m/s}$), un mode non plan se propage à une fréquence égale à $1{,}25$ fois sa fréquence de coupure.

L'énergie se propage à la vitesse de groupe. Ici $f_c/f = 0{,}8$, donc $c_g = 343 \times \sqrt{0{,}36} = 343 \times 0{,}6 \approx 206\,\mathrm{m/s}$. La vitesse de phase vaut $c/0{,}6 \approx 572\,\mathrm{m/s}$, plus grande que $c$. On vérifie $c_\varphi\,c_g = c^2$. Image utile : une onde plane oblique qui rebondit sur les parois, avec un angle qui se ferme près de la coupure.

## En pratique

Une impulsion dans un long conduit arrive d'abord par l'onde plane, puis par les modes supérieurs, plus lents. La dispersion étale les signaux transitoires.

## Reference

Morse, Ingard, *Theoretical Acoustics*.

## Verification

```python
r = 1.25
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
q = 1/r
s = np.sqrt(1 - q**2)
reponse = 343*s
affiche = {"q": g3(q), "s2": g3(1 - q**2), "s": g3(s), "cg": round(reponse), "cphi": round(343/s)}
assert abs(reponse - 205.8) <= 0.02*abs(reponse)
correct = 3
```
