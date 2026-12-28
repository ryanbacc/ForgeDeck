---
schema_version: 0
id: aco-ondes-006
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [5]
niveau: 1
statut: brouillon
symboles: {A: attenuation, alpha: attenuation, d: distance, f: frequence}
cours: cours-ondes
tags: [compréhension, absorption atmosphérique, relaxation, fréquence]
schema: [source, éclair, toi, près ou loin]
graphe: {y: d*f**2, x: [f, 0.1, 4, fréquence (kHz)], p: [d, 0.1, 10, 1, distance (km)], axe: [perte (relatif), 0, 20], en: 2}
choix:
  - texte: 'Ils vont moins vite et arrivent après'
    pourquoi: 'Toutes les fréquences vont presque à la même vitesse dans l''air.'
  - texte: 'Ils se sont étalés plus que les graves'
    pourquoi: 'La divergence géométrique est la même pour toutes les fréquences.'
  - texte: 'L''air les a absorbés en route'
    correct: true
  - texte: 'Ils sont là, mais les graves ont été amplifiés'
    pourquoi: 'L''air n''amplifie rien. Les graves sont seulement moins absorbés.'
---

## Enonce

Un éclair proche claque. Un éclair lointain gronde.

## Question

Où sont passés les aigus ?

## Formule

$$A = \alpha\,d$$

$$\alpha_{\mathrm{classique}} \propto f^2$$

## Explication

**Le mot.** La relaxation est le retard avec lequel les molécules d'air rendent l'énergie reçue. Ce retard transforme du son en chaleur.

**L'image.** Une taxe prélevée à chaque oscillation. Un son aigu oscille plus de fois par mètre, donc il paie plus.

**Ce qui joue.** Distance ×2 : perte en dB ×2. Fréquence ×2 : perte jusqu'à ×4. Humidité et température déplacent fortement la perte, car la vapeur d'eau change la relaxation des molécules.

**La même idée ailleurs.** Un matériau viscoélastique amortit pour la même raison : sa réponse est en retard sur l'effort.

## Calcul

**Données.** Un son pur à $4\,\mathrm{kHz}$ se propage dans l'air à $20\,{}^\circ\mathrm{C}$, avec une humidité relative de 50 % et une pression de 1 atm. On ignore la divergence géométrique et le sol.

La norme ISO 9613-1 donne $\alpha \approx 29{,}7\,\mathrm{dB/km}$ dans ces conditions. Sur $500\,\mathrm{m}$, on perd environ $15\,\mathrm{dB}$.

Trois mécanismes agissent. La viscosité et la conduction thermique donnent l'absorption classique. Elle ne vaut ici que $2{,}6\,\mathrm{dB/km}$, soit 9 % du total.

Le reste vient de la relaxation de vibration des molécules d'O₂ et de N₂. Dans ces conditions, la fréquence de relaxation de O₂ vaut environ $35\,\mathrm{kHz}$. Celle de N₂ vaut environ $330\,\mathrm{Hz}$.

La vapeur d'eau accélère ces relaxations. L'absorption dépend donc fortement de l'humidité et de la température.

## En pratique

Repère : à 4 kHz, compte environ 30 dB par kilomètre dans l'air à 20 °C et 50 % d'humidité.

## Reference

ISO 9613-1, *Atténuation du son lors de sa propagation à l'air libre, partie 1*, 1993.

## Verification

```python
import math
def alpha(f, Tc=20, hr=50):
    T, T0, T01 = Tc + 273.15, 293.15, 273.16
    h = hr * 10**(-6.8346*(T01/T)**1.261 + 4.6151)
    frO = 24 + 4.04e4*h*(0.02+h)/(0.391+h)
    frN = (T/T0)**-0.5 * (9 + 280*h*math.exp(
        -4.170*((T/T0)**(-1/3) - 1)))
    return 8.686*f**2*(1.84e-11*(T/T0)**0.5
        + (T/T0)**-2.5*(
        0.01275*math.exp(-2239.1/T)/(frO+f**2/frO)
        + 0.1068*math.exp(-3352/T)/(frN+f**2/frN)))
reponse = alpha(4000) * 500
assert abs(reponse - 14.83) <= 0.02*abs(reponse)
correct = 2
```
