---
schema_version: 0
id: aco-mod-003
type: qcm
domaine: acoustique
sous_domaine: modes
notions: [2]
niveau: 1
statut: brouillon
symboles: {f: frequence, c: son, L_x: cote, L_y: cote}
cours: cours-modes
tags: [compréhension, modes de salle, cavité rectangulaire, sens physique]
widget_verso: cavite-modes
choix:
  - texte: 'Une demi-onde dans la longueur'
    correct: true
  - texte: 'Une demi-onde dans la hauteur'
    pourquoi: 'La plus petite dimension donne le mode axial le plus aigu.'
  - texte: 'Le mode oblique, qui utilise les trois dimensions'
    pourquoi: 'Il cumule les variations dans trois directions. Sa fréquence est donc plus haute.'
  - texte: 'Une onde entière dans la longueur'
    pourquoi: 'C''est le deuxième mode dans cette direction, à une fréquence double.'
---

## Enonce

Une salle vide est plus longue que large, et plus large que haute. Ses parois sont rigides.

## Question

Quel est son mode le plus grave ?

## Formule

$$f = \frac{c}{2}\sqrt{\frac{1}{L_x^2} + \frac{1}{L_y^2}}$$

## Explication

**Le mot.** Un mode est une forme de vibration que la salle entretient à une fréquence précise.

**L'image.** Une harpe : la corde la plus longue donne la note la plus grave. Ici, la corde est l'air entre deux murs.

**Ce qui joue.** Longueur ×2 : fréquence ÷2. Les modes se combinent comme Pythagore : on ajoute les carrés, donc un mode mixte est toujours plus haut que chacun de ses axiaux.

**La même idée ailleurs.** Une plaque appuyée sur ses bords se compte de la même façon, avec des demi-ondes dans chaque direction.

## Calcul

**Données.** Une salle rectangulaire mesure $5 \times 4 \times 3\,\mathrm{m}$. Les parois sont rigides. Air : $c = 343\,\mathrm{m/s}$.

$f = 171{,}5 \times \sqrt{1/25 + 1/16} = 171{,}5 \times 0{,}32 = 54{,}9\,\mathrm{Hz}$.

Les modes axiaux voisins sont $(1,0,0)$ à $34{,}3\,\mathrm{Hz}$ et $(0,1,0)$ à $42{,}9\,\mathrm{Hz}$.

## En pratique

Repère : 5 m donnent 34 Hz. Dans une petite salle, ces modes sont séparés et les basses changent selon la place.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
Lx = 5
Ly = 4
Lz = 3
import numpy as np
reponse = 343/2 * np.hypot(1/Lx, 1/Ly)
affiche = {"Lx2": Lx**2, "Ly2": Ly**2, "rac": f"{np.hypot(1/Lx, 1/Ly):.3g}",
           "f": f"{reponse:.3g}", "f100": f"{171.5/Lx:.3g}", "f010": f"{171.5/Ly:.3g}"}
assert abs(reponse - 54.9) <= 0.02*abs(reponse)
correct = 0
```
