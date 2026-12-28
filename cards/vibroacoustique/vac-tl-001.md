---
schema_version: 0
id: vac-tl-001
type: qcm
domaine: vibroacoustique
sous_domaine: transmission
notions: [1]
niveau: 1
statut: brouillon
symboles: {R: affaiblissement, f: frequence}
cours: cours-transmission
tags: [compréhension, loi de masse, indice d'affaiblissement, tendance]
graphe: {y: "20*log10(m*f) - 47", x: [f, 100, 5000, fréquence (Hz), log], p: [m, 5, 80, 20, masse (kg/m²)], axe: R (dB), en: 1000}
schema: [paroi, bruit, tôle, calme]
choix:
  - texte: "Il baisse de 6 dB"
    pourquoi: "C'est l'inverse. Une masse suit moins bien une secousse rapide, donc elle transmet moins."
  - texte: "Il ne change pas"
    pourquoi: "Ce serait vrai pour une paroi sans inertie. Ici, l'inertie commande et elle dépend de la fréquence."
  - texte: "Il monte de 6 dB"
    correct: true
  - texte: "Il monte de 3 dB"
    pourquoi: "3 dB correspond à une puissance doublée. Ici, c'est la vitesse de la paroi qui est divisée par 2, donc la puissance par 4."
---

## Enonce

Une tôle simple sépare deux locaux. On reste sous sa fréquence critique. La fréquence du son **double**.

## Question

Que fait l'indice d'affaiblissement $R$ ?

## Formule

$$R = 20\log_{10}(m'' f) + \mathrm{cste}$$

## Explication

**Le mot.** L'indice d'affaiblissement est le nombre de décibels perdus en traversant la paroi.

**L'image.** Pousse un chariot lourd d'avant en arrière. Plus tu le secoues vite, moins il bouge. La paroi fait pareil : c'est son inertie qui isole.

**Le sens de la formule.** La fréquence et la masse jouent le même rôle : seul le produit $m'' f$ compte. Doubler l'une ou l'autre divise la vitesse de la paroi par 2, donc $+6\,\mathrm{dB}$.

**La limite.** Près de la fréquence critique, la flexion de la tôle prend le relais et $R$ chute.

**La même idée ailleurs.** Une bobine électrique bloque aussi les hautes fréquences : la masse joue l'inductance, la vitesse joue le courant.

## Calcul

Acier de 2 mm à 1 kHz : $m'' = 7850 \times 0{,}002 = 15{,}7\,\mathrm{kg/m^2}$. En champ diffus, la constante vaut $-47$ : $R = 20\log_{10}(15\,700) - 47 \approx 37\,\mathrm{dB}$.

## En pratique

La loi de masse est un plafond pour une paroi simple. Les fuites et les transmissions latérales réduisent l'isolement réel.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import math
R = lambda m, f: 20*math.log10(m*f) - 47
assert abs(R(15.7, 2000) - R(15.7, 1000) - 6) < 0.05
assert round(R(15.7, 1000)) == 37 and round(R(15.7, 500)) == 31
correct = 2
```
