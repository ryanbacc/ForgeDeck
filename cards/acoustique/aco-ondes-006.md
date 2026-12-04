---
schema_version: 0
id: aco-ondes-006
type: ordre-grandeur
domaine: acoustique
sous_domaine: ondes
notions: [5]
niveau: 2
statut: brouillon
cours: cours-ondes
tags: [absorption atmosphérique, relaxation moléculaire, ISO 9613-1]
reponse: 14.83
unite: '\mathrm{dB}'
facteur: 2
---

## Enonce

Un son pur à $4\,\mathrm{kHz}$ se propage dans l'air à $20\,{}^\circ\mathrm{C}$, avec une humidité relative de 50 % et une pression de 1 atm. On ignore la divergence géométrique et le sol.

## Question

Quel est l'ordre de grandeur de l'atténuation due à l'absorption de l'air sur $500\,\mathrm{m}$, en dB ?

## Formule

$$A = \alpha\,d$$

$$\alpha_{\mathrm{classique}} \propto f^2$$

## Explication

La norme ISO 9613-1 donne $\alpha \approx 29{,}7\,\mathrm{dB/km}$ dans ces conditions. Sur $500\,\mathrm{m}$, on perd environ $15\,\mathrm{dB}$.

Trois mécanismes agissent. La viscosité et la conduction thermique donnent l'absorption classique. Elle ne vaut ici que $2{,}6\,\mathrm{dB/km}$, soit 9 % du total.

Le reste vient de la relaxation de vibration des molécules d'O₂ et de N₂. Dans ces conditions, la fréquence de relaxation de O₂ vaut environ $35\,\mathrm{kHz}$. Celle de N₂ vaut environ $330\,\mathrm{Hz}$.

La vapeur d'eau accélère ces relaxations. L'absorption dépend donc fortement de l'humidité et de la température.

## En pratique

Au-delà de quelques centaines de mètres, l'air coupe les aigus. Un tonnerre lointain gronde au lieu de claquer. Pour un calcul de bruit en champ lointain, appliquer α par bande de tiers d'octave.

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
```
