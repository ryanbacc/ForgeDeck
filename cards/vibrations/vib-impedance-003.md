---
schema_version: 0
id: vib-impedance-003
type: qcm
domaine: vibrations
sous_domaine: impedance
notions: [3]
niveau: 1
statut: brouillon
symboles: {'Y': mobilite, D: flexion, rho: solide, h: epaisseur, P: puissance, F: force, E: young, nu: poisson, f: frequence}
cours: cours-impedance-mecanique
tags: [compréhension, mobilité, plaque infinie, puissance injectée]
graphe: {y: 1000/(8*sqrt(210e9*(h/1000)**3/10.92*rho*h/1000)), x: [h, 1, 30, épaisseur (mm), log], p: [rho, 2700, 11000, 7850, masse volumique (kg/m³)], axe: [mobilité (mm/s/N), log], en: 10}
choix:
  - texte: 'À une masse'
    pourquoi: 'Une masse rend l''énergie à chaque cycle. Ici, l''énergie part et ne revient pas.'
  - texte: 'À un ressort'
    pourquoi: 'Un ressort rend aussi l''énergie. Et sa réponse dépendrait de la fréquence.'
  - texte: 'À un système masse-ressort'
    pourquoi: 'Une résonance demande des ondes qui reviennent des bords. Ici, il n''y en a pas.'
  - texte: 'À un amortisseur'
    correct: true
---

## Enonce

Tu secoues en un point une plaque immense, dont aucune onde ne revient.

## Question

Vue du point d'excitation, à quoi ressemble cette plaque ?

## Formule

$$Y = \frac{1}{8\sqrt{D\rho h}}$$

$$P = \tfrac12 |F|^2\, \mathrm{Re}(Y)$$

## Explication

**Le mot.** La mobilité est la vitesse obtenue par newton. Plus elle est grande, plus le point est facile à secouer.

**L'image.** Un caillou dans un lac. Les vagues partent et ne reviennent jamais : le lac avale l'énergie comme un amortisseur, même sans frottement.

**Ce qui joue.** Épaisseur ×2 : mobilité ÷4, donc puissance injectée −6 dB. Force ×2 : +6 dB. Fréquence : aucun effet.

**La même idée ailleurs.** Un câble électrique très long se comporte aussi comme une simple résistance, sans rien dissiper lui-même.

## Calcul

**Données.** Une force harmonique d'amplitude crête $10\,\mathrm{N}$ agit en un point d'une grande plaque d'acier. Épaisseur $h = 10\,\mathrm{mm}$, $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On modélise la plaque comme infinie.

$D = Eh^3/(12(1-\nu^2)) = 1{,}92\cdot10^4\,\mathrm{N{\cdot}m}$. $\rho h = 78{,}5\,\mathrm{kg/m^2}$.

$Y = 1/(8 \times 1229) = 1{,}02\cdot10^{-4}\,\mathrm{m/(N{\cdot}s)}$, réelle et indépendante de $f$.

$P = 0{,}5 \times 100 \times 1{,}02\cdot10^{-4} = 5{,}1\,\mathrm{mW}$.

## En pratique

Une plaque finie a une mobilité qui oscille autour de cette valeur. La plaque infinie en donne la moyenne en fréquence.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
import numpy as np
h = 0.01
D = 210e9*h**3/(12*(1 - 0.3**2))
Y = 1/(8*np.sqrt(D*7850*h))
reponse = 0.5*10**2*Y*1e3
assert abs(reponse - 5.09) <= 0.02*abs(reponse)
correct = 3
```
