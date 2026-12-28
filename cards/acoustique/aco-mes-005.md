---
schema_version: 0
id: aco-mes-005
type: qcm
domaine: acoustique
sous_domaine: mesure
notions: [4]
niveau: 1
statut: brouillon
symboles: {S: aire, S_0: reference, r: distance}
cours: cours-mesure
tags: [compréhension, puissance acoustique, surface de mesure, méthode]
graphe: {y: 10*log10(S), x: [S, 1, 100, surface de mesure (m²)], axe: à ajouter (dB), en: 6.3}
schema: [surface, machine, "", sol réfléchissant]
choix:
  - texte: "Rien, les deux niveaux sont égaux"
    pourquoi: "C'est vrai seulement si la surface vaut 1 m², soit un hémisphère de 40 cm de rayon."
  - texte: "10 log de la surface en m²"
    correct: true
  - texte: "20 log de la surface en m²"
    pourquoi: "La puissance est proportionnelle à la surface, pas à son carré. Le facteur est donc 10."
  - texte: "10 log du rayon en m"
    pourquoi: "La surface croît comme le carré du rayon. Le rayon entre donc en 20 log."
---

## Enonce

Une machine est posée sur un sol réfléchissant. Tu as mesuré le niveau de pression moyen sur un hémisphère autour d'elle. Tu veux son niveau de puissance.

## Question

Que faut-il ajouter au niveau moyen ?

## Formule

$$L_W = \bar L_p + 10\log_{10}\frac{S}{S_0}$$

## Explication

**Le mot.** Le niveau de puissance décrit la machine. Le niveau de pression décrit un point de l'espace.

**L'image.** Un arroseur de jardin. Tu mesures la pluie reçue par mètre carré. Pour trouver le débit total, tu multiplies par la surface arrosée.

**La méthode.** 1) Moyenner les niveaux en énergie. 2) Calculer la surface de mesure. 3) Ajouter $10\log_{10} S$, avec $S_0 = 1\,\mathrm{m^2}$.

**Le contrôle.** Double le rayon : la pression baisse de 6 dB et la surface en ajoute 6. La puissance ne change pas, car elle appartient à la machine.

**La même idée ailleurs.** C'est le théorème de Gauss : le flux à travers une surface fermée ne dépend que de ce qu'elle contient.

## Calcul

$r = 2\,\mathrm{m}$ et $\bar L_p = 75\,\mathrm{dB}$ : $S = 2\pi r^2 = 25\,\mathrm{m^2}$, donc $L_W = 75 + 14 = 89\,\mathrm{dB}$.

## En pratique

Si le bruit de fond est fort mais stationnaire, mesure plutôt l'intensité (ISO 9614) : une source extérieure apporte un flux net nul.

## Reference

ISO 3744, *Détermination des niveaux de puissance acoustique — Méthode d'expertise*.

## Verification

```python
import math
S = lambda r: 2*math.pi*r**2
assert abs(75 + 10*math.log10(S(2)) - 89) < 0.05
assert abs(10*math.log10(S(4)/S(2)) - 6) < 0.05
assert abs(S(0.4) - 1) < 0.01
correct = 1
```
