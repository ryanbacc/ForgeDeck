---
schema_version: 0
id: aco-aero-002
type: qcm
domaine: acoustique
sous_domaine: aeroacoustique
notions: [2]
niveau: 1
statut: brouillon
symboles: {W: puissance, U: ecoulement}
cours: cours-aeroacoustique
tags: [compréhension, loi en U puissance 6, dipôle, tendance]
graphe: {y: 60*log10(U/10), x: [U, 5, 40, vitesse (m/s)], axe: gain (dB), en: 10}
choix:
  - texte: "+6 dB"
    pourquoi: "Ce serait une pression simplement proportionnelle à U. Ici, elle croît comme U³."
  - texte: "+18 dB"
    correct: true
  - texte: "+12 dB"
    pourquoi: "C'est la loi en U⁴ d'un monopôle, par exemple un débit fluctuant. Un effort sur une surface donne un dipôle."
  - texte: "+24 dB"
    pourquoi: "C'est la loi en U⁸ de la turbulence libre, sans surface (quadripôle)."
---

## Enonce

Un petit appendice rigide est placé dans un écoulement lent devant la vitesse du son. Son bruit vient des efforts fluctuants sur sa surface. La vitesse de l'écoulement **double**.

## Question

De combien monte le bruit rayonné ?

## Formule

$$W \propto U^6 \;\Rightarrow\; 60\log_{10} U$$

## Explication

**Le mot.** Un dipôle, ici, est le son d'une force qui varie sur une surface solide.

**L'image.** Un drapeau dans le vent. Le vent double : la force est quatre fois plus grande, et le drapeau claque deux fois plus vite.

**D'où vient le 6.** L'effort varie en $U^2$. Sa fréquence varie en $U$. Le son suit la **variation** de l'effort par seconde : la pression varie donc en $U^3$, et la puissance en $U^6$. Doubler $U$ multiplie la pression par 8, soit $+18\,\mathrm{dB}$.

**La limite.** La loi suppose un appendice petit devant la longueur d'onde.

**La même idée ailleurs.** Une hélice dans un sillage irrégulier est aussi un dipôle : ce sont les variations d'effort qui rayonnent.

## Calcul

De 12 à 15 nœuds : $60\log_{10}(15/12) = 5{,}8\,\mathrm{dB}$.

## En pratique

Trace le niveau en fonction du logarithme de la vitesse. La pente désigne la source : 40 par décade pour un monopôle, 60 pour un dipôle, 80 pour un quadripôle.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*.

## Verification

```python
import math
g = lambda n: 10*n*math.log10(2)
assert [round(g(n)) for n in (2, 4, 6, 8)] == [6, 12, 18, 24]
assert round(20*math.log10(8)) == 18
correct = 1
```
