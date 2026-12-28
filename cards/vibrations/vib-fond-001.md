---
schema_version: 0
id: vib-fond-001
type: qcm
domaine: vibrations
sous_domaine: fondements
notions: [1]
niveau: 1
statut: brouillon
symboles: {T: cinetique, m: masse, x: deplacement, J: inertie, theta: "angle de rotation du cylindre (rad)", k: raideur, R: rayon, f_0: propre}
cours: cours-dynamique
tags: [compréhension, masse équivalente, roulement sans glissement, énergie]
choix:
  - texte: 'Quand il glisse'
    pourquoi: 'En glissant, le ressort ne met en mouvement que la translation. Il y a moins d''inertie, donc c''est plus rapide.'
  - texte: 'C''est pareil, la masse est la même'
    pourquoi: 'La masse est la même, mais en roulant il faut aussi la faire tourner.'
  - texte: 'Quand il roule'
    correct: true
  - texte: 'Cela dépend du rayon du cylindre'
    pourquoi: 'Le rayon s''élimine : un cylindre plus gros tourne moins vite, mais avec plus d''inertie.'
---

## Enonce

Un cylindre est relié à un mur par un ressort. Dans un cas, il glisse sans frottement. Dans l'autre, il **roule** sans glisser.

## Question

Dans quel cas oscille-t-il le plus lentement ?

## Formule

$$T = \tfrac12 m\dot x^2 + \tfrac12 J\dot\theta^2 = \tfrac34 m\dot x^2$$

$$\tfrac32 m\,\ddot x + kx = 0$$

## Explication

**Le mot.** La masse équivalente est la masse qui donnerait la même énergie cinétique en simple translation.

**L'image.** Le ressort paie deux factures : avancer et tourner. À énergie égale, le cylindre avance donc moins vite.

**Ce qui joue.** Cylindre plein : tout se passe comme si la masse valait 1,5 fois plus, et la fréquence baisse de 18 %. Tube mince : masse ×2, fréquence −29 %. Raideur ×4 : fréquence ×2.

**La même idée ailleurs.** Un volant ou un engrenage s'ajoute de même à l'inertie d'un moteur, avec le carré du rapport de vitesse.

## Calcul

**Données.** Un cylindre plein homogène, de masse $m = 2\,\mathrm{kg}$, roule sans glisser sur un plan horizontal. Son axe est relié à un mur par un ressort de raideur $k = 3000\,\mathrm{N/m}$. On note $x$ le déplacement de l'axe.

Le roulement sans glissement impose $\dot\theta = \dot x / R$. Avec $J = mR^2/2$, l'énergie cinétique vaut $\tfrac34 m\dot x^2$. L'énergie potentielle vaut $\tfrac12 kx^2$.

Lagrange donne une masse équivalente $3m/2 = 3\,\mathrm{kg}$. Donc $\omega_0 = \sqrt{2k/(3m)} = 31{,}6\,\mathrm{rad/s}$ et $f_0 = 5{,}03\,\mathrm{Hz}$.

La force de contact ne travaille pas : elle n'apparaît pas dans l'équation. C'est l'intérêt de Lagrange par rapport à Newton.

## En pratique

Toute inertie liée par une cinématique (rotor, engrenage, bielle) s'ajoute à la masse équivalente, pondérée par le carré du rapport de vitesse.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

## Verification

```python
import math
m, k = 2.0, 3000.0
w0 = math.sqrt(k / (1.5 * m))
reponse = w0 / (2 * math.pi)
assert abs(reponse - 5.033) <= 0.02*abs(reponse)
assert abs(1 - 1.5**-0.5 - 0.18) < 0.005 and abs(1 - 2**-0.5 - 0.29) < 0.005
correct = 2
```
