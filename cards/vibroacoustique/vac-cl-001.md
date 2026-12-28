---
schema_version: 0
id: vac-cl-001
type: qcm
domaine: vibroacoustique
sous_domaine: couche-limite
notions: [1, 2]
niveau: 1
statut: brouillon
symboles: {L_x: correlation, L_y: correlation, f: frequence}
cours: cours-couche-limite
tags: [compréhension, Corcos, longueur de corrélation, tendance]
graphe: {y: U/(0.12*2*pi*f)*100, x: [f, 50, 5000, fréquence (Hz), log], p: [U, 1, 20, 7, vitesse U_c (m/s)], axe: [taille (cm), log], en: 500}
schema: [ecoulement, écoulement, "taille ?", coque]
choix:
  - texte: 'Elle est divisée par 2'
    correct: true
  - texte: 'Elle double'
    pourquoi: 'Un grand tourbillon met longtemps à passer : il donne une basse fréquence.'
  - texte: 'Elle ne change pas'
    pourquoi: 'La couche limite contient toutes les tailles. Chaque fréquence en sélectionne une.'
  - texte: 'Elle est divisée par 4'
    pourquoi: 'La taille suit U/f. La fréquence n''est pas au carré.'
---

## Enonce

Un écoulement turbulent longe une coque. À la même vitesse, tu regardes une fréquence **deux fois plus haute**.

## Question

Que devient la taille des tourbillons concernés ?

## Formule

$$L_x = \frac{U_c}{\alpha_x\,\omega}$$

## Explication

**Le mot.** La longueur de corrélation est la distance sur laquelle la pression reste cohérente. Le modèle de Corcos la donne à partir de la vitesse et de la fréquence.

**L'image.** Des nuages portés par le vent. Un petit nuage passe vite devant le soleil, un gros passe lentement. La fréquence donne la taille.

**Ce qui joue.** Vitesse ×2 : taille ×2. Fréquence ×2 : taille ÷2. En travers de l'écoulement, la corrélation est environ 6 fois plus courte.

**La même idée ailleurs.** La même relation taille = vitesse/fréquence donne la fréquence des tourbillons derrière un câble (Strouhal).

## Calcul

**Données.** Une coque avance dans l'eau à $U_\infty = 10\,\mathrm{m/s}$. La couche limite est turbulente. On prend $U_c = 0{,}7\,U_\infty$ et les coefficients de Corcos $\alpha_x = 0{,}11$, $\alpha_y = 0{,}7$.

La vitesse de convection vaut $U_c = 7\,\mathrm{m/s}$. La pulsation vaut $\omega = 3142\,\mathrm{rad/s}$.

$L_x = 7/(0{,}11 \times 3142) \approx 0{,}020\,\mathrm{m}$, soit environ $20\,\mathrm{mm}$.

En transversal, $L_y = 7/(0{,}7 \times 3142) \approx 3{,}2\,\mathrm{mm}$. Les structures sont allongées dans le sens de l'écoulement, d'un facteur $\alpha_y/\alpha_x \approx 6$.

La longueur d'onde convective vaut $U_c/f = 14\,\mathrm{mm}$. $L_x$ couvre donc environ une longueur d'onde et demie : les tourbillons perdent leur cohérence après peu de cycles.

## En pratique

Ces longueurs fixent la taille utile d'un hydrophone. Un capteur plus grand que $L_y$ moyenne la pression et réduit le bruit d'écoulement mesuré.

## Reference

Corcos, « The structure of the turbulent pressure field in boundary-layer flows », *Journal of Fluid Mechanics*, 1964.

## Verification

```python
import math
Uc = 0.7 * 10
reponse = Uc / (0.11 * 2 * math.pi * 500) * 1e3
assert abs(reponse - 20.26) <= 0.02*abs(reponse)
correct = 0
```
