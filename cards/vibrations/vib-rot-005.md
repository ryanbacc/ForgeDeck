---
schema_version: 0
id: vib-rot-005
type: qcm
domaine: vibrations
sous_domaine: rotors
notions: [4]
niveau: 1
statut: brouillon
symboles: {Z_1: dents, Z_2: dents}
cours: cours-rotors
tags: [compréhension, engrènement, raie, dents]
graphe: {y: Z*n/60, x: [Z, 10, 100, nombre de dents], p: [n, 100, 3000, 1500, rotation (tr/min)], axe: fréquence (Hz), en: 20}
choix:
  - texte: 'Sa fréquence est divisée par 2'
    pourquoi: 'Il y a plus de contacts par tour, pas moins.'
  - texte: 'Elle ne bouge pas, la vitesse est la même'
    pourquoi: 'La fréquence de rotation est la même, mais chaque tour contient deux fois plus de contacts.'
  - texte: 'Sa fréquence double'
    correct: true
  - texte: 'Elle dépend du nombre de dents de la roue menée'
    pourquoi: 'La roue donne la même raie : elle a plus de dents, mais tourne moins vite dans le même rapport.'
---

## Enonce

Un pignon tourne à vitesse constante. Tu le remplaces par un pignon qui a **deux fois plus de dents**, à la même vitesse.

## Question

Que fait la raie d'engrènement ?

## Formule

$$f_e = Z_1\,f_{r1} = Z_2\,f_{r2}$$

## Explication

**Le mot.** La raie d'engrènement est le son produit par les contacts successifs des dents.

**L'image.** Une carte dans les rayons d'un vélo. Chaque rayon fait un clic. Deux fois plus de rayons : le son monte d'une octave.

**Ce qui joue.** Dents ×2 : fréquence ×2. Vitesse ×2 : fréquence ×2. Un défaut sur une dent ajoute des raies autour, espacées de la fréquence de rotation de l'arbre fautif.

**La même idée ailleurs.** Une hélice donne la même loi : nombre de pales multiplié par la vitesse de rotation.

## Calcul

**Données.** Un pignon de 23 dents tourne à $1500\,\mathrm{tr/min}$. Il engrène avec une roue de 61 dents.

$f_{r1} = 1500/60 = 25\,\mathrm{Hz}$. $f_e = 23 \times 25 = 575\,\mathrm{Hz}$.

La roue donne le même résultat : elle tourne à $25 \times 23/61 = 9{,}43\,\mathrm{Hz}$, et $61 \times 9{,}43 = 575\,\mathrm{Hz}$.

Un défaut sur une dent du pignon module l'engrènement à chaque tour : bandes latérales à $575 \pm 25\,\mathrm{Hz}$.

## En pratique

L'espacement des bandes latérales identifie l'arbre défectueux : 25 Hz pour le pignon, 9,4 Hz pour la roue.

## Reference

Randall, *Vibration-based Condition Monitoring*.

## Verification

```python
reponse = 23*1500/60
assert abs(reponse - 575.0) <= 0.02*abs(reponse)
correct = 2
```
