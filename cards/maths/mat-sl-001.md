---
schema_version: 0
id: mat-sl-001
type: qcm
domaine: maths
sous_domaine: systemes-lineaires
notions: [1]
niveau: 1
statut: brouillon
symboles: {delta: dirac, t: temps, I: impulsion, h: impulsionnelle, f: frequence, f_s: echantillonnage}
cours: cours-systemes-lineaires
tags: [Dirac, dimension, réponse impulsionnelle]
choix:
  - texte: Sans dimension
    pourquoi: "L'intégrale de δ sur t vaut 1, sans dimension. Comme dt est en s, δ est en 1/s."
  - texte: La seconde
    pourquoi: "C'est l'inverse : δ(t) dt doit être sans dimension."
  - texte: "L'inverse de la seconde"
    correct: true
  - texte: "Celle de la grandeur d'entrée"
    pourquoi: "δ(t) seul est une distribution normée. C'est l'impulsion F₀ δ(t) qui porte l'unité de l'entrée."
---

## Enonce

Le temps $t$ est exprimé en secondes. On note $\delta(t)$ la distribution de Dirac.

## Question

Quelle est l'unité de $\delta(t)$ ?

## Formule

$$\int_{-\infty}^{+\infty} \delta(t)\,\mathrm{d}t = 1$$

## Explication

L'intégrale vaut 1, nombre pur. L'élément $\mathrm{d}t$ est en secondes. Donc $\delta(t)$ est en $\mathrm{s^{-1}}$.

Conséquence : une force impulsionnelle s'écrit $I\,\delta(t)$, avec $I$ en $\mathrm{N{\cdot}s}$. La réponse impulsionnelle en déplacement $h(t)$ est alors en $\mathrm{m/(N{\cdot}s)}$.

De même, $\delta(f)$ est en $\mathrm{Hz^{-1}} = \mathrm{s}$. C'est l'unité d'une raie dans une transformée de Fourier continue.

## En pratique

Vérifier les unités de $h(t)$ évite les erreurs de facteur $f_s$ entre réponse impulsionnelle continue et discrète.

## Reference

Papoulis, *The Fourier Integral and Its Applications*.

## Verification

```python
correct = 2
```
