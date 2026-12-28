---
schema_version: 0
id: vib-choc-003
type: qcm
domaine: vibrations
sous_domaine: chocs
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_1: choc, T: choc}
cours: cours-chocs
tags: [compréhension, choc demi-sinus, spectre, tendance]
graphe: {y: "abs(cos(pi*f*T/1000)/(1-4*(f*T/1000)**2))", x: [f, 0, 500, fréquence (Hz)], p: [T, 2, 20, 10, durée T (ms)], axe: spectre du choc}
schema: [signal, demi-sinus, avant, demi-sinus-court, après]
choix:
  - texte: 'Elle s''arrête deux fois plus bas'
    pourquoi: 'C''est l''inverse. Un événement bref contient des variations rapides, donc des hautes fréquences.'
  - texte: 'Elle monte deux fois plus haut'
    correct: true
  - texte: 'Elle ne change pas, seule l''amplitude change'
    pourquoi: 'La durée fixe l''étendue du spectre. L''accélération crête fixe sa hauteur.'
  - texte: 'Elle se réduit à une seule fréquence'
    pourquoi: 'Une seule fréquence demande un signal long et régulier.'
---

## Enonce

Tu refais un essai de choc avec la même forme, mais **deux fois plus court**.

## Question

Que devient la plage de fréquences excitée ?

## Formule

$$f_1 = \frac{1{,}5}{T}$$

## Explication

**Le mot.** Un choc demi-sinus est une bosse d'accélération, en forme de moitié de sinusoïde.

**L'image.** Un marteau en caoutchouc et un marteau en acier. Le caoutchouc pousse longtemps et fait « boum ». L'acier frappe sec et fait « ting ».

**Ce qui joue.** Durée ÷2 : premier zéro du spectre ×2. Crête ×2 : spectre deux fois plus haut, même étendue. Repère : 11 ms excitent jusqu'à environ 140 Hz.

**La limite.** Un mode bien plus haut n'entre pas en résonance, mais il suit quand même l'accélération du choc.

**La même idée ailleurs.** C'est la règle temps-fréquence de Fourier : plus un signal est court, plus son spectre est large.

## Calcul

Un demi-sinus de durée $T$ a un spectre qui s'annule pour la première fois à $f_1 = 3/(2T)$. Pour $T = 11\,\mathrm{ms}$ : $f_1 = 1{,}5/0{,}011 = 136\,\mathrm{Hz}$.

## En pratique

Plus le choc est court, plus il excite haut. Un choc pyrotechnique, très bref, excite jusqu'à plusieurs kHz.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 2, *Mechanical Shock*.

## Verification

```python
reponse = 1.5/0.011
assert abs(reponse - 136.4) <= 0.02*abs(reponse)
correct = 1
```
