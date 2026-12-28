---
schema_version: 0
id: aco-mod-006
type: qcm
domaine: acoustique
sous_domaine: modes
notions: [4]
niveau: 3
statut: brouillon
symboles: {'N': modes, f: frequence, V: volume, c: son, Delta f: bande}
cours: cours-modes
tags: [densité modale, tiers d'octave]
graphe: {y: 4*pi*V*f**3*0.2316/343**3, x: [f, 50, 2000, fréquence (Hz), log], p: [V, 50, 5000, 500, volume (m³), log], axe: [modes par bande 1/3 oct., log], en: 100}
choix:
  - texte: Environ 1000 fois plus
    correct: true
  - texte: Environ 100 fois plus
    pourquoi: "Tu as pris la densité en f², mais oublié que la bande s'élargit aussi."
  - texte: Environ 10 fois plus
    pourquoi: C'est seulement le rapport des largeurs de bande.
  - texte: Le même nombre
    pourquoi: "La largeur relative est fixe, mais la densité modale croît avec f."
---

## Enonce

Dans une grande salle rectangulaire, on compte les modes dans deux bandes de tiers d'octave. L'une est centrée sur $100\,\mathrm{Hz}$, l'autre sur $1\,\mathrm{kHz}$. On utilise l'approximation asymptotique de la densité modale.

## Question

Combien de modes la bande à 1 kHz contient-elle, par rapport à celle à 100 Hz ?

## Formule

$$\frac{\mathrm{d}N}{\mathrm{d}f} \approx \frac{4\pi V f^2}{c^3}$$

$$\Delta N \approx \frac{\mathrm{d}N}{\mathrm{d}f}\,\Delta f$$

## Explication

La densité croît en $f^2$ : facteur 100. La largeur d'une bande de tiers d'octave est proportionnelle à $f$ : facteur 10. Au total, $\Delta N$ croît en $f^3$ : facteur 1000.

## En pratique

C'est pour cela que la réponse d'une salle est très irrégulière en basse fréquence et lisse en haute fréquence.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
correct = 0
r = (1000/100)**2 * (1000/100)
assert abs(r - 1000) < 1e-9
```
