---
schema_version: 0
id: vac-coincidence-001
type: qcm
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_c: coincidence, h: epaisseur, E: young, rho: solide, nu: poisson}
cours: cours-rayonnement
tags: [compréhension, fréquence critique, ondes de flexion, tendance]
schema: [plaque, air, air]
graphe: {y: c**2*sqrt(3)/(pi*5422*h/1000), x: [h, 1, 30, épaisseur (mm), log], p: [c, 343, 1500, 343, célérité du fluide (m/s)], axe: [fréquence critique (Hz), log], en: 10}
choix:
  - texte: 'Elle double'
    pourquoi: 'Une plaque épaisse est plus raide. Son onde de flexion va plus vite et rattrape le son plus tôt, pas plus tard.'
  - texte: 'Elle ne change pas'
    pourquoi: 'Le matériau est le même, mais la raideur croît en h³ et la masse seulement en h.'
  - texte: 'Elle est divisée par 4'
    pourquoi: 'La vitesse de flexion suit la racine de h f. Il suffit que le produit h f reste constant.'
  - texte: 'Elle est divisée par 2'
    correct: true
---

## Enonce

Une plaque mince en acier rayonne dans l'air. On **double son épaisseur**.

## Question

Que devient sa fréquence critique ?

## Formule

$$f_c \propto \frac{c_0^2}{c_L\,h}$$

## Explication

**Le mot.** La fréquence critique est celle où l'onde de flexion va aussi vite que le son. On parle aussi de coïncidence.

**L'image.** Une course entre l'onde de flexion et le son. Le son garde sa vitesse. L'onde de flexion accélère quand la fréquence monte. $f_c$ est le moment où elle le rattrape.

**Ce qui joue.** Épaisseur ×2 : $f_c$ ÷2. Son deux fois plus rapide dans le fluide : $f_c$ ×4. Au-dessus de $f_c$, la plaque rayonne bien.

**La limite.** L'épaisseur doit rester petite devant la longueur d'onde de flexion.

**La même idée ailleurs.** Un bateau ou un avion qui rattrape ses propres ondes change aussi de régime : c'est le rapport des vitesses qui commande.

## Calcul

**Données.** Une plaque d'acier de $10\,\mathrm{mm}$ rayonne dans l'air ($c_0 = 343\,\mathrm{m/s}$). Acier : $E = 210\,\mathrm{GPa}$, $\rho = 7800\,\mathrm{kg/m^3}$, $\nu = 0{,}3$.

La vitesse des ondes de flexion croît comme $\sqrt{\omega}$. À $f_c$, elle égale $c_0$ et la plaque rayonne efficacement. Ici $c_L \approx 5440\,\mathrm{m/s}$, donc $f_c \approx 343^2/(1{,}81 \times 54{,}4)$, soit $f_c \approx 1{,}2\,\mathrm{kHz}$.

Retenir : $f_c\,h \approx 12\,\mathrm{Hz{\cdot}m}$ pour l'acier ou l'aluminium dans l'air.

## En pratique

Repère : $f_c\,h \approx 12\,\mathrm{Hz{\cdot}m}$ pour l'acier ou l'aluminium dans l'air. Donc 10 mm donnent 1,2 kHz.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd., chap. 1 et 3.

## Verification

```python
import numpy as np
E, rho, nu, h, c0 = 210e9, 7800, 0.3, 0.01, 343
cL = np.sqrt(E/(rho*(1-nu**2)))
reponse = np.sqrt(12)*c0**2/(2*np.pi*cL*h)
assert abs(reponse - 1193.0) <= 0.02*abs(reponse)
correct = 3
```
