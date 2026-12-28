---
schema_version: 0
id: hel-cav-001
type: numerique
domaine: helices
sous_domaine: cavitation
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-cavitation
tags: [nombre de cavitation, immersion, pression de vapeur]
reponse: 8.09
unite: ''
tolerance: 2%
---

## Enonce

L'axe d'une hélice est immergé à $5\,\mathrm{m}$. La vitesse d'avance vaut $6\,\mathrm{m/s}$. Données : $p_0 = 101\,325\,\mathrm{Pa}$, $p_v = 2340\,\mathrm{Pa}$, $\rho = 1025\,\mathrm{kg/m^3}$, $g = 9{,}81\,\mathrm{m/s^2}$.

## Question

Quel est le nombre de cavitation basé sur la vitesse d'avance ?

## Formule

$$\sigma = \frac{p_0 + \rho g h - p_v}{\tfrac12 \rho V^2}$$

## Explication

Numérateur : $101\,325 + 50\,276 - 2340 = 149\,261\,\mathrm{Pa}$. Dénominateur : $0{,}5 \times 1025 \times 36 = 18\,450\,\mathrm{Pa}$.

$\sigma = 8{,}09$.

Ce nombre semble grand. Mais une section en bout de pale voit une vitesse bien plus forte, de l'ordre de $\pi n D$ : le $\sigma$ local y est bien plus petit.

## En pratique

Toujours préciser la vitesse de référence d'un $\sigma$. Le même point de fonctionnement donne des valeurs qui diffèrent d'un facteur 20.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
reponse = (101325 + 1025*9.81*5 - 2340)/(0.5*1025*6**2)
```
