---
schema_version: 0
id: vib-sdof-005
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_0: propre, delta: statique}
cours: cours-sdof
tags: [compréhension, flèche statique, fréquence propre, suspension]
schema: [masse-ressort, machine, −5 mm, sol]
graphe: {y: sqrt(9.81/(d/1000))/(2*pi), x: [d, 0.1, 100, enfoncement (mm), log], axe: [fréquence propre (Hz), log], en: 5}
choix:
  - texte: 'La plus lourde'
    pourquoi: 'Elle a plus de masse, mais ses plots sont aussi 10 fois plus raides, puisqu''elle s''enfonce autant.'
  - texte: 'La plus légère'
    pourquoi: 'Ses plots sont plus souples, mais elle a moins de masse. Les deux effets s''annulent.'
  - texte: 'On ne peut pas savoir sans la raideur'
    pourquoi: 'L''enfoncement contient déjà le rapport raideur sur masse.'
  - texte: 'Aucune, elles ont la même'
    correct: true
---

## Enonce

Deux machines reposent sur leurs plots. L'une pèse 10 fois plus que l'autre. Les deux s'enfoncent de 5 mm sous leur poids.

## Question

Laquelle a la fréquence propre la plus basse ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{g}{\delta}}$$

## Explication

**Le mot.** La flèche statique est l'enfoncement des plots sous le poids de la machine.

**L'image.** Un pendule : sa période dépend de sa longueur, pas de sa masse. La machine oscille comme un pendule long de 5 mm.

**Ce qui joue.** Enfoncement ×4 : fréquence ÷2. Masse seule : aucun effet, à enfoncement égal. Repère : 5 mm donnent 7 Hz, 1 mm donne 16 Hz.

**La limite.** Un élastomère est plus raide en vibration qu'au repos. La fréquence réelle est un peu plus haute.

**La même idée ailleurs.** C'est exactement la formule du pendule, où l'enfoncement remplace la longueur du fil.

## Calcul

**Données.** On pose une machine sur ses plots élastiques. Elle s'enfonce de $5\,\mathrm{mm}$ sous son propre poids. On ne connaît ni sa masse ni la raideur des plots.

La masse disparaît : seule la flèche statique compte. $f_0 = \sqrt{9{,}81/0{,}005}/2\pi = 7{,}0\,\mathrm{Hz}$.

Limite : la raideur dynamique d'un élastomère dépasse sa raideur statique (souvent de 1,2 à 2 fois). La fréquence réelle est donc un peu plus haute.

## En pratique

Pour isoler une machine qui tourne à 1500 tr/min (25 Hz), il faut $f_0 < 25/\sqrt2 \approx 18\,\mathrm{Hz}$, donc une flèche d'au moins $0{,}8\,\mathrm{mm}$. En pratique on vise 3 à 5 fois moins que la fréquence d'excitation.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd., chapitre sur l'isolation des vibrations.

## Verification

```python
import numpy as np
reponse = np.sqrt(9.81/0.005)/(2*np.pi)
assert abs(15.8/np.sqrt(5) - reponse) / reponse < 0.01
assert abs(reponse - 7.05) <= 0.02*abs(reponse)
assert round(np.sqrt(9.81/0.001)/(2*np.pi)) == 16
correct = 3
```
