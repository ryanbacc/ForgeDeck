---
schema_version: 0
id: vib-rot-003
type: qcm
domaine: vibrations
sous_domaine: rotors
notions: [2]
niveau: 1
statut: brouillon
symboles: {k: raideur, m: masse}
cours: cours-rotors
tags: [compréhension, vitesse critique, balourd, autocentrage]
schema: [rotor, palier, rotor souple, palier]
widget_verso: jeffcott
choix:
  - texte: 'Elle continue de croître avec la vitesse'
    pourquoi: 'C''est vrai sous la critique. Au-dessus, la masse ne suit plus et l''arbre se recentre.'
  - texte: 'Elle reste à son maximum'
    pourquoi: 'Le maximum est à la vitesse critique. Il faut la traverser vite.'
  - texte: 'Elle devient exactement nulle'
    pourquoi: 'L''arbre garde un petit mouvement : l''écart entre son axe et le centre de masse.'
  - texte: 'Elle baisse et se stabilise à une petite valeur'
    correct: true
---

## Enonce

Un rotor souple a un léger balourd. Tu le fais tourner **bien au-dessus** de sa vitesse critique.

## Question

Que fait sa vibration ?

## Formule

$$\Omega_c = \sqrt{k/m}$$

## Explication

**Le mot.** Le balourd est l'écart entre le centre de masse et l'axe. À la vitesse critique, la rotation excite la flexion de l'arbre à sa fréquence propre.

**L'image.** Une essoreuse. Elle tremble fort en montant en vitesse, puis se calme : elle s'est mise à tourner autour de son centre de masse.

**Ce qui joue.** Raideur de l'arbre ×4 : vitesse critique ×2. Masse du disque ×4 : vitesse critique ÷2. Balourd ×2 : vibration ×2, mais même vitesse critique.

**La même idée ailleurs.** C'est la suspension d'une machine : bien au-dessus de la résonance, la masse ne suit plus l'excitation.

## Calcul

**Données.** Un disque de $20\,\mathrm{kg}$ est monté au milieu d'un arbre souple sur paliers rigides. La raideur en flexion de l'arbre au droit du disque vaut $k = 2\cdot10^6\,\mathrm{N/m}$. On néglige la masse de l'arbre et les effets gyroscopiques.

$\Omega_c = \sqrt{2\cdot10^6/20} = 316{,}2\,\mathrm{rad/s}$, soit $50{,}3\,\mathrm{Hz}$ ou $3020\,\mathrm{tr/min}$.

À cette vitesse, la force de balourd excite la flexion à sa fréquence propre. Amplitude maximale, phase de 90°.

Au-dessus, le rotor s'autocentre : le centre de gravité se rapproche de l'axe des paliers.

## En pratique

Un rotor surcritique traverse sa critique au démarrage. Il faut la passer vite et avoir de l'amortissement aux paliers.

## Reference

Vance, Zeidan, Murphy, *Machinery Vibration and Rotordynamics*.

## Verification

```python
import math
reponse = math.sqrt(2e6/20)*60/(2*math.pi)
assert abs(reponse - 3020.0) <= 0.02*abs(reponse)
correct = 3
```
