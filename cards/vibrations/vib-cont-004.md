---
schema_version: 0
id: vib-cont-004
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 2
statut: brouillon
symboles: {f_2: mode, f_1: mode, L: longueur, f: frequence, beta: onde}
cours: cours-continus
tags: [poutre console, conditions aux limites, rapport de fréquences]
schema: [poutre, encastre-libre, aucune, console]
choix:
  - texte: Environ 6,3
    correct: true
  - texte: '4'
    pourquoi: "C'est le rapport pour une poutre bi-appuyée, où f ∝ n²."
  - texte: '2'
    pourquoi: "C'est le rapport pour une corde ou une barre (ondes non dispersives)."
  - texte: '3'
    pourquoi: C'est le rapport des modes d'un tuyau fermé-ouvert.
---

## Enonce

Une poutre d'Euler-Bernoulli est encastrée à un bout et libre à l'autre (console).

## Question

Que vaut le rapport $f_2/f_1$ de ses deux premières fréquences de flexion ?

## Formule

$$\frac{f_2}{f_1} = \left(\frac{\beta_2 L}{\beta_1 L}\right)^2$$

## Explication

Pour la console : $\beta_1 L = 1{,}875$ et $\beta_2 L = 4{,}694$. Rapport : $(4{,}694/1{,}875)^2 = 6{,}27$.

Les modes de flexion sont très espacés, car $f \propto (\beta L)^2$.

## En pratique

Une antenne ou un mât en console a un seul mode bas. Le second est loin : un modèle à 1 DDL suffit souvent en basse fréquence.

## Reference

Blevins, *Formulas for Natural Frequency and Mode Shape*.

## Verification

```python
correct = 0
assert abs((4.694/1.875)**2 - 6.27) < 0.01
```
