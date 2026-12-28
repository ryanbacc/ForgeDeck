---
schema_version: 0
id: aco-src-001
type: qcm
domaine: acoustique
sous_domaine: sources
notions: [1]
niveau: 1
statut: brouillon
symboles: {W: puissance, k: onde, d: entraxe, lambda: onde}
cours: cours-sources
tags: [compréhension, dipôle, court-circuit acoustique, analogie]
widget_verso: dipole
choix:
  - texte: "Il contourne le bord, de l'avant vers l'arrière"
    correct: true
  - texte: "Il freine la membrane, qui ne bouge plus"
    pourquoi: "Au contraire : sans caisse, la membrane est plus libre. Elle bouge, mais ce mouvement ne rayonne presque pas."
  - texte: "Il absorbe les graves avant l'auditeur"
    pourquoi: "L'absorption de l'air touche surtout les aigus. Elle est négligeable dans les basses."
  - texte: "Il résonne derrière la membrane"
    pourquoi: "Rien n'enferme l'air derrière : il n'y a pas de cavité. La perte vient de l'annulation avant-arrière."
---

## Enonce

Un haut-parleur nu, sans enceinte, n'a presque pas de basses. Monté dans une caisse close, il les retrouve.

## Question

Cherche d'abord ta propre image. Puis choisis : que fait l'air dans les basses, sans la caisse ?

## Formule

$$\frac{W}{W_1} \approx \frac{(kd)^2}{3} \quad (kd \ll 1)$$

## Explication

**Le mot.** Un dipôle est une paire de sources proches qui poussent en sens contraire.

**L'image.** Une rame agitée lentement dans l'eau. L'eau glisse autour du bord et comble le vide derrière : aucune vague ne part. C'est le court-circuit acoustique.

**Le sens de la formule.** $d$ est la distance entre l'avant et l'arrière. Seul compte $kd$, c'est-à-dire $d$ comparée à la longueur d'onde. Si $d$ est petite, l'air a le temps de faire le tour et les deux faces s'annulent.

**La limite.** Quand $d$ approche $\lambda/2$, l'air n'a plus le temps. L'annulation disparaît.

**La même idée ailleurs.** Une plaque sous sa fréquence critique fait pareil : ses bosses et ses creux voisins s'annulent.

## Calcul

$d = 10\,\mathrm{cm}$ à $100\,\mathrm{Hz}$ : $k = 2\pi \times 100/343 = 1{,}83\,\mathrm{m^{-1}}$ et $kd = 0{,}183$. Donc $W/W_1 = 0{,}0112$, soit $-19{,}5\,\mathrm{dB}$.

## En pratique

Repère : avec $d = 10\,\mathrm{cm}$ à $100\,\mathrm{Hz}$, la paire rayonne environ 20 dB de moins qu'une seule des deux sources. La caisse isole l'arrière et supprime le court-circuit.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
w = lambda x: 2*(1 - math.sin(x)/x)
kd = 2*math.pi*100/343*0.1
assert abs(10*math.log10(w(kd)) + 20) < 0.6
assert abs(w(kd)/(kd**2/3) - 1) < 0.01
assert w(math.pi) > 1.99
correct = 0
```
